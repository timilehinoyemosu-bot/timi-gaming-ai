
const form = document.getElementById("chat-form");
const input = document.getElementById("message");
const messages = document.getElementById("messages");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = sender;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage("YOU: " + message, "user");
  input.value = "";

  addMessage("TIMI is thinking... ⚡", "bot");

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    messages.lastChild.textContent = "TIMI: " + data.reply;

  } catch (error) {
    messages.lastChild.textContent =
      "TIMI: Connection error. Try again.";
  }
});
