// OPS AI ASSISTANT

const chat = document.getElementById("chat");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");
const status = document.getElementById("status");

function addMessage(message, sender) {
    const div = document.createElement("div");
        div.className = "message " + sender;
            div.textContent = message;
                chat.appendChild(div);
                    chat.scrollTop = chat.scrollHeight;
                    }

                    function speak(message) {
                        if (!("speechSynthesis" in window)) return;

                            speechSynthesis.cancel();

                                const voice = new SpeechSynthesisUtterance(message);
                                    voice.lang = "en-IN";
                                        voice.rate = 1;
                                            speechSynthesis.speak(voice);
                                            }

                                            function getResponse(question) {
                                                const q = question.toLowerCase();

                                                    if (q.includes("hello") || q.includes("hi"))
                                                            return "Hello! OPS AI is online. How can I help you?";

                                                                if (q.includes("your name"))
                                                                        return "I am OPS, your personal AI assistant.";

                                                                            if (q.includes("time"))
                                                                                    return "The current time is " + new Date().toLocaleTimeString();

                                                                                        if (q.includes("date"))
                                                                                                return "Today's date is " + new Date().toLocaleDateString();

                                                                                                    if (q.includes("how are you"))
                                                                                                            return "All systems are running normally.";

                                                                                                                if (q.includes("help"))
                                                                                                                        return "You can ask me for the time, date or my name.";

                                                                                                                            return "I heard you say: " + question +
                                                                                                                                    ". My advanced AI connection is coming soon!";
                                                                                                                                    }

                                                                                                                                    function sendMessage() {
                                                                                                                                        const question = input.value.trim();
                                                                                                                                            if (!question) return;

                                                                                                                                                addMessage(question, "user");
                                                                                                                                                    input.value = "";

                                                                                                                                                        const response = getResponse(question);

                                                                                                                                                            setTimeout(() => {
                                                                                                                                                                    addMessage(response, "bot");
                                                                                                                                                                            speak(response);
                                                                                                                                                                                }, 400);
                                                                                                                                                                                }

                                                                                                                                                                                sendBtn.addEventListener("click", sendMessage);

                                                                                                                                                                                input.addEventListener("keydown", (event) => {
                                                                                                                                                                                    if (event.key === "Enter") sendMessage();
                                                                                                                                                                                    });

                                                                                                                                                                                    const Recognition =
                                                                                                                                                                                        window.SpeechRecognition ||
                                                                                                                                                                                            window.webkitSpeechRecognition;

                                                                                                                                                                                            if (Recognition) {
                                                                                                                                                                                                const recognition = new Recognition();
                                                                                                                                                                                                    recognition.lang = "en-IN";

                                                                                                                                                                                                        micBtn.addEventListener("click", () => {
                                                                                                                                                                                                                status.textContent = "● LISTENING...";
                                                                                                                                                                                                                        recognition.start();
                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                recognition.onresult = (event) => {
                                                                                                                                                                                                                                        input.value = event.results[0][0].transcript;
                                                                                                                                                                                                                                                sendMessage();
                                                                                                                                                                                                                                                    };

                                                                                                                                                                                                                                                        recognition.onend = () => {
                                                                                                                                                                                                                                                                status.textContent = "● SYSTEM ONLINE";
                                                                                                                                                                                                                                                                    };

                                                                                                                                                                                                                                                                        recognition.onerror = () => {
                                                                                                                                                                                                                                                                                status.textContent = "● VOICE ERROR";
                                                                                                                                                                                                                                                                                    };
                                                                                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                                                                        micBtn.disabled = true;
                                                                                                                                                                                                                                                                                            status.textContent = "● VOICE NOT SUPPORTED";
                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                            console.log("OPS AI is online!");