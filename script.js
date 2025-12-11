const chatMessages = document.getElementById("chat-messages");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");

const responses = [
  { keywords: ["hei","moi"], reply: "Hei! Miten voin auttaa sinua tänään?" },
  { keywords: ["salasana","password"], reply: "Käytä pitkää ja vahvaa salasanaa ja älä käytä samaa salasanaa useassa palvelussa." },
  { keywords: ["phishing"], reply: "Tarkista aina lähettäjän osoite ja älä klikkaa epäilyttäviä linkkejä." },
  { keywords: ["verkkokauppa","online shopping"], reply: "Varmista, että kauppa on luotettava ja käytä SSL-yhteyttä (https)." },
  { keywords: ["oletko auki"], reply: "Kyllä, olemme käytettävissä 24/7!" }
];

function sendMessage(){
  const msg = chatInput.value.trim();
  if(!msg) return;

  const userMsg = document.createElement("div");
  userMsg.innerHTML = `<strong>Sinä:</strong> ${msg}`;
  chatMessages.appendChild(userMsg);

  let reply = "Anteeksi, en ymmärtänyt. Kysy jotain muuta.";
  for(const item of responses){
    for(const kw of item.keywords){
      if(msg.toLowerCase().includes(kw)){
        reply = item.reply;
        break;
      }
    }
  }

  const botMsg = document.createElement("div");
  botMsg.innerHTML = `<strong>Bot:</strong> ${reply}`;
  chatMessages.appendChild(botMsg);

  chatInput.value="";
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatSend.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", e=>{ if(e.key==="Enter") sendMessage(); });
