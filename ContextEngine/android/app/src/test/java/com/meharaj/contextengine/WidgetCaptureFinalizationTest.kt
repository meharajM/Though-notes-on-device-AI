package com.meharaj.contextengine

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class WidgetCaptureFinalizationTest {
    @Test
    fun reportsSavedOnlyAfterPcmWasSynced() {
        assertFalse(widgetCaptureWasSaved(0, true))
        assertFalse(widgetCaptureWasSaved(16, false))
        assertTrue(widgetCaptureWasSaved(16, true))
    }

    @Test
    fun captureStartAndRecoveryLeaseAreMutuallyExclusive() {
        val gate = WidgetCaptureRecoveryGate()
        assertTrue(gate.beginAudioRecovery())
        assertFalse(gate.beginAudioRecovery())
        assertFalse(gate.tryBeginCaptureStart(AndroidCaptureOwner.WIDGET))
        gate.endAudioRecovery()

        assertTrue(gate.tryBeginCaptureStart(AndroidCaptureOwner.WIDGET))
        assertFalse(gate.beginAudioRecovery())
        gate.captureStarted(AndroidCaptureOwner.WIDGET)
        assertFalse(gate.beginAudioRecovery())
        assertTrue(gate.beginFinalization(AndroidCaptureOwner.WIDGET))
        assertFalse(gate.beginAudioRecovery())
        gate.finalizationFinished(AndroidCaptureOwner.WIDGET)
        assertTrue(gate.beginAudioRecovery())
        gate.endAudioRecovery()
    }

    @Test
    fun appAndWidgetCaptureCannotOwnTheMicrophoneAtTheSameTime() {
        val gate = WidgetCaptureRecoveryGate()
        assertTrue(gate.tryBeginCaptureStart(AndroidCaptureOwner.APP))
        assertFalse(gate.tryBeginCaptureStart(AndroidCaptureOwner.WIDGET))
        gate.captureStarted(AndroidCaptureOwner.APP)
        assertFalse(gate.tryBeginCaptureStart(AndroidCaptureOwner.WIDGET))
        gate.captureEnded(AndroidCaptureOwner.APP)
        assertTrue(gate.tryBeginCaptureStart(AndroidCaptureOwner.WIDGET))
        gate.captureStartFailed(AndroidCaptureOwner.WIDGET)
    }
}
