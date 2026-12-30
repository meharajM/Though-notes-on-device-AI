#!/bin/sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
ARCHIVE_PATH=${CONTEXTENGINE_ARCHIVE_PATH:-"$ROOT_DIR/build/ContextEngine.xcarchive"}

if ! security find-identity -v -p codesigning 2>/dev/null | grep -qF 'Apple Distribution:'; then
  echo "ERROR: no Apple Distribution identity is installed. iOS release archives must use distribution signing; Apple Development profiles expire after 7 days. See docs/release-credentials.md." >&2
  exit 1
fi

xcodebuild \
  -workspace "$ROOT_DIR/ios/ContextEngine.xcworkspace" \
  -scheme ContextEngine \
  -configuration Release \
  CODE_SIGN_STYLE=Automatic \
  CODE_SIGN_IDENTITY='Apple Distribution' \
  -destination 'generic/platform=iOS' \
  -archivePath "$ARCHIVE_PATH" \
  -allowProvisioningUpdates \
  archive

echo "Created iOS archive at $ARCHIVE_PATH"
