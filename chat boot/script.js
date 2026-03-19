// Select important HTML elements
const inputField = document.querySelector(".chat-input input");
const sendButton = document.querySelector(".chat-input button");
const chatBox = document.querySelector(".chat-box");

// Question & Answer database (you can add more)
const qaData = {
    "what is html": "HTML stands for HyperText Markup Language.",
    "what is css": "CSS stands for Cascading Style Sheets.",
    "what is javascript": "JavaScript is a programming language used to make web pages interactive.",
    "who invented javascript": "JavaScript was invented by Brendan Eich.",
    "what is chat bot": "A chatbot is a computer program that simulates human conversation."
};

// Function to add a message to the chat box
function addMessage(message, className) {
    const div = document.createElement("div");
    div.className = className;
    div.innerText = message;
    chatBox.appendChild(div);

    // Auto scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Function to handle sending message
function sendMessage() {
    // Get user input and convert to lowercase
    const userQuestion = inputField.value.trim().toLowerCase();

    // Do nothing if input is empty
    if (userQuestion === "") {
        alert("Please type a question!");
        return;
    }

    // Show user message
    addMessage(userQuestion, "user-message");

    // Default bot reply
    let botReply = "❌ Sorry, I don't know the answer to that.";

    // Check if question exists in database
    if (qaData[userQuestion]) {
        botReply = qaData[userQuestion];
    }

    // Show bot reply after short delay
    setTimeout(() => {
        addMessage(botReply, "bot-message");
    }, 500);

    // Clear input field
    inputField.value = "";
}

// Send message on button click
sendButton.addEventListener("click", sendMessage);

// Send message on Enter key press
inputField.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});
