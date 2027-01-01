import { Platform } from 'react-native';

import { audioEngine } from '../AudioEngine/AudioEngineImpl';
import { getModelPromptReserve } from './models';
import { MAX_PROMPT_BYTES, SynthesisEngine, splitUtf8, utf8Length } from './index';
import { LiteRtSynthesisRuntime } from './runtimes/LiteRtSynthesisRuntime';
import { RawFallbackSynthesisRuntime } from './runtimes/RawFallbackSynthesisRuntime';
import {
  LiteRtModelConfig,
  RuntimeReadiness,
  SynthesizedThought,
  SynthesisRuntime,
  TopicContext,
} from './runtimes/types';

interface SynthesisOptions {
  liteRtEnabled: boolean;
  modelConfig: LiteRtModelConfig;
}

const FALLBACK_TOPIC = 'Inbox';
const GENERIC_TOPIC_NAMES = new Set(['general', 'notes', 'misc', 'miscellaneous', 'random', 'other']);
const IOS_MAX_CONTEXT_TOKENS = 1024;

export class SynthesisService {
  private static options: SynthesisOptions = {
    liteRtEnabled: true,
    modelConfig: new LiteRtSynthesisRuntime().getModelConfig(),
  };
  private static liteRtRuntime: SynthesisRuntime = new LiteRtSynthesisRuntime();
  private static rawFallbackRuntime: SynthesisRuntime = new RawFallbackSynthesisRuntime();
  private static liteRtReadiness: RuntimeReadiness | null = null;
  private static requestedOptions = this.options;
  private static operationQueue: Promise<unknown> = Promise.resolve();
  private static audioCaptureCount = 0;
  private static resumeAfterAudioCapture: (() => void) | null = null;

  static configure(options: Partial<SynthesisOptions>): void {
    const nextOptions = {
      ...this.requestedOptions,
      ...options,
    };
    if (Platform.OS === 'ios' && options.modelConfig) {
      nextOptions.modelConfig = {
        ...options.modelConfig,
        maxTokens: Math.min(options.modelConfig.maxTokens, IOS_MAX_CONTEXT_TOKENS),
      };
    }
    this.requestedOptions = nextOptions;
  }

  private static runExclusive<T>(operation: () => Promise<T>, applyConfiguration = true, options: { onProgress?: () => void; isCancelled?: () => boolean } = {}): Promise<T> {
    const waiting = options.onProgress ? setInterval(() => {
      if (options.isCancelled?.()) {
        if (waiting) clearInterval(waiting);
      } else options.onProgress?.();
    }, 10000) : null;
    const result = this.operationQueue.then(async () => {
      try {
        if (options.isCancelled?.()) throw new Error('Synthesis attempt cancelled');
        options.onProgress?.();
        if (applyConfiguration && JSON.stringify(this.options) !== JSON.stringify(this.requestedOptions)) {
          await this.liteRtRuntime.release();
          if (options.isCancelled?.()) throw new Error('Synthesis attempt cancelled');
          this.options = { ...this.requestedOptions, modelConfig: { ...this.requestedOptions.modelConfig } };
          this.liteRtRuntime = new LiteRtSynthesisRuntime(this.options.modelConfig);
          this.liteRtReadiness = null;
        }
        return await operation();
      } finally {
        if (waiting) clearInterval(waiting);
      }
    });
    this.operationQueue = result.catch(() => undefined);
    return result;
  }

  static initialize(): Promise<RuntimeReadiness> {
    return this.runExclusive(() => this.initializeCurrentRuntime());
  }

  static beginAudioCapture(): Promise<void> {
    if (Platform.OS !== 'ios') return Promise.resolve();
    if (this.audioCaptureCount > 0) {
      this.audioCaptureCount += 1;
      return Promise.resolve();
    }
    return this.runExclusive(async () => {
      if (this.audioCaptureCount > 0) {
        this.audioCaptureCount += 1;
        return;
      }
      await this.liteRtRuntime.release();
      this.liteRtReadiness = null;
      this.audioCaptureCount = 1;
    }, false);
  }

  static endAudioCapture(): void {
    if (Platform.OS !== 'ios') return;
    this.audioCaptureCount = Math.max(0, this.audioCaptureCount - 1);
    if (this.audioCaptureCount === 0) {
      this.resumeAfterAudioCapture?.();
      this.resumeAfterAudioCapture = null;
    }
  }

  private static waitForAudioCapture(): Promise<void> | null {
    if (this.audioCaptureCount === 0) return null;
    return new Promise<void>(resolve => {
      this.resumeAfterAudioCapture = resolve;
    });
  }

  private static async initializeCurrentRuntime(onProgress?: () => void): Promise<RuntimeReadiness> {
    const audioCaptureWait = this.waitForAudioCapture();
    if (audioCaptureWait) await audioCaptureWait;
    if (Platform.OS === 'ios') await audioEngine.releaseTranscriptionModel();
    if (!this.options.liteRtEnabled) {
      this.liteRtReadiness = {
        available: false,
        status: 'unavailable',
        detail: 'LiteRT synthesis is disabled; captures will be stored raw in Inbox.',
      };
      return this.liteRtReadiness;
    }

    this.liteRtReadiness = await this.liteRtRuntime.initialize(onProgress);
    return this.liteRtReadiness;
  }

  static getLiteRtReadiness(): RuntimeReadiness | null {
    if (JSON.stringify(this.options) !== JSON.stringify(this.requestedOptions)) return null;
    return this.liteRtReadiness ? { ...this.liteRtReadiness } : null;
  }

  static extractReminder(prompt: string): Promise<string | null> {
    return this.runExclusive(async () => {
      if (!this.options.liteRtEnabled || !this.liteRtRuntime.extractReminder) return null;
      const audioCaptureWait = this.waitForAudioCapture();
      if (audioCaptureWait) await audioCaptureWait;
      if (!this.liteRtReadiness?.available) await this.initializeCurrentRuntime();
      if (!this.liteRtReadiness?.available) return null;
      try {
        return await this.liteRtRuntime.extractReminder(prompt);
      } catch (error) {
        this.liteRtReadiness = null;
        throw error;
      }
    });
  }

  private static selectTopicContexts(
    topics: string[],
    topicContexts: TopicContext[],
  ): TopicContext[] {
    const contextByTopic = new Map(
      topicContexts.map(context => [context.topic.trim().toLowerCase(), context]),
    );

    return topics.flatMap(topic => {
      const context = contextByTopic.get(topic.trim().toLowerCase());
      return context ? [context] : [];
    });
  }

  private static uniqueTopics(topics: string[]): string[] {
    const seen = new Set<string>();
    return topics.filter(topic => {
      const normalized = topic.trim().toLowerCase();
      if (!normalized || seen.has(normalized)) {
        return false;
      }

      seen.add(normalized);
      return true;
    });
  }

  private static isRouteableTopic(topic: string): boolean {
    const normalizedTopic = topic.trim().toLowerCase();
    return Boolean(normalizedTopic) &&
      normalizedTopic !== FALLBACK_TOPIC.toLowerCase() &&
      !GENERIC_TOPIC_NAMES.has(normalizedTopic);
  }

  // shortcut: this covers explicit food/drink purchases; extend the cues when QA finds new false Health routes.
  private static isNonMedicalFoodPurchase(transcript: string): boolean {
    const purchase = /\b(?:buy|purchase|get|pick up|grab|shop for)\b/i.test(transcript);
    const foodOrDrink = /\b(?:food|drink|beverage|coffee|tea|milk|bread|groceries|grocery|snack|fruit|vegetable|lunch|dinner|breakfast|water|soda|juice)\b/i.test(transcript);
    const healthIntent = /\b(?:doctor|clinic|medical|medicine|medication|prescription|symptom|diagnos(?:is|ed)|treatment|therapy|migraine|headache|allergy|illness|condition|exercise|fitness|workout)\b/i.test(transcript);
    return purchase && foodOrDrink && !healthIntent;
  }

  private static hasTopicTextEvidence(
    summary: SynthesizedThought,
    topic: string,
    topicContexts: TopicContext[],
  ): boolean {
    const stopWords = new Set(['about', 'after', 'also', 'and', 'are', 'before', 'but', 'for', 'from', 'have', 'into', 'that', 'the', 'then', 'this', 'with', 'your']);
    const terms = (text: string) => new Set((text.toLowerCase().match(/[a-z0-9]{3,}/g) ?? []).filter(term => !stopWords.has(term)));
    const context = topicContexts.find(item => item.topic === topic)?.content ?? '';
    const candidateTerms = terms(`${topic} ${context}`);
    return [...terms(`${summary.topic} ${summary.summary ?? ''}`)].some(term => candidateTerms.has(term));
  }

  static synthesize(
    transcript: string,
    existingTopics: string[],
    selectedTopic?: string | null,
    topicContexts: TopicContext[] = [],
    options: { onProgress?: () => void; isCancelled?: () => boolean } = {},
  ): Promise<SynthesizedThought> {
    const progress = () => {
      if (options.isCancelled?.()) throw new Error('Synthesis attempt cancelled');
      options.onProgress?.();
    };
    return this.runExclusive(() => this.synthesizeCurrentRuntime(transcript, existingTopics, selectedTopic, topicContexts, progress), true, options);
  }

  private static async synthesizeCurrentRuntime(
    transcript: string,
    existingTopics: string[],
    selectedTopic?: string | null,
    topicContexts: TopicContext[] = [],
    onProgress?: () => void,
  ): Promise<SynthesizedThought> {
    onProgress?.();
    const audioCaptureWait = this.waitForAudioCapture();
    if (audioCaptureWait) await audioCaptureWait;
    const trimmedTranscript = transcript.trim();
    if (!trimmedTranscript) {
      return this.rawFallbackRuntime.synthesize({
        transcript,
        existingTopics,
      });
    }

    if (!this.options.liteRtEnabled) {
      return this.rawFallbackRuntime.synthesize({
        transcript: trimmedTranscript,
        existingTopics,
      });
    }

    try {
      if (!this.liteRtReadiness) {
        await this.initializeCurrentRuntime(onProgress);
        onProgress?.();
      }

      if (!this.liteRtReadiness?.available) {
        console.warn(
          '[SynthesisService] LiteRT unavailable; keeping note in Inbox.',
          this.liteRtReadiness?.detail ?? 'Runtime readiness is unknown.',
        );
        return this.rawFallbackRuntime.synthesize({
          transcript: trimmedTranscript,
          existingTopics,
        });
      }

      const result = await this.summarizeAll(trimmedTranscript, selectedTopic?.trim(), topicContexts, onProgress);
      if (selectedTopic?.trim()) {
        return { ...result, topic: selectedTopic.trim(), refinedText: trimmedTranscript };
      }
      return await this.routeAcrossLibrary(result, trimmedTranscript, existingTopics, topicContexts, onProgress);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      const invalidResponse = detail.includes(' response rejected:');
      this.liteRtReadiness = {
        available: false,
        status: detail.includes('timed out') ? 'unavailable' : 'error',
        detail: `LiteRT synthesis failed; captures will be stored raw in Inbox. ${detail}`,
        nativeState: {
          crashRisk: !invalidResponse,
          code: detail.includes('timed out')
            ? 'LITERT_SYNTHESIS_TIMEOUT'
            : invalidResponse ? 'LITERT_INVALID_RESPONSE' : 'LITERT_SYNTHESIS_FAILED',
          modelPath: this.options.modelConfig.modelPath,
          backend: this.options.modelConfig.backend,
          maxTokens: this.options.modelConfig.maxTokens,
        },
      };
      console.warn('LiteRT synthesis failed; switching to raw Inbox fallback.', detail);
      return this.rawFallbackRuntime.synthesize({
        transcript: trimmedTranscript,
        existingTopics,
      });
    }
  }

  private static promptBudget(): number {
    return Math.min(MAX_PROMPT_BYTES, this.options.modelConfig.maxTokens - getModelPromptReserve());
  }

  private static async callRuntime(
    input: Parameters<SynthesisRuntime['synthesize']>[0],
    onProgress?: () => void,
  ): Promise<SynthesizedThought> {
    const result = await this.liteRtRuntime.synthesize(input);
    onProgress?.();
    if (result.source !== 'litert') throw new Error('LiteRT returned a raw fallback result');
    if (input.task === 'route' && !result.clarification && !this.isRouteableTopic(result.topic)) {
      throw new Error('LiteRT returned an unrouteable topic during routing');
    }
    return result;
  }

  private static async summarizeAll(
    transcript: string,
    selectedTopic: string | undefined,
    topicContexts: TopicContext[],
    onProgress?: () => void,
  ): Promise<SynthesizedThought> {
    const topics = selectedTopic ? [selectedTopic] : [];
    const contexts = this.selectTopicContexts(topics, topicContexts);
    const inputBudget = this.promptBudget() - utf8Length(SynthesisEngine.generatePrompt('', topics, contexts));
    if (inputBudget < 256) throw new Error('Synthesis context is too small');

    const summarizePart = async (part: string, retry = 0): Promise<SynthesizedThought[]> => {
      try {
        const result = await this.callRuntime({ transcript: part, existingTopics: topics, topicContexts: contexts, task: 'summary' }, onProgress);
        if (!result.summary || result.clarification) throw new Error('Missing synthesis summary');
        return [result];
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        // A tokenizer/runtime may reject an otherwise bounded call; retry smaller without skipping data.
        if (retry >= 2 || utf8Length(part) < 32 || !/(context|token|input|prompt).*(limit|exceed|capacity|size|long)/i.test(message)) throw error;
        await this.initializeCurrentRuntime(onProgress);
        if (!this.liteRtReadiness?.available) throw error;
        onProgress?.();
        const results: SynthesizedThought[] = [];
        for (const chunk of splitUtf8(part, Math.ceil(utf8Length(part) / 2))) {
          results.push(...await summarizePart(chunk, retry + 1));
        }
        return results;
      }
    };

    let parts = splitUtf8(transcript, inputBudget);
    for (;;) {
      const summaries: SynthesizedThought[] = [];
      for (const part of parts) summaries.push(...await summarizePart(part));
      if (summaries.length === 1) return { ...summaries[0], refinedText: transcript };
      const combined = summaries.map(result => result.summary!).join('\n');
      // Every reduction must shrink, even when a model ignores the requested summary length.
      if (utf8Length(combined) >= parts.reduce((size, part) => size + utf8Length(part), 0)) {
        throw new Error('Synthesis summaries did not converge');
      }
      parts = splitUtf8(combined, inputBudget);
    }
  }

  private static async routeAcrossLibrary(
    summary: SynthesizedThought,
    transcript: string,
    existingTopics: string[],
    topicContexts: TopicContext[],
    onProgress?: () => void,
  ): Promise<SynthesizedThought> {
    const allTopics = this.uniqueTopics(existingTopics).filter(topic => topic.trim().toLowerCase() !== FALLBACK_TOPIC.toLowerCase());
    const normalizeTopic = (topic: string) => topic.trim().replace(/\s+/g, ' ').toLowerCase();
    const avoidHealthTopic = this.isNonMedicalFoodPurchase(transcript);
    const remaining = allTopics.filter(topic => !avoidHealthTopic || !/\b(?:health|wellness|medical|healthcare)\b/i.test(topic));
    const existingTopicNames = new Set(allTopics.map(normalizeTopic));
    const proposedNewTopic = this.isRouteableTopic(summary.topic) && !existingTopicNames.has(normalizeTopic(summary.topic))
      ? summary.topic
      : FALLBACK_TOPIC;
    const routeTranscript = `Suggested topic: ${summary.topic}\nSummary: ${summary.summary!}`;
    let contenders: string[] = [];
    let clarification: SynthesizedThought['clarification'];
    while (remaining.length > 0) {
      const batch = [...contenders];
      let added = 0;
      while (remaining.length > 0) {
        const next = [...batch, remaining[0]];
        if (utf8Length(SynthesisEngine.generatePrompt(routeTranscript, next, this.selectTopicContexts(next, topicContexts), 'route')) > this.promptBudget()) break;
        batch.push(remaining.shift()!);
        added++;
      }
      if (!added) throw new Error('Topic candidates exceed the bounded input budget');
      const result = await this.callRuntime({
        transcript: routeTranscript,
        existingTopics: batch,
        topicContexts: this.selectTopicContexts(batch, topicContexts),
        task: 'route',
      }, onProgress);
      const resolveTopic = (selection: string): string | undefined => {
        const selected = selection.trim();
        const match = /^T([1-9][0-9]*)\b/i.exec(selected);
        if (match) return batch[Number(match[1]) - 1];
        return batch.find(topic => normalizeTopic(topic) === normalizeTopic(selected));
      };
      if (result.clarification) {
        const options = result.clarification.options.map(option => ({ ...option, topic: resolveTopic(option.topic) }));
        if (options.some(option => !option.topic)) throw new Error('Invalid clarification topic');
        clarification = { question: result.clarification.question, options: options as NonNullable<typeof clarification>['options'] };
        contenders = clarification.options.map(option => option.topic);
      } else {
        clarification = undefined;
        const exactSummaryTopic = result.topic === 'NEW'
          ? batch.find(topic => normalizeTopic(topic) === normalizeTopic(summary.topic))
          : undefined;
        const matched = exactSummaryTopic ?? resolveTopic(result.topic);
        if (!matched && result.topic !== 'NEW') throw new Error('Invalid topic selection');
        // shortcut: reject unsupported matches to a new summary topic; revisit if local semantic confidence becomes available.
        contenders = matched && (proposedNewTopic === FALLBACK_TOPIC || this.hasTopicTextEvidence(summary, matched, topicContexts))
          ? [matched]
          : [];
      }
    }
    return {
      ...summary,
      refinedText: transcript,
      topic: clarification ? FALLBACK_TOPIC : contenders[0] ?? proposedNewTopic,
      ...(clarification ? { clarification } : {}),
    };
  }

  static release(): Promise<void> {
    return this.runExclusive(async () => {
      await this.liteRtRuntime.release();
      await this.rawFallbackRuntime.release();
      this.liteRtReadiness = null;
    }, false);
  }

  static resetForTests(): void {
    this.options = {
      liteRtEnabled: true,
      modelConfig: new LiteRtSynthesisRuntime().getModelConfig(),
    };
    this.requestedOptions = this.options;
    this.operationQueue = Promise.resolve();
    this.audioCaptureCount = 0;
    this.resumeAfterAudioCapture?.();
    this.resumeAfterAudioCapture = null;
    this.liteRtRuntime = new LiteRtSynthesisRuntime();
    this.rawFallbackRuntime = new RawFallbackSynthesisRuntime();
    this.liteRtReadiness = null;
  }
}

export type { RuntimeReadiness, SynthesizedThought, SynthesisRuntime, TopicContext };
