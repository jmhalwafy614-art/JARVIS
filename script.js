
const input = document.getElementById("userInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");

let lastReply = "";

function addMessage(text, type) {
    const div = document.createElement("div");

    div.className = "message " + type;
    div.textContent = text;

    messages.appendChild(div);

    document.getElementById("chat").scrollTop =
        document.getElementById("chat").scrollHeight;
}

function jarvisReply(message) {

    const text = message.toLowerCase();

    if (text.includes("مرحبا") || text.includes("هلا")) {
        return "أهلاً بك! أنا JARVIS، كيف أستطيع مساعدتك؟";
    }

    if (text.includes("اسمك")) {
        return "أنا JARVIS، مساعدك الشخصي.";
    }

    if (text.includes("برمجة")) {
        return "أنا جاهز لمساعدتك في HTML وCSS وJavaScript وPython.";
    }

    if (text.includes("وقت")) {
        return "الوقت الآن: " + new Date().toLocaleTimeString("ar-SA");
    }

    if (text.includes("تاريخ")) {
        return "تاريخ اليوم: " + new Date().toLocaleDateString("ar-SA");
    }

    if (text.includes("شكرا")) {
        return "العفو! أنا هنا لمساعدتك.";
    }

    return "وصلت رسالتك! هذه نسخة تجريبية من JARVIS. سنربط الذكاء الاصطناعي الحقيقي في الخطوة القادمة.";
}

function sendMessage() {

    const message = input.value.trim();

    if (!message) return;

    welcome.style.display = "none";

    addMessage(message, "user");

    input.value = "";

    const reply = jarvisReply(message);

    lastReply = reply;

    setTimeout(() => {
        addMessage(reply, "bot");
    }, 400);
}

document.getElementById("sendBtn")
    .addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

// NEW CHAT

document.getElementById("newChat")
    .addEventListener("click", function() {
        messages.innerHTML = "";
        welcome.style.display = "block";
        input.value = "";
        lastReply = "";
    });

// VOICE RECOGNITION

const micBtn = document.getElementById("micBtn");

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "ar-SA";
    recognition.interimResults = false;

    micBtn.addEventListener("click", function() {
        recognition.start();
    });

    recognition.onresult = function(event) {
        input.value = event.results[0][0].transcript;
        sendMessage();
    };

    recognition.onerror = function() {
        alert("تعذر استخدام المايك. تأكد من السماح للمتصفح باستخدامه.");
    };

} else {
    micBtn.addEventListener("click", function() {
        alert("متصفحك لا يدعم التعرف على الصوت.");
    });
}

// TEXT TO SPEECH

function speak(text) {

    if (!("speechSynthesis" in window)) {
        alert("الرد الصوتي غير مدعوم في متصفحك.");
        return;
    }

    speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(text);

    voice.lang = "ar-SA";
    voice.rate = 1;
    voice.pitch = 1;

    speechSynthesis.speak(voice);
}

// Double click on a JARVIS reply to hear it.
messages.addEventListener("dblclick", function(event) {
    if (event.target.classList.contains("bot")) {
        speak(event.target.textContent);
    }
});
