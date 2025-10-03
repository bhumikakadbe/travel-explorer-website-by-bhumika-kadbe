// Services JavaScript - Budget Calculator, Weather, Transport, News, Reviews

// Travel News Data
const travelNewsData = [
    {
        id: 1,
        title: "New Travel Advisory: Japan Opens Borders to All Tourists",
        excerpt: "Japan has fully reopened its borders to international tourists after three years of restrictions.",
        category: "advisories",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        date: "2024-10-15",
        author: "Travel News Team"
    },
    {
        id: 2,
        title: "Sustainable Tourism: Top 10 Eco-Friendly Destinations",
        excerpt: "Discover destinations leading the way in sustainable and responsible tourism practices.",
        category: "trending",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        date: "2024-10-12",
        author: "Green Travel Guide"
    },
    {
        id: 3,
        title: "Flight Prices Drop 30% for Winter European Destinations",
        excerpt: "Airlines announce significant price reductions for travel to European cities during winter months.",
        category: "updates",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        date: "2024-10-10",
        author: "Aviation Weekly"
    },
    {
        id: 4,
        title: "Digital Nomad Visas: 15 Countries Now Offer Remote Work Programs",
        excerpt: "More countries are launching digital nomad visa programs to attract remote workers.",
        category: "trending",
        image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        date: "2024-10-08",
        author: "Nomad News"
    },
    {
        id: 5,
        title: "Weather Alert: Monsoon Season Affects Southeast Asia Travel",
        excerpt: "Heavy rains and flooding reported in several Southeast Asian destinations. Travel with caution.",
        category: "advisories",
        image: "https://images.unsplash.com/photo-1527482937786-6608f6e14c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        date: "2024-10-05",
        author: "Weather Travel Updates"
    },
    {
        id: 6,
        title: "New UNESCO World Heritage Sites Added to Must-Visit List",
        excerpt: "Five new sites join the prestigious UNESCO World Heritage list, including unique cultural landmarks.",
        category: "updates",
        image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        date: "2024-10-03",
        author: "Cultural Heritage Today"
    }
];

// Reviews Data
const reviewsData = [
    {
        id: 1,
        destination: "Paris, France",
        rating: 5,
        title: "Magical City of Romance",
        content: "Paris exceeded all my expectations! The Eiffel Tower at sunset was breathtaking, and the Louvre Museum is absolutely incredible. The food scene is amazing - every croissant and café au lait was perfection. Highly recommend staying in the Marais district for the authentic Parisian experience.",
        author: {
            name: "Sarah Johnson",
            avatar: "SJ",
            location: "New York, USA"
        },
        images: [
            "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=300",
            "https://images.unsplash.com/photo-1549144511-f099e773c147?w=300",
            "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?w=300"
        ],
        helpful: 24,
        date: "2024-09-28"
    },
    {
        id: 2,
        destination: "Tokyo, Japan",
        rating: 5,
        title: "Culture Meets Innovation",
        content: "Tokyo is incredible! The blend of traditional temples and ultra-modern technology is fascinating. The food is out of this world - from street ramen to high-end sushi. The people are so kind and helpful. Don't miss the cherry blossoms in Ueno Park if you visit in spring!",
        author: {
            name: "Mark Chen",
            avatar: "MC",
            location: "Toronto, Canada"
        },
        images: [
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300",
            "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=300"
        ],
        helpful: 18,
        date: "2024-09-25"
    },
    {
        id: 3,
        destination: "Bali, Indonesia",
        rating: 4,
        title: "Tropical Paradise with Amazing Culture",
        content: "Bali is absolutely stunning! The rice terraces in Tegallalang are like something from a postcard. The Balinese people are incredibly welcoming and their culture is rich and beautiful. Great for yoga retreats and spiritual experiences. The beaches are perfect for surfing!",
        author: {
            name: "Emma Wilson",
            avatar: "EW",
            location: "Melbourne, Australia"
        },
        images: [
            "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=300"
        ],
        helpful: 31,
        date: "2024-09-20"
    },
    {
        id: 4,
        destination: "Santorini, Greece",
        rating: 5,
        title: "Most Beautiful Sunsets Ever",
        content: "Santorini is pure magic! The sunsets in Oia are absolutely incredible - worth every penny. The white and blue architecture is stunning against the azure sea. The wine tours are fantastic, and the local seafood is fresh and delicious. Perfect for a romantic getaway!",
        author: {
            name: "David Rodriguez",
            avatar: "DR",
            location: "Barcelona, Spain"
        },
        images: [
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=300",
            "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=300"
        ],
        helpful: 27,
        date: "2024-09-15"
    },
    {
        id: 5,
        destination: "Machu Picchu, Peru",
        rating: 5,
        title: "Breathtaking Ancient Wonder",
        content: "The Inca Trail to Machu Picchu was challenging but absolutely worth it! The ancient citadel is breathtaking and the history is fascinating. The altitude was tough at first, but coca tea helps. The views are incredible and you really feel connected to history. Book well in advance!",
        author: {
            name: "Lisa Anderson",
            avatar: "LA",
            location: "Seattle, USA"
        },
        images: [
            "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=300",
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=300"
        ],
        helpful: 22,
        date: "2024-09-10"
    },
    {
        id: 6,
        destination: "Dubai, UAE",
        rating: 4,
        title: "Luxury and Desert Adventures",
        content: "Dubai is a city of contrasts! The luxury shopping and dining is incredible, and the Burj Khalifa views are amazing. The desert safari was a highlight - dune bashing and camel riding were so much fun. The beach resorts are world-class. Can be expensive but worth it for a special trip.",
        author: {
            name: "Ahmed Hassan",
            avatar: "AH",
            location: "Cairo, Egypt"
        },
        images: [
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300"
        ],
        helpful: 15,
        date: "2024-09-05"
    }
];

// Load travel news - Optimized
function loadTravelNews() {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid) return;
    
    // Use requestIdleCallback for non-blocking rendering
    requestIdleCallback(() => {
        displayNews(travelNewsData);
    });
}

// Display news articles - Optimized with DocumentFragment
function displayNews(newsItems) {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid) return;
    
    const fragment = document.createDocumentFragment();
    
    newsItems.forEach(news => {
        const article = createNewsCard(news);
        fragment.appendChild(article);
    });
    
    newsGrid.innerHTML = '';
    newsGrid.appendChild(fragment);
    
    // Initialize lazy loading for news images
    initializeNewsLazyLoading();
}

// Create individual news card - Optimized
function createNewsCard(news) {
    const article = document.createElement('article');
    article.className = 'news-card';
    article.setAttribute('data-news-id', news.id);
    
    article.innerHTML = `
        <div class="news-image" data-bg="${news.image}">
            <div class="news-category">${capitalizeFirst(news.category)}</div>
        </div>
        <div class="news-content">
            <h3 class="news-title">${news.title}</h3>
            <p class="news-excerpt">${news.excerpt}</p>
            <div class="news-meta">
                <span>${news.author}</span>
                <span>${formatDate(news.date)}</span>
            </div>
        </div>
    `;
    
    // Add click handler
    article.addEventListener('click', () => showNewsDetail(news.id), { passive: true });
    
    return article;
}

// Initialize lazy loading for news images
function initializeNewsLazyLoading() {
    const bgImages = document.querySelectorAll('.news-image[data-bg]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const bgUrl = element.dataset.bg;
                if (bgUrl) {
                    element.style.backgroundImage = `url('${bgUrl}')`;
                    element.removeAttribute('data-bg');
                    imageObserver.unobserve(element);
                }
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.01
    });
    
    bgImages.forEach(img => imageObserver.observe(img));
}

// Filter news by category
function filterNews(category) {
    const filteredNews = category === 'all' ? travelNewsData : 
                        travelNewsData.filter(news => news.category === category);
    displayNews(filteredNews);
}

// Show news detail
function showNewsDetail(newsId) {
    const news = travelNewsData.find(n => n.id === newsId);
    if (!news) return;
    
    const modal = createModal(news.title, `
        <div class="news-detail">
            <div style="margin: -2rem -2rem 2rem -2rem;">
                <div style="height: 250px; background: url('${news.image}') center/cover; border-radius: 15px 15px 0 0;"></div>
            </div>
            
            <div class="news-meta" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #e5e7eb;">
                <div>
                    <span style="background: var(--gradient-primary); color: white; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.8rem;">${capitalizeFirst(news.category)}</span>
                    <span style="margin-left: 1rem; color: #6b7280;">${news.author}</span>
                </div>
                <span style="color: #6b7280;">${formatDate(news.date)}</span>
            </div>
            
            <div style="line-height: 1.8; color: #374151; font-size: 1.1rem;">
                <p style="margin-bottom: 1.5rem;">${news.excerpt}</p>
                <p style="margin-bottom: 1.5rem;">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <p style="margin-bottom: 1.5rem;">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            </div>
            
            <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid #e5e7eb; text-align: center;">
                <button class="btn btn-primary" onclick="shareNews(${news.id})">
                    <i class="fas fa-share"></i>
                    Share Article
                </button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// Load reviews
function loadReviews(sortBy = 'recent') {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;
    
    // Get reviews from localStorage and combine with default data
    const storedReviews = JSON.parse(localStorage.getItem('travelReviews') || '[]');
    const allReviews = [...storedReviews, ...reviewsData];
    
    // Sort reviews
    let sortedReviews = [...allReviews];
    switch (sortBy) {
        case 'rating':
            sortedReviews.sort((a, b) => b.rating - a.rating);
            break;
        case 'helpful':
            sortedReviews.sort((a, b) => (b.helpful || 0) - (a.helpful || 0));
            break;
        case 'recent':
        default:
            sortedReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
    }
    
    displayReviews(sortedReviews);
}

// Display reviews
function displayReviews(reviews) {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;
    
    reviewsGrid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="reviewer-avatar">${review.author?.avatar || review.author?.name?.substring(0, 2) || 'AN'}</div>
                <div class="reviewer-info">
                    <h4>${review.author?.name || review.author?.firstName + ' ' + review.author?.lastName || 'Anonymous'}</h4>
                    <div class="review-location">${review.author?.location || 'Unknown Location'}</div>
                </div>
            </div>
            
            <div class="review-rating">
                ${generateStarRating(review.rating)}
            </div>
            
            <h3 style="margin-bottom: 0.5rem; color: var(--text-dark);">${review.title}</h3>
            <div style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 1rem;">${review.destination}</div>
            
            <div class="review-content">${review.content}</div>
            
            ${review.images && review.images.length > 0 ? `
                <div class="review-images">
                    ${review.images.map(img => `
                        <div class="review-image" style="background-image: url('${img}')" onclick="showImageModal('${img}')"></div>
                    `).join('')}
                </div>
            ` : ''}
            
            <div class="review-meta">
                <span>${formatDate(review.date)}</span>
                <div class="review-helpful">
                    <button onclick="markHelpful(${review.id})">
                        <i class="fas fa-thumbs-up"></i>
                        Helpful (${review.helpful || 0})
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Generate star rating HTML
function generateStarRating(rating) {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        stars.push(`<i class="fas fa-star" style="color: ${i <= rating ? '#f59e0b' : '#d1d5db'}"></i>`);
    }
    return stars.join('');
}

// Mark review as helpful
function markHelpful(reviewId) {
    // This would typically involve an API call
    showNotification('Thank you for your feedback!', 'success');
}

// Show image in modal
function showImageModal(imageUrl) {
    const modal = createModal('', `
        <div style="text-align: center;">
            <img src="${imageUrl}" style="max-width: 100%; max-height: 70vh; border-radius: 8px;" alt="Review Image">
        </div>
    `);
    
    document.body.appendChild(modal);
}

// Share news article
function shareNews(newsId) {
    const news = travelNewsData.find(n => n.id === newsId);
    if (!news) return;
    
    if (navigator.share) {
        navigator.share({
            title: news.title,
            text: news.excerpt,
            url: window.location.href
        });
    } else {
        const shareText = `${news.title}\n\n${news.excerpt}`;
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Article copied to clipboard!', 'success');
        });
    }
}

// Utility functions
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Weather simulation data
const weatherConditions = [
    { icon: '☀️', condition: 'Sunny', temp: 28 },
    { icon: '🌤️', condition: 'Partly Cloudy', temp: 24 },
    { icon: '⛅', condition: 'Cloudy', temp: 21 },
    { icon: '🌧️', condition: 'Rainy', temp: 19 },
    { icon: '⛈️', condition: 'Thunderstorm', temp: 22 },
    { icon: '❄️', condition: 'Snow', temp: -2 },
    { icon: '🌫️', condition: 'Foggy', temp: 16 }
];

// Simulate weather data based on destination
function getWeatherData(destination) {
    // Simple simulation based on destination name hash
    const hash = destination.toLowerCase().split('').reduce((a, b) => {
        a = ((a << 5) - a) + b.charCodeAt(0);
        return a & a;
    }, 0);
    
    const weatherIndex = Math.abs(hash) % weatherConditions.length;
    const weather = weatherConditions[weatherIndex];
    
    return {
        current: weather,
        humidity: Math.floor(Math.random() * 30) + 50,
        windSpeed: Math.floor(Math.random() * 20) + 5,
        visibility: Math.floor(Math.random() * 5) + 8,
        forecast: Array.from({ length: 7 }, (_, i) => ({
            day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
            icon: weatherConditions[(weatherIndex + i) % weatherConditions.length].icon,
            temp: weather.temp + Math.floor(Math.random() * 10) - 5
        }))
    };
}

// Enhanced weather checking with real-time simulation - Optimized
function checkWeather() {
    const destination = document.getElementById('weatherDestination')?.value?.trim();
    if (!destination) {
        showNotification('Please enter a destination', 'warning');
        return;
    }
    
    // Show loading state
    const weatherBtn = document.querySelector('#weatherSection .btn-primary');
    if (weatherBtn) {
        weatherBtn.classList.add('loading');
        weatherBtn.disabled = true;
    }
    
    showNotification('Checking weather conditions...', 'info');
    
    // Use requestIdleCallback for non-blocking processing
    requestIdleCallback(() => {
        try {
            const weatherData = getWeatherData(destination);
            const resultsDiv = document.getElementById('weatherResults');
            
            // Update current weather safely
            const currentTemp = document.getElementById('currentTemp');
            const currentCondition = document.getElementById('currentCondition');
            const humidity = document.getElementById('humidity');
            const windSpeed = document.getElementById('windSpeed');
            const visibility = document.getElementById('visibility');
            
            if (currentTemp) currentTemp.textContent = `${weatherData.current.temp}°C`;
            if (currentCondition) currentCondition.textContent = weatherData.current.condition;
            if (humidity) humidity.textContent = `${weatherData.humidity}%`;
            if (windSpeed) windSpeed.textContent = `${weatherData.windSpeed} km/h`;
            if (visibility) visibility.textContent = `${weatherData.visibility} km`;
            
            // Update forecast
            const forecastGrid = resultsDiv?.querySelector('.forecast-grid');
            if (forecastGrid) {
                forecastGrid.innerHTML = weatherData.forecast.map(day => `
                    <div style="text-align: center; padding: 1rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                        <div style="font-weight: 600; margin-bottom: 0.5rem;">${day.day}</div>
                        <div style="font-size: 1.5rem; margin: 0.5rem 0;">${day.icon}</div>
                        <div style="font-weight: 600; color: #667eea;">${day.temp}°</div>
                    </div>
                `).join('');
            }
            
            if (resultsDiv) resultsDiv.style.display = 'block';
            
            // Restore button state
            if (weatherBtn) {
                weatherBtn.classList.remove('loading');
                weatherBtn.disabled = false;
            }
            
            showNotification(`Weather updated for ${destination}!`, 'success');
            
        } catch (error) {
            console.error('Weather check error:', error);
            if (weatherBtn) {
                weatherBtn.classList.remove('loading');
                weatherBtn.disabled = false;
            }
            showNotification('Failed to check weather. Please try again.', 'error');
        }
    });
}

// Enhanced transport finding with more realistic data
function findTransport() {
    const from = document.getElementById('transportFrom').value;
    const to = document.getElementById('transportTo').value;
    
    if (!from || !to) {
        showNotification('Please enter both departure and destination', 'warning');
        return;
    }
    
    showNotification('Finding transport options...', 'info');
    
    setTimeout(() => {
        const resultsDiv = document.getElementById('transportResults');
        
        // Generate realistic transport options based on distance simulation
        const distance = Math.floor(Math.random() * 2000) + 100; // 100-2100 km
        const transportOptions = generateTransportOptions(from, to, distance);
        
        const transportContainer = resultsDiv.querySelector('.transport-options');
        transportContainer.innerHTML = transportOptions.map(option => `
            <div class="transport-option" style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div style="font-size: 2rem;">${option.icon}</div>
                        <div>
                            <h4>${option.type}</h4>
                            <p style="color: #6b7280; margin: 0;">${option.duration} • ${option.details}</p>
                        </div>
                    </div>
                    <div style="text-align: right;">
                        <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">${option.price}</div>
                        <button class="btn btn-primary" style="margin-top: 0.5rem; padding: 0.5rem 1rem; font-size: 0.9rem;" onclick="bookTransport('${option.type}', '${option.price}')">Book</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        resultsDiv.style.display = 'block';
        showNotification('Transport options found!', 'success');
    }, 1000);
}

// Generate realistic transport options
function generateTransportOptions(from, to, distance) {
    const options = [];
    
    // Flight (always available for long distances)
    if (distance > 300) {
        const flightTime = Math.max(1, Math.floor(distance / 800)) + 'h ' + Math.floor(Math.random() * 60) + 'm';
        const flightPrice = '$' + (Math.floor(distance * 0.15) + Math.floor(Math.random() * 200) + 100);
        options.push({
            icon: '✈️',
            type: 'Flight',
            duration: flightTime,
            details: Math.random() > 0.5 ? 'Direct' : '1 stop',
            price: flightPrice
        });
    }
    
    // Train (available for medium distances)
    if (distance < 1500) {
        const trainTime = Math.floor(distance / 150) + 'h ' + Math.floor(Math.random() * 60) + 'm';
        const trainPrice = '$' + (Math.floor(distance * 0.08) + Math.floor(Math.random() * 50) + 30);
        options.push({
            icon: '🚄',
            type: 'High-Speed Train',
            duration: trainTime,
            details: Math.floor(Math.random() * 3) + ' stops',
            price: trainPrice
        });
    }
    
    // Bus (always available)
    const busTime = Math.floor(distance / 80) + 'h ' + Math.floor(Math.random() * 60) + 'm';
    const busPrice = '$' + (Math.floor(distance * 0.03) + Math.floor(Math.random() * 30) + 15);
    options.push({
        icon: '🚌',
        type: 'Bus',
        duration: busTime,
        details: Math.floor(Math.random() * 5) + ' stops',
        price: busPrice
    });
    
    // Car rental (always available)
    const carTime = Math.floor(distance / 90) + 'h ' + Math.floor(Math.random() * 60) + 'm';
    const carPrice = '$' + (Math.floor(Math.random() * 80) + 25) + '/day';
    options.push({
        icon: '🚗',
        type: 'Car Rental',
        duration: carTime,
        details: 'Self-drive',
        price: carPrice
    });
    
    return options;
}

// Book transport
function bookTransport(type, price) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser.email) {
        showNotification('Please log in to book transport', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }
    
    showNotification(`Booking ${type} for ${price}...`, 'info');
    
    setTimeout(() => {
        showNotification('Transport booking confirmed!', 'success');
    }, 1500);
}