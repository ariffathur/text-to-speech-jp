# Japanese Text-to-Speech Chrome Extension

A Chrome extension that converts Japanese text to speech using the Web Speech API. Completely runs locally with no HTTP requests required.

## Features

- **Right-click context menu**: Select Japanese text on any webpage, right-click, and choose "Read aloud in Japanese"
- **Natural voice enhancement**: Pre-processes text and optimizes speech parameters for less robotic sound
- **Adjustable settings**: Control speed, pitch, and voice selection
- **Test mode**: Built-in text preview to test different voice settings
- **100% local**: Uses browser's built-in Web Speech API, no external API calls
- **Chunked reading**: Automatically breaks long text into natural segments

## Installation

### Method 1: Load Unpacked Extension (Recommended for Development)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked"
4. Select the `text-to-speech-jp` folder
5. The extension is now installed!

### Method 2: Pack Extension (For Distribution)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Pack extension"
4. Select the `text-to-speech-jp` folder as the root directory
5. Click "Pack extension"
6. You'll get a `.crx` file that can be shared

## Usage

### Basic Usage

1. Highlight Japanese text on any webpage
2. Right-click to open the context menu
3. Select "Read aloud in Japanese"
4. The text will be read aloud automatically

### Adjusting Voice Settings

1. Click the extension icon in the Chrome toolbar
2. Adjust the following settings:
   - **Voice**: Choose from available Japanese voices
   - **Speed**: Control speech rate (0.5x to 1.5x)
   - **Pitch**: Adjust voice pitch (0.5 to 1.5)
3. Use the "Test" button to preview with sample text
4. Settings are automatically saved

### Stopping Playback

- Click the "Stop" button in the popup
- Or select new text to read (automatically stops current playback)

## How It Works

### Natural Voice Enhancement

The extension implements several techniques to make the voice sound less robotic:

1. **Text Preprocessing**:
   - Adds natural pauses after punctuation marks
   - Handles common Japanese abbreviations
   - Converts special characters for better pronunciation

2. **Optimized Speech Parameters**:
   - Rate: Limited to 0.8-1.1 for natural articulation
   - Pitch: Limited to 0.9-1.1 to avoid unnatural tones
   - Volume: Set to maximum for clarity

3. **Chunked Reading**:
   - Long texts are split into sentences
   - Natural 300ms pauses between segments
   - Prevents timeout issues with long texts

4. **Voice Selection**:
   - Prioritizes high-quality voices (Google, Microsoft)
   - Searches for natural-sounding Japanese voices (Ayumi, Haruka, etc.)
   - Falls back to default Japanese voice if needed

### Technical Details

- **Web Speech API**: Uses `speechSynthesis` interface
- **No external dependencies**: Pure JavaScript, no frameworks
- **Local processing**: All TTS happens in your browser
- **Storage**: Settings saved in Chrome's local storage

## File Structure

```
text-to-speech-jp/
├── manifest.json           # Extension configuration
├── background.js           # Context menu and message handling
├── content.js             # TTS engine and speech logic
├── popup.html             # Settings popup UI
├── popup.js               # Popup functionality
├── icons/                 # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   ├── icon128.png
│   ├── icon.svg
│   └── create-icons.html
└── README.md
```

## Browser Compatibility

- **Chrome/Edge**: Full support (recommended)
- **Firefox**: Web Speech API supported, but extension may need manifest adjustments
- **Safari**: Limited support for Web Speech API

## Tips for Best Results

1. **Select the right voice**: Some voices sound more natural than others
   - Try "Google 日本語" or "Microsoft Ayumi" if available
   - Test different voices to find the most natural one

2. **Adjust speed carefully**:
   - Too fast: Sounds robotic and hard to understand
   - Too slow: Unnatural pauses
   - Recommended: 0.9-1.0 for most content

3. **Text selection**:
   - Works best with proper Japanese punctuation
   - Avoid mixed English/Japanese sentences when possible
   - Short to medium length texts work best

4. **For long texts**:
   - The extension automatically splits long content
   - Consider reading in sections for better comprehension

## Troubleshooting

### No voices available

If no Japanese voices appear:
1. Check your operating system's language settings
2. Ensure Japanese language pack is installed
3. On Windows: Settings > Time & Language > Language > Add Japanese
4. On Mac: System Preferences > Language & Region > Add Japanese

### Robot-like voice

If the voice sounds too robotic:
1. Try different voice options in the popup
2. Adjust speed to 0.9-1.0
3. Keep pitch at 1.0
4. Make sure you're using a high-quality voice (Google or Microsoft)

### Context menu not appearing

1. Refresh the webpage after installing the extension
2. Make sure you actually have text selected (highlighted)
3. Check that the extension is enabled in `chrome://extensions/`
4. Try disabling other context menu extensions that might conflict

## Development

### Building Icons

To regenerate the icons:
1. Open `icons/create-icons.html` in a browser
2. Click "Generate Icons"
3. Move downloaded PNG files to the `icons/` directory

Or convert the SVG manually:
```bash
# Using ImageMagick (if installed)
magick icons/icon.svg -resize 16x16 icons/icon16.png
magick icons/icon.svg -resize 48x48 icons/icon48.png
magick icons/icon.svg -resize 128x128 icons/icon128.png
```

## License

MIT License - Feel free to use and modify as needed.

## Contributing

Suggestions and improvements are welcome! Some potential enhancements:
- Add keyboard shortcuts
- Support for multiple languages
- Reading progress indicator
- Highlight text as it's being read
- More voice customization options

## Credits

Built with the Web Speech API - a native browser API for text-to-speech.
