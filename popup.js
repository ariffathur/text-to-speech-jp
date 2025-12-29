// DOM elements
const voiceSelect = document.getElementById('voiceSelect');
const rateInput = document.getElementById('rate');
const rateValue = document.getElementById('rateValue');
const pitchInput = document.getElementById('pitch');
const pitchValue = document.getElementById('pitchValue');
const testText = document.getElementById('testText');
const testBtn = document.getElementById('testBtn');
const stopBtn = document.getElementById('stopBtn');
const statusDiv = document.getElementById('status');

// Load saved settings
chrome.storage.local.get(['rate', 'pitch', 'voice'], (result) => {
  if (result.rate) {
    rateInput.value = result.rate;
    rateValue.textContent = result.rate;
  }
  if (result.pitch) {
    pitchInput.value = result.pitch;
    pitchValue.textContent = result.pitch;
  }
  if (result.voice !== undefined) {
    voiceSelect.value = result.voice;
  }
});

// Load voices
function loadVoices() {
  chrome.runtime.sendMessage({ action: 'getVoices' }, (response) => {
    if (chrome.runtime.lastError) {
      console.error('Error loading voices:', chrome.runtime.lastError.message);
      showStatus('Please navigate to a webpage first', 'error');
      setTimeout(() => hideStatus(), 3000);
      return;
    }

    if (response && response.voices) {
      voiceSelect.innerHTML = '<option value="">Default (Best Quality)</option>';
      response.voices.forEach((voice, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `${voice.name} (${voice.lang})`;
        voiceSelect.appendChild(option);
      });

      // Load saved voice selection after voices are populated
      chrome.storage.local.get(['voice'], (result) => {
        if (result.voice !== undefined && result.voice !== "") {
          voiceSelect.value = result.voice;
        }
      });
    }
  });
}

// Load voices when popup opens
loadVoices();

// Save settings when changed
rateInput.addEventListener('input', () => {
  rateValue.textContent = rateInput.value;
  chrome.storage.local.set({ rate: parseFloat(rateInput.value) });
});

pitchInput.addEventListener('input', () => {
  pitchValue.textContent = pitchInput.value;
  chrome.storage.local.set({ pitch: parseFloat(pitchInput.value) });
});

voiceSelect.addEventListener('change', () => {
  chrome.storage.local.set({ voice: voiceSelect.value });
});

// Test button
testBtn.addEventListener('click', () => {
  const text = testText.value.trim();
  if (!text) {
    showStatus('Please enter some text to test', 'error');
    return;
  }

  const settings = {
    voice: voiceSelect.value,
    rate: parseFloat(rateInput.value),
    pitch: parseFloat(pitchInput.value),
    volume: 1.0
  };

  console.log('Testing with voice:', settings.voice, voiceSelect.options[voiceSelect.selectedIndex]?.text);

  showStatus('Speaking...', 'info');

  chrome.runtime.sendMessage({
    action: 'speak',
    text: text,
    voice: settings.voice,
    rate: settings.rate,
    pitch: settings.pitch,
    volume: settings.volume
  }, (response) => {
    if (chrome.runtime.lastError) {
      showStatus('Error: Please navigate to a webpage first', 'error');
      setTimeout(() => hideStatus(), 3000);
    }
  });

  // Check if still speaking after a delay
  setTimeout(() => {
    chrome.runtime.sendMessage({ action: 'isSpeaking' }, (response) => {
      if (!chrome.runtime.lastError && (!response || !response.speaking)) {
        showStatus('Finished speaking', 'success');
        setTimeout(() => hideStatus(), 2000);
      }
    });
  }, 1000);
});

// Stop button
stopBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({ action: 'stop' });
  showStatus('Stopped', 'info');
  setTimeout(() => hideStatus(), 1500);
});

// Status display
function showStatus(message, type = 'info') {
  statusDiv.textContent = message;
  statusDiv.className = 'status active';
  statusDiv.style.background = type === 'error' ? '#f8d7da' :
                               type === 'success' ? '#d4edda' :
                               '#fff3cd';
  statusDiv.style.color = type === 'error' ? '#721c24' :
                          type === 'success' ? '#155724' :
                          '#856404';
}

function hideStatus() {
  statusDiv.className = 'status';
}
