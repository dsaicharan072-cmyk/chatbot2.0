const button = document.querySelector('#button');
const textInput = document.querySelector('#userInput');
const chatBox = document.querySelector('#chatBox');
const typingIndicator = document.querySelector('#typingIndicator');

// Ensure typing indicator is at the bottom initially
chatBox.appendChild(typingIndicator);

function scrollToBottom() {
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showTypingIndicator() {
    typingIndicator.style.display = 'flex';
    chatBox.appendChild(typingIndicator);
    scrollToBottom();
}

function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}

// Convert markdown to simple HTML or just text (we will keep it simple and just use innerText to handle multiline safely)
function addMessage(text, sender) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('message-wrapper', sender);
    
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.innerText = text;
    
    wrapper.appendChild(messageDiv);
    
    chatBox.insertBefore(wrapper, typingIndicator);
    scrollToBottom();
}

async function handleSend() {
    const textVal = textInput.value.trim();
    if (!textVal) return;
    
    textInput.value = '';
    
    addMessage(textVal, 'user');
    showTypingIndicator();
    
    try {
        const response = await axios.post('/ask', { q: textVal });
        hideTypingIndicator();
        if (response.data) {
            addMessage(response.data, 'bot');
        } else {
            addMessage("Sorry, I didn't get a response.", 'bot');
        }
    } catch (error) {
        console.error(error);
        hideTypingIndicator();
        addMessage("Oops! Something went wrong. Please try again.", 'bot');
    }
}

button.addEventListener('click', handleSend);

textInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSend();
    }
});