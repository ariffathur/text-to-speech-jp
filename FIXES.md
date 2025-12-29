# Important: Reload the Extension

The error "Could not establish connection. Receiving end does not exist" has been fixed!

## What was fixed:

1. **Added error handling** - The extension now gracefully handles when content scripts aren't ready
2. **Auto-injection** - If content script isn't loaded, it will be automatically injected
3. **Better messaging** - Added callbacks and error checking throughout
4. **User feedback** - Popup now shows helpful messages if you need to navigate to a webpage first

## How to apply the fixes:

1. Open Chrome and go to `chrome://extensions/`
2. Find "Japanese Text to Speech" in your extensions list
3. Click the **refresh icon** (🔄) on the extension card
4. Or remove and re-load the extension:
   - Click "Remove"
   - Click "Load unpacked"
   - Select this folder again

## How to use:

### Option 1: Right-click on any webpage
1. Navigate to any webpage (e.g., wikipedia.org)
2. Select some Japanese text (or any text)
3. Right-click and choose "Read aloud in Japanese"
4. The text will be read aloud!

### Option 2: Use the popup
1. Navigate to any webpage first (important!)
2. Click the extension icon in your toolbar
3. Adjust voice settings if needed
4. Enter Japanese text in the test box
5. Click "Test" to hear it

## Important Notes:

- **You must be on a webpage** for the extension to work
- The extension works best after a page has fully loaded
- If you just installed it, try refreshing the webpage first
- Some pages (like chrome:// pages) won't work - use regular websites

## Testing:

Try these sample Japanese texts:

```
こんにちは、元気ですか？
今日はいい天気ですね。
私は日本語を勉強しています。
```

The extension will automatically detect and use Japanese voices!
