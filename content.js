document.addEventListener("keydown", async (event) => {
    if (event.ctrlKey && event.altKey && event.key === "R") {
      const code = document.querySelector("pre")?.textContent || "";
      if (code) {
        chrome.runtime.sendMessage({ action: "analyzeCode", code }, (response) => {
          const analysisBox = document.createElement("div");
          analysisBox.innerText = "AI Analysis: " + response.result;
          analysisBox.style.position = "fixed";
          analysisBox.style.bottom = "20px";
          analysisBox.style.right = "20px";
          analysisBox.style.background = "white";
          analysisBox.style.padding = "10px";
          analysisBox.style.border = "1px solid black";
          analysisBox.style.zIndex = "1000";
          document.body.appendChild(analysisBox);
        });
      }
    }
  });