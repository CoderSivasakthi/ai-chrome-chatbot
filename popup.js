document.getElementById("analyze").addEventListener("click", () => {
    const code = document.getElementById("codeInput").value;
    chrome.runtime.sendMessage({ action: "analyzeCode", code }, (response) => {
      document.getElementById("output").innerText = "AI Analysis: " + response.result;
    });
  });