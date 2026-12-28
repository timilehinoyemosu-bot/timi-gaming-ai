
const form = document.getElementById("chat-form");
const input = document.getElementById("message");
const messages = document.getElementById("messages");

let history = JSON.parse(localStorage.getItem("timiHistory") || "[]");
const newChatBtn = document.getElementById("new-chat");

newChatBtn.addEventListener("click", () => {
  history = [];

  localStorage.removeItem("timiHistory");

  messages.innerHTML =
    '<div class="bot">TIMI: New chat started! What do you need? ⚡</div>';
});
function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = sender;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div;
}

// Restore previous chat
history.forEach(msg => {
  addMessage(
    (msg.role === "user" ? "YOU: " : "TIMI: ") + msg.content,
    msg.role === "user" ? "user" : "bot"
  );
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage("YOU: " + message, "user");
  input.value = "";

  history.push({
    role: "user",
    content: message
  });

  const thinking = addMessage("TIMI is thinking... ⚡", "bot");

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message,
mode: document.getElementById("ai-mode").value,
history: history.slice(-20)
      })
    });

    const data = await response.json();

    thinking.textContent = "TIMI: ";

let i = 0;

function typeReply() {
  if (i < data.reply.length) {
    thinking.textContent += data.reply.charAt(i);
    i++;
    setTimeout(typeReply, 15);
  }
}

typeReply();
    history.push({
      role: "assistant",
      content: data.reply
    });

    localStorage.setItem(
      "timiHistory",
      JSON.stringify(history.slice(-40))
    );

  } catch (error) {
    thinking.textContent = "TIMI: Connection error. Try again.";
  }
});
const voiceBtn = document.getElementById("voice-btn");

voiceBtn.addEventListener("click", () => {
  const lastReply = [...history]
    .reverse()
    .find(msg => msg.role === "assistant");

  if (!lastReply) {
    alert("TIMI has not replied yet!");
    return;
  }

  const speech = new SpeechSynthesisUtterance(lastReply.content);

  speech.lang = "en-US";
  speech.rate = 1;
  speech.pitch = 1;

  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
});
const micBtn = document.getElementById("mic-btn");

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  micBtn.addEventListener("click", () => {
    recognition.start();
    micBtn.textContent = "🎤 LISTENING...";
  });

  recognition.onresult = (event) => {
    input.value = event.results[0][0].transcript;
    micBtn.textContent = "🎤 MIC";
  };

  recognition.onend = () => {
    micBtn.textContent = "🎤 MIC";
  };

  recognition.onerror = () => {
    micBtn.textContent = "🎤 MIC";
    alert("Microphone error. Try again!");
  };

} else {
  micBtn.textContent = "MIC NOT SUPPORTED";
}
