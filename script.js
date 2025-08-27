const flow = {
  start: {
    msg: "Wybierz sprawę w urzędzie: dowód osobisty / paszport / meldunek",
  },
  dowod: { msg: "Aby wyrobić dowód, potrzebujesz zdjęcie i formularz. Masz je?" },
  paszport: { msg: "Paszport składa się w urzędzie wojewódzkim. Masz rezerwację?" },
  meldunek: { msg: "Do meldunku potrzebny jest tytuł prawny do lokalu. Masz umowę/najem?" }
};

let state = "start";
const chat = document.getElementById("chat");
const input = document.getElementById("userInput");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function botSpeak(text) {
  addMessage(text, "bot");
}

function sendMessage() {
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "user");
  input.value = "";
  
  if (state === "start") {
    if (text.toLowerCase().includes("dowód")) {
      state = "dowod"; botSpeak(flow.dowod.msg);
    } else if (text.toLowerCase().includes("paszport")) {
      state = "paszport"; botSpeak(flow.paszport.msg);
    } else if (text.toLowerCase().includes("meldunek")) {
      state = "meldunek"; botSpeak(flow.meldunek.msg);
    } else {
      botSpeak("Nie rozumiem. Wpisz: dowód, paszport albo meldunek.");
    }
  } else {
    botSpeak("Dziękuję. To koniec demo.");
    state = "start";
  }
}

botSpeak(flow.start.msg);