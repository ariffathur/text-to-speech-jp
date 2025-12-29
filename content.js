// Text-to-Speech Engine for Japanese
class JapaneseTTS {
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.currentUtterance = null;
    this.voices = [];
    this.defaultSettings = {
      rate: 1.0,
      pitch: 1.0,
      volume: 1.0
    };

    // Load voices
    this.loadVoices();
    this.synthesis.onvoiceschanged = () => this.loadVoices();
  }

  loadVoices() {
    this.voices = this.synthesis.getVoices();
  }

  getJapaneseVoices() {
    return this.voices.filter(voice => voice.lang.startsWith('ja'));
  }

  // Pre-process text to make it sound more natural
  preprocessText(text) {
    // Remove extra whitespace
    text = text.trim().replace(/\s+/g, ' ');

    // Add natural pauses for punctuation
    text = text.replace(/。/g, '。 ');
    text = text.replace(/、/g, '、 ');

    // Handle common abbreviations and special patterns
    const replacements = {
      '株式会社': 'かぶしきがいしゃ',
      '有限会社': 'ゆうげんがいしゃ',
      '合同会社': 'ごうどうがいしゃ',
      '・': '、'
    };

    for (const [key, value] of Object.entries(replacements)) {
      text = text.replace(new RegExp(key, 'g'), value);
    }

    return text;
  }

  speak(text, options = {}) {
    // Cancel any ongoing speech
    this.stop();

    // Preprocess text
    const processedText = this.preprocessText(text);

    // Create utterance
    const utterance = new SpeechSynthesisUtterance(processedText);
    this.currentUtterance = utterance;

    // Get Japanese voice
    const japaneseVoices = this.getJapaneseVoices();
    if (japaneseVoices.length > 0) {
      // Check if user selected a specific voice
      if (options.voice !== undefined && options.voice !== "") {
        const voiceIndex = parseInt(options.voice);
        if (voiceIndex >= 0 && voiceIndex < japaneseVoices.length) {
          utterance.voice = japaneseVoices[voiceIndex];
          console.log('Using selected voice:', utterance.voice.name);
        } else {
          // Fallback to first voice if index is invalid
          utterance.voice = japaneseVoices[0];
        }
      } else {
        // Try to find Google Japanese or Microsoft Ayumi for better quality
        const preferredVoice = japaneseVoices.find(v =>
          v.name.includes('Google') ||
          v.name.includes('Microsoft') ||
          v.name.includes('Ayumi') ||
          v.name.includes('Haruka') ||
          v.name.includes('O-Ren') ||
          v.name.includes('Ichiro') ||
          v.name.includes('Kenji') ||
          v.name.includes('Satou')
        );

        utterance.voice = preferredVoice || japaneseVoices[0];
        console.log('Using default voice:', utterance.voice.name);
      }

      // Set language explicitly
      utterance.lang = 'ja-JP';
    }

    // Configure speech parameters for natural sound
    // Rate: slightly slower for better articulation (0.9-1.1 is natural)
    utterance.rate = options.rate || this.defaultSettings.rate;
    if (utterance.rate > 1.1) utterance.rate = 1.1;
    if (utterance.rate < 0.8) utterance.rate = 0.8;

    // Pitch: natural pitch variation (0.9-1.1)
    utterance.pitch = options.pitch || this.defaultSettings.pitch;
    if (utterance.pitch > 1.1) utterance.pitch = 1.1;
    if (utterance.pitch < 0.9) utterance.pitch = 0.9;

    // Volume: ensure clarity
    utterance.volume = options.volume || this.defaultSettings.volume;

    // Add prosody control through SSML-like features
    // Chrome doesn't support SSML, but we can simulate natural pauses
    const sentences = processedText.split(/[。！？]/);
    if (sentences.length > 1) {
      // For longer texts, use chunked speaking with natural pauses
      this.speakInChunks(sentences.filter(s => s.trim()), utterance, options);
      return;
    }

    // Event handlers for better flow
    utterance.onstart = () => {
      console.log('Started speaking');
    };

    utterance.onend = () => {
      console.log('Finished speaking');
      this.currentUtterance = null;
    };

    utterance.onerror = (event) => {
      console.error('Speech error:', event.error);
      this.currentUtterance = null;

      // Handle common errors
      if (event.error === 'interrupted') {
        console.log('Speech was interrupted');
      } else if (event.error === 'canceled') {
        console.log('Speech was canceled');
      }
    };

    // Speak the text
    this.synthesis.speak(utterance);
  }

  // Speak in chunks with natural pauses for long texts
  speakInChunks(sentences, utteranceTemplate, options) {
    let index = 0;

    const speakNext = () => {
      if (index >= sentences.length) {
        this.currentUtterance = null;
        return;
      }

      const text = sentences[index] + (index < sentences.length - 1 ? '。' : '');
      const utterance = new SpeechSynthesisUtterance(text);

      // Apply same voice settings
      utterance.voice = utteranceTemplate.voice;
      utterance.lang = utteranceTemplate.lang;
      utterance.rate = utteranceTemplate.rate;
      utterance.pitch = utteranceTemplate.pitch;
      utterance.volume = utteranceTemplate.volume;

      utterance.onend = () => {
        index++;
        // Natural pause between sentences (200-500ms)
        setTimeout(() => speakNext(), 300);
      };

      utterance.onerror = () => {
        index++;
        speakNext();
      };

      this.currentUtterance = utterance;
      this.synthesis.speak(utterance);
    };

    speakNext();
  }

  stop() {
    if (this.synthesis.speaking) {
      this.synthesis.cancel();
    }
    this.currentUtterance = null;
  }

  pause() {
    if (this.synthesis.speaking && !this.synthesis.paused) {
      this.synthesis.pause();
    }
  }

  resume() {
    if (this.synthesis.paused) {
      this.synthesis.resume();
    }
  }

  isSpeaking() {
    return this.synthesis.speaking;
  }
}

// Initialize TTS
const tts = new JapaneseTTS();

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "speak") {
    // Speak the text
    tts.speak(request.text, {
      voice: request.voice,
      rate: request.rate,
      pitch: request.pitch,
      volume: request.volume
    });
    sendResponse({ success: true });
  }

  if (request.action === "stop") {
    tts.stop();
    sendResponse({ success: true });
  }

  if (request.action === "pause") {
    tts.pause();
    sendResponse({ success: true });
  }

  if (request.action === "resume") {
    tts.resume();
    sendResponse({ success: true });
  }

  if (request.action === "getVoices") {
    const voices = tts.getJapaneseVoices().map(v => ({
      name: v.name,
      lang: v.lang,
      localService: v.localService
    }));
    sendResponse({ voices });
  }

  if (request.action === "isSpeaking") {
    sendResponse({ speaking: tts.isSpeaking() });
  }

  return true;
});
