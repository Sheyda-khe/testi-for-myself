// =============================
//  CYBERWISE CHATBOT SCRIPT
// =============================

// Elements
const chatBox = document.getElementById("chatbot");
const chatMessages = document.getElementById("chat-messages");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const chatClose = document.getElementById("chat-close");

// -----------------------------
//  Add a message to the chat
// -----------------------------
function addMessage(text, sender = "bot") {
  const msg = document.createElement("div");
  msg.classList.add("msg", sender);
  msg.innerText = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// -----------------------------
//  Auto-welcome message
// -----------------------------
window.addEventListener("load", () => {
  setTimeout(() => {
    addMessage("Hello! 👋\nHow can I assist you today?", "bot");
  }, 600);
});

// -----------------------------
//  Send user's message
// -----------------------------
function sendMessage() {
  const text = chatInput.value.trim();
  if (text === "") return;

  addMessage(text, "user");
  chatInput.value = "";

  // Simple bot reply
  setTimeout(() => {
    addMessage("I understand! Feel free to ask me anything. 😊", "bot");
  }, 500);
}

// Send button click
chatSend.addEventListener("click", sendMessage);

// Send using ENTER key
chatInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

// -----------------------------
//  Close chatbot
// -----------------------------
chatClose.addEventListener("click", () => {
  chatBox.style.display = "none";
});
