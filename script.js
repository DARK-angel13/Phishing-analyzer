async function analyzeURL() {

  const url = document.getElementById("urlInput").value;

  const response = await fetch("http://localhost:5678/webhook-test/scan-url", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      url: url
    })
  });

  const data = await response.json();

  document.getElementById("result").innerHTML =
    `Verdict: ${data.verdict}`;
}