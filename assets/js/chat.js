// Live Chat Support JavaScript - Optimized for Performance

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

let chatMessages = [];
let chatBotResponses = {
    booking: [
        "I can help you with booking issues! What specific problem are you experiencing?",
        "Are you having trouble with hotel bookings, flight reservations, or something else?",
        "Let me assist you with your booking. Can you provide your booking reference number?"
    ],
    travel: [
        "I'm here to help with your travel questions! What would you like to know?",
        "Are you looking for destination recommendations, travel tips, or visa information?",
        "What specific travel information can I help you with today?"
    ],
    support: [
        "I'm here to help with any app-related issues. What seems to be the problem?",
        "Are you experiencing technical difficulties with the website or mobile app?",
        "Let me know what technical issue you're facing and I'll do my best to help!"
    ],
    general: [
        "How can I assist you today?",
        "I'm here to help! What can I do for you?",
        "Thanks for reaching out! What do you need help with?",
        "Hello! I'm your travel assistant. How may I help you today?"
    ]
};

let chatKeywords = {
    booking: ['book', 'booking', 'reservation', 'reserve', 'cancel', 'refund', 'payment', 'hotel', 'flight'],
    travel: ['destination', 'visa', 'passport', 'weather', 'best time', 'recommendation', 'itinerary', 'budget', 'currency'],
    support: ['error', 'bug', 'problem', 'issue', 'not working', 'login', 'password', 'account', 'technical'],
    price: ['price', 'cost', 'expensive', 'cheap', 'budget', 'discount', 'offer', 'deal'],
    safety: ['safe', 'safety', 'security', 'dangerous', 'crime', 'health', 'insurance']
};

// Initialize chat - Optimized with lazy loading
function initializeChat() {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    // Use requestIdleCallback for non-blocking initialization
    requestIdleCallback(() => {
        // Add welcome message
        addChatMessage('bot', {
            text: "Hello! How can I help you today?",
            quickOptions: [
                { text: "Booking Help", action: "selectChatOption('booking')" },
                { text: "Travel Queries", action: "selectChatOption('travel')" },
                { text: "App Support", action: "selectChatOption('support')" }
            ]
        });
        
        // Initialize auto-scroll observer
        initializeChatScroll();
    });
}

// Optimize chat scrolling with intersection observer
function initializeChatScroll() {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    // Auto-scroll to bottom when new messages are added
    const scrollObserver = new MutationObserver(() => {
        requestAnimationFrame(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        });
    });
    
    scrollObserver.observe(chatMessages, {
        childList: true,
        subtree: true
    });
}

// Toggle chat window
function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatBadge = document.getElementById('chatBadge');
    
    if (chatWindow.style.display === 'none' || !chatWindow.style.display) {
        chatWindow.style.display = 'flex';
        chatBadge.style.display = 'none';
        
        // Initialize chat if first time opening
        if (chatMessages.length === 0) {
            initializeChat();
        }
        
        // Scroll to bottom
        setTimeout(() => {
            const messagesContainer = document.getElementById('chatMessages');
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 100);
    } else {
        chatWindow.style.display = 'none';
    }
}

// Select chat option (booking, travel, support)
function selectChatOption(option) {
    addChatMessage('user', { text: `I need help with ${option}` });
    
    setTimeout(() => {
        const responses = chatBotResponses[option] || chatBotResponses.general;
        const response = responses[Math.floor(Math.random() * responses.length)];
        
        let botMessage = { text: response };
        
        // Add specific quick options based on category
        if (option === 'booking') {
            botMessage.quickOptions = [
                { text: "Hotel Booking", action: "handleBookingQuery('hotel')" },
                { text: "Flight Booking", action: "handleBookingQuery('flight')" },
                { text: "Cancellation", action: "handleBookingQuery('cancel')" },
                { text: "Payment Issue", action: "handleBookingQuery('payment')" }
            ];
        } else if (option === 'travel') {
            botMessage.quickOptions = [
                { text: "Destination Info", action: "handleTravelQuery('destination')" },
                { text: "Best Time to Visit", action: "handleTravelQuery('timing')" },
                { text: "Visa Requirements", action: "handleTravelQuery('visa')" },
                { text: "Budget Planning", action: "handleTravelQuery('budget')" }
            ];
        } else if (option === 'support') {
            botMessage.quickOptions = [
                { text: "Login Issues", action: "handleSupportQuery('login')" },
                { text: "Technical Problem", action: "handleSupportQuery('technical')" },
                { text: "Account Settings", action: "handleSupportQuery('account')" },
                { text: "Feature Request", action: "handleSupportQuery('feature')" }
            ];
        }
        
        addChatMessage('bot', botMessage);
    }, 1000);
}

// Handle booking queries
function handleBookingQuery(type) {
    const queries = {
        hotel: "I can help you with hotel bookings! Are you looking to make a new reservation, modify an existing one, or having trouble with the booking process?",
        flight: "I'm here to assist with flight bookings! Do you need help finding flights, making a reservation, or managing an existing booking?",
        cancel: "I understand you need to cancel a booking. To help you better, could you please provide your booking reference number?",
        payment: "I can help resolve payment issues. Are you having trouble with payment processing, refunds, or billing questions?"
    };
    
    addChatMessage('user', { text: `Help with ${type} booking` });
    
    setTimeout(() => {
        addChatMessage('bot', { 
            text: queries[type],
            quickOptions: [
                { text: "Contact Agent", action: "connectToAgent()" },
                { text: "View My Bookings", action: "showUserBookings()" }
            ]
        });
    }, 1000);
}

// Handle travel queries
function handleTravelQuery(type) {
    const queries = {
        destination: "I'd love to help you find the perfect destination! What type of experience are you looking for? Beach, mountains, city, adventure, or cultural sites?",
        timing: "Great question! The best time to visit depends on your destination and preferences. Which destination are you interested in?",
        visa: "Visa requirements vary by destination and your nationality. Which country are you planning to visit?",
        budget: "I can help you plan your travel budget! Our budget calculator can estimate costs based on your destination, duration, and travel style. Would you like me to open it for you?"
    };
    
    addChatMessage('user', { text: `Question about ${type}` });
    
    setTimeout(() => {
        let response = { text: queries[type] };
        
        if (type === 'budget') {
            response.quickOptions = [
                { text: "Open Budget Calculator", action: "openBudgetCalculator(); showNotification('Budget Calculator opened!', 'success');" },
                { text: "Budget Tips", action: "provideBudgetTips()" }
            ];
        } else if (type === 'destination') {
            response.quickOptions = [
                { text: "Beach Destinations", action: "suggestDestinations('beach')" },
                { text: "City Breaks", action: "suggestDestinations('city')" },
                { text: "Adventure Travel", action: "suggestDestinations('adventure')" },
                { text: "Cultural Sites", action: "suggestDestinations('culture')" }
            ];
        }
        
        addChatMessage('bot', response);
    }, 1000);
}

// Handle support queries
function handleSupportQuery(type) {
    const queries = {
        login: "I can help with login issues! Are you having trouble signing in, forgot your password, or need to reset your account?",
        technical: "I'm sorry you're experiencing technical difficulties. Can you describe what's happening? For example, is the page not loading, are you getting error messages, or is a feature not working?",
        account: "I can help with account settings! Do you need to update your profile, change your password, manage notifications, or delete your account?",
        feature: "We love hearing feature suggestions! What functionality would you like to see added to our platform?"
    };
    
    addChatMessage('user', { text: `Help with ${type}` });
    
    setTimeout(() => {
        let response = { text: queries[type] };
        
        if (type === 'login') {
            response.quickOptions = [
                { text: "Reset Password", action: "resetPassword()" },
                { text: "Account Recovery", action: "recoverAccount()" }
            ];
        } else if (type === 'account') {
            response.quickOptions = [
                { text: "Update Profile", action: "showProfile()" },
                { text: "Privacy Settings", action: "showPrivacySettings()" }
            ];
        }
        
        addChatMessage('bot', response);
    }, 1000);
}

// Send chat message - Optimized
function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Show typing indicator immediately
    const sendBtn = document.querySelector('#chatInput + .btn');
    if (sendBtn) {
        sendBtn.disabled = true;
        sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    }
    
    // Add user message
    addChatMessage('user', { text: message });
    chatInput.value = '';
    
    // Use requestIdleCallback for non-blocking response generation
    requestIdleCallback(() => {
        // Simulate typing delay with reduced time
        const delay = 500 + Math.random() * 500; // Reduced delay
        
        setTimeout(() => {
            const botResponse = generateBotResponse(message);
            addChatMessage('bot', botResponse);
            
            // Restore send button
            if (sendBtn) {
                sendBtn.disabled = false;
                sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
            }
        }, delay);
    });
}

// Generate bot response based on user input
function generateBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Check for specific keywords
    for (const [category, keywords] of Object.entries(chatKeywords)) {
        if (keywords.some(keyword => message.includes(keyword))) {
            const responses = chatBotResponses[category] || chatBotResponses.general;
            const response = responses[Math.floor(Math.random() * responses.length)];
            
            return {
                text: response,
                quickOptions: getQuickOptionsForCategory(category)
            };
        }
    }
    
    // Greeting responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return {
            text: "Hello! I'm here to help you with all your travel needs. What can I assist you with today?",
            quickOptions: [
                { text: "Book a Trip", action: "selectChatOption('booking')" },
                { text: "Get Travel Info", action: "selectChatOption('travel')" },
                { text: "Technical Help", action: "selectChatOption('support')" }
            ]
        };
    }
    
    // Thank you responses
    if (message.includes('thank') || message.includes('thanks')) {
        return {
            text: "You're very welcome! Is there anything else I can help you with today?",
            quickOptions: [
                { text: "More Questions", action: "selectChatOption('general')" },
                { text: "End Chat", action: "endChat()" }
            ]
        };
    }
    
    // Default response
    return {
        text: "I understand you're asking about: \"" + userMessage + "\". Let me connect you with the right information or a human agent who can better assist you.",
        quickOptions: [
            { text: "Connect to Agent", action: "connectToAgent()" },
            { text: "Browse FAQ", action: "showFAQ()" },
            { text: "Start Over", action: "initializeChat()" }
        ]
    };
}

// Get quick options for category
function getQuickOptionsForCategory(category) {
    const options = {
        booking: [
            { text: "Make Booking", action: "openBookingPortal()" },
            { text: "View Bookings", action: "showBookings()" }
        ],
        travel: [
            { text: "Explore Destinations", action: "scrollToSection('destinations')" },
            { text: "Check Weather", action: "openWeatherChecker()" }
        ],
        support: [
            { text: "Contact Support", action: "connectToAgent()" },
            { text: "Report Issue", action: "reportIssue()" }
        ]
    };
    
    return options[category] || [];
}

// Add message to chat
function addChatMessage(sender, message) {
    const chatMessagesContainer = document.getElementById('chatMessages');
    if (!chatMessagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    
    let messageContent = `
        <div class="message-content">
            <p>${message.text}</p>
    `;
    
    // Add quick options if available
    if (message.quickOptions && message.quickOptions.length > 0) {
        messageContent += `
            <div class="quick-options">
                ${message.quickOptions.map(option => `
                    <button onclick="${option.action}">${option.text}</button>
                `).join('')}
            </div>
        `;
    }
    
    messageContent += '</div>';
    messageDiv.innerHTML = messageContent;
    
    chatMessagesContainer.appendChild(messageDiv);
    
    // Store message
    chatMessages.push({ sender, message, timestamp: new Date() });
    
    // Scroll to bottom
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    
    // Add typing indicator for bot responses
    if (sender === 'user') {
        addTypingIndicator();
    }
}

// Add typing indicator
function addTypingIndicator() {
    const chatMessagesContainer = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    // Add CSS for typing animation
    const style = document.createElement('style');
    style.textContent = `
        .typing-dots {
            display: flex;
            gap: 4px;
            padding: 10px;
        }
        .typing-dots span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #667eea;
            animation: typing 1.4s infinite ease-in-out;
        }
        .typing-dots span:nth-child(2) {
            animation-delay: -1.2s;
        }
        .typing-dots span:nth-child(3) {
            animation-delay: -1.0s;
        }
        @keyframes typing {
            0%, 80%, 100% {
                opacity: 0.3;
                transform: scale(0.8);
            }
            40% {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;
    document.head.appendChild(style);
    
    chatMessagesContainer.appendChild(typingDiv);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    
    // Remove typing indicator after a delay
    setTimeout(() => {
        if (typingDiv.parentNode) {
            typingDiv.remove();
        }
    }, 2000);
}

// Helper functions for chat actions
function connectToAgent() {
    addChatMessage('user', { text: "I'd like to speak with a human agent" });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: "I'm connecting you with one of our travel specialists. Please hold on for a moment...",
        });
        
        setTimeout(() => {
            addChatMessage('bot', {
                text: "Hi! This is Sarah from Travel Explorer support. I'm here to help you personally. What can I assist you with today?",
                quickOptions: [
                    { text: "Booking Issue", action: "handleAgentQuery('booking')" },
                    { text: "Travel Question", action: "handleAgentQuery('travel')" },
                    { text: "Technical Problem", action: "handleAgentQuery('technical')" }
                ]
            });
        }, 3000);
    }, 1000);
}

function handleAgentQuery(type) {
    const responses = {
        booking: "I can definitely help you with your booking concerns. Could you please provide me with your booking reference number or email address?",
        travel: "I'd be happy to help with your travel questions! I have access to the latest travel information and can provide personalized recommendations.",
        technical: "I'll help you resolve any technical issues you're experiencing. Can you tell me what specific problem you're encountering?"
    };
    
    addChatMessage('user', { text: `I need help with ${type}` });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: responses[type],
            quickOptions: [
                { text: "Provide Details", action: "provideDetails()" },
                { text: "Call Me Instead", action: "requestCallback()" }
            ]
        });
    }, 1500);
}

function provideDetails() {
    addChatMessage('user', { text: "Let me provide you with the details" });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: "Perfect! Please share the relevant details and I'll do my best to help you right away. You can type them in the message box below."
        });
    }, 1000);
}

function requestCallback() {
    addChatMessage('user', { text: "I'd prefer a phone call" });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: "I understand you'd prefer to speak by phone. I can arrange for one of our agents to call you. What's the best number to reach you at, and what time works best?",
            quickOptions: [
                { text: "Call Now", action: "scheduleImmediateCall()" },
                { text: "Schedule Later", action: "scheduleCallback()" }
            ]
        });
    }, 1000);
}

function scheduleImmediateCall() {
    addChatMessage('user', { text: "Please call me now" });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: "I've arranged for one of our specialists to call you within the next 5-10 minutes. Please keep your phone handy! Is there anything else I can help you with while you wait?"
        });
        showNotification('Call scheduled! You will receive a call within 5-10 minutes.', 'success');
    }, 1000);
}

function scheduleCallback() {
    addChatMessage('user', { text: "I'd like to schedule a callback" });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: "I can schedule a callback for you. Please let me know your preferred date, time, and phone number, and we'll call you then!"
        });
    }, 1000);
}

function showFAQ() {
    const modal = createModal('Frequently Asked Questions', `
        <div class="faq-content">
            <div class="faq-item" style="margin-bottom: 1.5rem; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                <h4 style="margin-bottom: 0.5rem; color: #667eea;">How do I book a trip?</h4>
                <p style="margin: 0; color: #6b7280;">You can book trips through our search function on the homepage, or browse destinations and click "Book Now" on any destination page.</p>
            </div>
            
            <div class="faq-item" style="margin-bottom: 1.5rem; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                <h4 style="margin-bottom: 0.5rem; color: #667eea;">Can I cancel my booking?</h4>
                <p style="margin: 0; color: #6b7280;">Yes, cancellation policies vary by booking type. Check your booking confirmation email for specific terms and conditions.</p>
            </div>
            
            <div class="faq-item" style="margin-bottom: 1.5rem; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                <h4 style="margin-bottom: 0.5rem; color: #667eea;">How do I contact customer support?</h4>
                <p style="margin: 0; color: #6b7280;">You can reach us through this chat, email us at support@travelexplorer.com, or call +1 (555) 123-4567.</p>
            </div>
            
            <div class="faq-item" style="margin-bottom: 1.5rem; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                <h4 style="margin-bottom: 0.5rem; color: #667eea;">What payment methods do you accept?</h4>
                <p style="margin: 0; color: #6b7280;">We accept all major credit cards, PayPal, Apple Pay, Google Pay, and bank transfers.</p>
            </div>
            
            <div class="faq-item" style="margin-bottom: 1.5rem; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                <h4 style="margin-bottom: 0.5rem; color: #667eea;">Do you offer travel insurance?</h4>
                <p style="margin: 0; color: #6b7280;">Yes, we partner with leading insurance providers to offer comprehensive travel insurance options during the booking process.</p>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

function endChat() {
    addChatMessage('user', { text: "End chat" });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: "Thank you for using Travel Explorer support! If you need any further assistance, feel free to start a new chat. Have a wonderful day and happy travels! 🌟",
            quickOptions: [
                { text: "Rate This Chat", action: "rateChat()" },
                { text: "Start New Chat", action: "startNewChat()" }
            ]
        });
    }, 1000);
}

function rateChat() {
    const modal = createModal('Rate Your Chat Experience', `
        <div class="chat-rating">
            <p style="text-align: center; margin-bottom: 2rem;">How was your chat experience with us today?</p>
            
            <div class="rating-stars" style="text-align: center; margin-bottom: 2rem;">
                <input type="radio" name="chatRating" value="5" id="chatStar5" style="display: none;">
                <label for="chatStar5" class="chat-star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                <input type="radio" name="chatRating" value="4" id="chatStar4" style="display: none;">
                <label for="chatStar4" class="chat-star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                <input type="radio" name="chatRating" value="3" id="chatStar3" style="display: none;">
                <label for="chatStar3" class="chat-star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                <input type="radio" name="chatRating" value="2" id="chatStar2" style="display: none;">
                <label for="chatStar2" class="chat-star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                <input type="radio" name="chatRating" value="1" id="chatStar1" style="display: none;">
                <label for="chatStar1" class="chat-star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
            </div>
            
            <div>
                <label style="display: block; margin-bottom: 0.5rem;">Additional Comments (optional):</label>
                <textarea id="chatFeedback" rows="3" placeholder="Tell us how we can improve..." style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px; resize: vertical;"></textarea>
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <button class="btn btn-primary" onclick="submitChatRating()">Submit Rating</button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
    
    // Initialize star rating
    const stars = modal.querySelectorAll('.chat-star');
    stars.forEach((star, index) => {
        star.addEventListener('click', function() {
            const rating = 5 - index;
            modal.querySelectorAll('input[name="chatRating"]')[index].checked = true;
            updateChatStarDisplay(stars, rating);
        });
    });
}

function updateChatStarDisplay(stars, rating) {
    stars.forEach((star, index) => {
        const starRating = 5 - index;
        star.style.color = starRating <= rating ? '#f59e0b' : '#d1d5db';
    });
}

function submitChatRating() {
    const rating = document.querySelector('input[name="chatRating"]:checked')?.value;
    const feedback = document.getElementById('chatFeedback')?.value;
    
    if (!rating) {
        showNotification('Please select a rating', 'warning');
        return;
    }
    
    // Save rating (in real app, this would go to a server)
    const chatRating = {
        rating: parseInt(rating),
        feedback: feedback,
        timestamp: new Date().toISOString(),
        chatSession: chatMessages.length
    };
    
    const existingRatings = JSON.parse(localStorage.getItem('chatRatings') || '[]');
    existingRatings.push(chatRating);
    localStorage.setItem('chatRatings', JSON.stringify(existingRatings));
    
    showNotification('Thank you for your feedback!', 'success');
    closeModal();
}

function startNewChat() {
    // Clear chat messages
    chatMessages = [];
    const chatMessagesContainer = document.getElementById('chatMessages');
    if (chatMessagesContainer) {
        chatMessagesContainer.innerHTML = '';
    }
    
    // Reinitialize chat
    setTimeout(() => {
        initializeChat();
    }, 500);
}

// Additional utility functions for specific chat actions
function suggestDestinations(theme) {
    addChatMessage('user', { text: `Show me ${theme} destinations` });
    
    const suggestions = {
        beach: ["Bali, Indonesia", "Santorini, Greece", "Maldives", "Hawaii, USA"],
        city: ["Paris, France", "Tokyo, Japan", "New York, USA", "London, UK"],
        adventure: ["Machu Picchu, Peru", "Nepal", "Patagonia", "New Zealand"],
        culture: ["Kyoto, Japan", "Rome, Italy", "Istanbul, Turkey", "Cairo, Egypt"]
    };
    
    setTimeout(() => {
        const destinations = suggestions[theme] || suggestions.city;
        addChatMessage('bot', {
            text: `Here are some amazing ${theme} destinations I recommend: ${destinations.join(', ')}. Would you like more information about any of these?`,
            quickOptions: [
                { text: "Tell me more", action: "scrollToSection('destinations')" },
                { text: "Book now", action: "openBookingPortal()" }
            ]
        });
    }, 1000);
}

function provideBudgetTips() {
    addChatMessage('user', { text: "Give me budget travel tips" });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: "Here are some great budget travel tips:\n\n• Book flights 6-8 weeks in advance\n• Travel during off-peak seasons\n• Use our budget calculator to plan expenses\n• Consider staying in hostels or vacation rentals\n• Eat like a local - street food is often delicious and affordable\n• Use public transportation\n• Look for free walking tours and attractions",
            quickOptions: [
                { text: "Budget Calculator", action: "openBudgetCalculator()" },
                { text: "More Tips", action: "getMoreBudgetTips()" }
            ]
        });
    }, 1000);
}

function getMoreBudgetTips() {
    addChatMessage('user', { text: "Give me more budget tips" });
    
    setTimeout(() => {
        addChatMessage('bot', {
            text: "Here are additional money-saving strategies:\n\n• Pack light to avoid baggage fees\n• Use travel reward credit cards\n• Book accommodation with kitchen facilities\n• Take advantage of happy hour deals\n• Download offline maps to avoid roaming charges\n• Join loyalty programs for hotels and airlines\n• Consider travel insurance for peace of mind",
        });
    }, 1000);
}

// Initialize chat when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set up chat input enter key handler
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
});