const API_KEY = "AIzaSyCgUNG2IwMjHl9VBnA_ZK9y0x7DK-JJQjk";
const API_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "analyzeCode") {
      fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Analyze and optimize the following code with time complexity:\n\n${message.code}` }] }]
        })
      })
      .then(response => response.json())
      .then(data => {
        console.log("API Response:", data); // Debugging line
        if (data && data.candidates && data.candidates.length > 0) {
          sendResponse({ result: data.candidates[0].content.parts[0].text.trim() });
        } else {
          sendResponse({ result: "No analysis available. Check API response." });
        }
      })
      .catch(error => {
        console.error("Error analyzing code:", error);
        sendResponse({ result: "Error analyzing code. Please try again later." });
      });
  
      return true; // Keep response open for async fetch
    }
  });