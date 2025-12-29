// Create context menu when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "speak-japanese",
    title: "Read aloud in Japanese",
    contexts: ["selection"]
  });
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "speak-japanese") {
    const selectedText = info.selectionText;

    // Send message to content script to speak the text
    chrome.tabs.sendMessage(tab.id, {
      action: "speak",
      text: selectedText
    }, (response) => {
      // Handle error if content script is not ready
      if (chrome.runtime.lastError) {
        console.error('Error sending message:', chrome.runtime.lastError.message);

        // Try to inject the content script
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        }, () => {
          if (chrome.runtime.lastError) {
            console.error('Error injecting script:', chrome.runtime.lastError.message);
          } else {
            // Retry sending the message after injection
            chrome.tabs.sendMessage(tab.id, {
              action: "speak",
              text: selectedText
            });
          }
        });
      }
    });
  }
});

// Handle messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getVoices") {
    // Get voices from active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: "getVoices" }, (response) => {
          sendResponse(response);
        });
      }
    });
    return true; // Keep message channel open for async response
  }

  if (request.action === "speak") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: "speak",
          text: request.text,
          voice: request.voice,
          rate: request.rate,
          pitch: request.pitch,
          volume: request.volume
        }, (response) => {
          if (chrome.runtime.lastError) {
            console.error('Error sending speak message:', chrome.runtime.lastError.message);
          }
        });
      }
    });
  }

  if (request.action === "stop") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: "stop" }, (response) => {
          if (chrome.runtime.lastError) {
            console.error('Error sending stop message:', chrome.runtime.lastError.message);
          }
        });
      }
    });
  }

  if (request.action === "isSpeaking") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: "isSpeaking" }, (response) => {
          sendResponse(response);
        });
        return true;
      }
    });
  }
});
