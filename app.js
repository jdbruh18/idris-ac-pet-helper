// App.js - Main application logic with AI, Blockchain and Advanced Animations
import aiModel from './ai-model.js';
import blockchain from './blockchain.js';
import { findResponse, petPhrases } from './knowledge-base.js';

// Reference AI model and blockchain from global scope
// (aiModel and blockchain are defined in their respective JS files)
// (findResponse and petPhrases are defined in knowledge-base.js)

// DOM elements
const chatContainer = document.getElementById('chat-messages');
const userInput = document.getElementById('user-message');
const sendButton = document.getElementById('send-btn');
const suggestedButtons = document.getElementById('suggested-responses');
const aiProcessingElement = document.getElementById('ai-processing');
const neuralNetworkContainer = document.querySelector('.neural-network');
const walletButton = document.getElementById('connect-wallet');
const tokenBalanceElement = document.getElementById('token-balance');
const balanceAmount = document.getElementById('balance-amount');

// Initialize neural network visualization
initNeuralNetwork();

// Initialize blockchain
let walletConnected = false;
let tokenBalance = 0;

// Event listeners
sendButton.addEventListener('click', handleSendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSendMessage();
    }
});

// Wallet connection
walletButton.addEventListener('click', async () => {
    if (!walletConnected) {
        walletButton.disabled = true;
        walletButton.textContent = 'Connecting...';
        
        try {
            await blockchain.connectWallet();
            walletConnected = true;
            const balanceResult = await blockchain.getTokenBalance();
            tokenBalance = balanceResult.balance;
            
            // Update UI
            walletButton.textContent = 'Wallet Connected';
            walletButton.classList.add('connected');
            balanceAmount.textContent = tokenBalance;
            tokenBalanceElement.classList.remove('hidden');
            
            // Show success notification
            const notification = document.createElement('div');
            notification.className = 'blockchain-notification';
            notification.textContent = 'Wallet connected successfully!';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 100);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 3000);
        } catch (error) {
            console.error('Wallet connection failed:', error);
            walletButton.textContent = 'Connect Wallet';
            
            // Show error notification
            const notification = document.createElement('div');
            notification.className = 'blockchain-notification error';
            notification.textContent = 'Wallet connection failed. Please try again.';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 100);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 3000);
        }
        
        walletButton.disabled = false;
    }
});

// Add initial greeting
function addBotMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'message bot-message';
    messageElement.innerHTML = message;
    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Add user message to chat
function addUserMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'message user-message';
    messageElement.textContent = message;
    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Handle send message button click
async function handleSendMessage() {
    const message = userInput.value.trim();
    if (message.length === 0) return;
    
    // Add user message to chat
    addUserMessage(message);
    userInput.value = '';
    
    // Show AI processing animation
    showAIProcessing();
    
    // Process user input with AI model
    try {
        // Get AI prediction
        const prediction = await aiModel.predict(message);
        let category = 'general';
        let confidence = 0;
        for (const cat in prediction) {
            if (prediction[cat] > confidence) {
                confidence = prediction[cat];
                category = cat;
            }
        }
        
        console.log('AI Prediction:', category, 'Confidence:', confidence);
        
        // Process the user input
        await processUserInput(message, category, confidence);
        
        // Reward user with tokens if wallet is connected and confidence is high
        if (walletConnected && confidence > 0.7) {
            const rewardResult = await blockchain.rewardUser(Math.floor(confidence * 10));
            const tokensRewarded = rewardResult.success ? Math.floor(confidence * 10) : 0;
            if (tokensRewarded > 0) {
                tokenBalance += tokensRewarded;
                balanceAmount.textContent = tokenBalance;
                showTokenReward(tokensRewarded);
            }
        }
    } catch (error) {
        console.error('Error processing message:', error);
        addBotMessage("Woof! I'm having trouble understanding. Can you try again?");
    } finally {
        // Hide AI processing animation
        hideAIProcessing();
    }
}

// Process user input and generate response
async function processUserInput(input, category, confidence) {
    // Get response from knowledge base
    const response = findResponse(input, category);
    
    // Add random pet phrase to response
    const randomPhrase = getRandomPetPhrase(response.type);
    const fullResponse = `${randomPhrase}${response.text}`;
    
    // Add bot message to chat
    addBotMessage(fullResponse);
    
    // Update suggested buttons
    updateSuggestedButtons(response.suggestions || []);
}

// Get random pet phrase based on response type
function getRandomPetPhrase(type) {
    const phrases = petPhrases[type] || petPhrases.default;
    return phrases[Math.floor(Math.random() * phrases.length)];
}

// Update suggested buttons
function updateSuggestedButtons(suggestions) {
    suggestedButtons.innerHTML = '';
    
    if (suggestions.length === 0) {
        suggestedButtons.classList.add('hidden');
        return;
    }
    
    suggestions.forEach(suggestion => {
        const button = document.createElement('button');
        button.className = 'suggested-button';
        button.textContent = suggestion;
        button.addEventListener('click', () => {
            userInput.value = suggestion;
            handleSendMessage();
        });
        suggestedButtons.appendChild(button);
    });
    
    suggestedButtons.classList.remove('hidden');
}

// Initialize neural network visualization
function initNeuralNetwork() {
    // Clear existing nodes
    neuralNetworkContainer.innerHTML = '';
    
    // Create layers
    const layers = [4, 8, 6, 3]; // Input, hidden layers, output
    const nodes = [];
    
    // Create nodes for each layer
    layers.forEach((nodeCount, layerIndex) => {
        const layerNodes = [];
        
        for (let i = 0; i < nodeCount; i++) {
            const node = document.createElement('div');
            node.className = 'node';
            node.style.left = `${(layerIndex / (layers.length - 1)) * 100}%`;
            node.style.top = `${(i / (nodeCount - 1)) * 100}%`;
            
            // Adjust for single node case
            if (nodeCount === 1) {
                node.style.top = '50%';
            }
            
            neuralNetworkContainer.appendChild(node);
            layerNodes.push(node);
        }
        
        nodes.push(layerNodes);
    });
    
    // Create connections between nodes
    for (let i = 0; i < nodes.length - 1; i++) {
        const currentLayer = nodes[i];
        const nextLayer = nodes[i + 1];
        
        currentLayer.forEach(startNode => {
            nextLayer.forEach(endNode => {
                const connection = document.createElement('div');
                connection.className = 'connection';
                
                // Calculate positions
                const startRect = startNode.getBoundingClientRect();
                const endRect = endNode.getBoundingClientRect();
                const containerRect = neuralNetworkContainer.getBoundingClientRect();
                
                const startX = (startRect.left + startRect.width / 2) - containerRect.left;
                const startY = (startRect.top + startRect.height / 2) - containerRect.top;
                const endX = (endRect.left + endRect.width / 2) - containerRect.left;
                const endY = (endRect.top + endRect.height / 2) - containerRect.top;
                
                // Calculate length and angle
                const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
                const angle = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);
                
                // Set styles
                connection.style.width = `${length}px`;
                connection.style.left = `${startX}px`;
                connection.style.top = `${startY}px`;
                connection.style.transform = `rotate(${angle}deg)`;
                
                neuralNetworkContainer.appendChild(connection);
            });
        });
    }
}

// Show AI processing animation
function showAIProcessing() {
    aiProcessingElement.classList.remove('hidden');
    
    // Activate random nodes
    const nodes = document.querySelectorAll('.node');
    const activateNode = () => {
        const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
        randomNode.classList.add('active');
        
        setTimeout(() => {
            randomNode.classList.remove('active');
        }, 500);
    };
    
    // Start activation interval
    const activationInterval = setInterval(activateNode, 200);
    
    // Store interval ID for cleanup
    aiProcessingElement.dataset.intervalId = activationInterval;
}

// Hide AI processing animation
function hideAIProcessing() {
    // Clear activation interval
    clearInterval(parseInt(aiProcessingElement.dataset.intervalId));
    
    // Hide element
    aiProcessingElement.classList.add('hidden');
    
    // Reset all nodes
    document.querySelectorAll('.node').forEach(node => {
        node.classList.remove('active');
    });
}

// Show token reward animation
function showTokenReward(amount) {
    const reward = document.createElement('div');
    reward.className = 'token-reward';
    reward.textContent = `+${amount} IDRIS`;
    document.body.appendChild(reward);
    
    setTimeout(() => {
        reward.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        reward.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(reward);
        }, 500);
    }, 3000);
}

// Add initial greeting on page load
document.addEventListener('DOMContentLoaded', () => {
    const greeting = getRandomPetPhrase('greeting');
    const initialMessage = `${greeting}I'm Idris, your AI-powered AC mechanic assistant! How can I help you today?`;
    addBotMessage(initialMessage);
    
    // Add initial suggested buttons
    updateSuggestedButtons([
        "My AC isn't cooling",
        "What's wrong with my compressor?",
        "How do I check refrigerant pressure?"
    ]);
});