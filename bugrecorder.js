(function(){
  const logs = [];
  const sessionInfo = {
    browser: navigator.userAgent,
    url: window.location.href,
    time: new Date().toISOString()
  };

  // Capture errors
  const origError = console.error;
  console.error = function(...args) {
    logs.push({ type: "error", args, time: Date.now() });
    origError.apply(console, args);
  };

  // Capture clicks
  document.addEventListener("click", (e) => {
    logs.push({ 
      type: "click", 
      target: e.target.tagName, 
      text: e.target.innerText?.slice(0,50), 
      time: Date.now() 
    });
  });

  // Floating "Report Bug" button
  const btn = document.createElement("button");
  btn.innerText = "Report Bug";
  Object.assign(btn.style, { 
    position: "fixed", bottom: "20px", right: "20px",
    background: "#f44", color: "#fff", padding: "10px", 
    borderRadius: "6px", cursor: "pointer", zIndex: 9999
  });

  btn.onclick = () => {
    alert("Sending bug report:\n\n" + JSON.stringify({sessionInfo, logs}, null, 2));
    // Later: replace alert() with fetch("https://api.yourdomain.com/report", { ... })
  };

  document.body.appendChild(btn);
})();
