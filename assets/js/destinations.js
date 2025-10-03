// Utility functions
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

// Destinations data and functionality
const destinationsData = [
    {
        id: 1,
        name: "Paris",
        country: "France",
        region: "europe",
        theme: ["culture", "city"],
        rating: 4.8,
        price: 299,
        image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "The City of Light offers romance, art, and culinary excellence in every corner.",
        features: ["Museums", "Fine Dining", "Historic Sites", "Shopping"],
        badge: "Popular",
        bestPlaces: [
            "🗼 Eiffel Tower - Iconic iron lattice tower",
            "🏛️ Louvre Museum - World's largest art museum",
            "⛪ Notre-Dame Cathedral - Gothic architectural masterpiece",
            "🌈 Arc de Triomphe - Triumphal arch monument",
            "🎨 Montmartre - Historic hilltop district"
        ],
        bestFood: [
            "🥐 Croissants - Classic French pastry",
            "🧀 French Cheese Platter - Camembert, Brie, Roquefort",
            "🍷 French Wine - Bordeaux, Burgundy, Champagne",
            "🐌 Escargot - Traditional snails in garlic butter",
            "🥖 French Baguette - Crispy traditional bread"
        ],
        famousThings: [
            "🎭 Fashion Week - World's premier fashion event",
            "🎪 Moulin Rouge - Famous cabaret show",
            "🌹 Romance - City of Love reputation",
            "🎨 Art Scene - Impressionist painting birthplace",
            "☕ Café Culture - Sidewalk café tradition"
        ]
    },
    {
        id: 2,
        name: "Tokyo",
        country: "Japan",
        region: "asia",
        theme: ["culture", "city"],
        rating: 4.7,
        price: 189,
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Where ultra-modern skyscrapers meet ancient temples in perfect harmony.",
        features: ["Technology", "Temples", "Street Food", "Shopping"],
        badge: "Trending",
        bestPlaces: [
            "🏯 Senso-ji Temple - Ancient Buddhist temple",
            "🗼 Tokyo Tower - Communications tower landmark",
            "🌸 Ueno Park - Cherry blossom viewing spot",
            "🐟 Tsukiji Fish Market - Famous seafood market",
            "🛍️ Shibuya Crossing - World's busiest intersection"
        ],
        bestFood: [
            "🍣 Sushi - Fresh fish and rice delicacy",
            "🍜 Ramen - Rich noodle soup bowls",
            "🍱 Bento Box - Traditional lunch box",
            "🍡 Mochi - Sweet rice cake dessert",
            "🥢 Yakitori - Grilled chicken skewers"
        ],
        famousThings: [
            "🌸 Cherry Blossom Season - Spring hanami tradition",
            "🤖 Technology - Robots and innovation hub",
            "🎌 Traditional Culture - Tea ceremony, martial arts",
            "🎮 Gaming Culture - Arcade and video games",
            "🚄 Bullet Trains - High-speed rail system"
        ]
    },
    {
        id: 3,
        name: "Bali",
        country: "Indonesia",
        region: "asia",
        theme: ["beach", "nature"],
        rating: 4.6,
        price: 129,
        image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Tropical paradise with pristine beaches, lush rice terraces, and spiritual culture.",
        features: ["Beaches", "Temples", "Wellness", "Nature"],
        badge: "Budget Friendly",
        bestPlaces: [
            "🏖️ Kuta Beach - Surfing and sunset spot",
            "🌾 Tegallalang Rice Terraces - Stunning landscapes",
            "🏛️ Tanah Lot Temple - Iconic sea temple",
            "🌋 Mount Batur - Active volcano for sunrise hikes",
            "🐒 Sacred Monkey Forest - Wildlife sanctuary"
        ],
        bestFood: [
            "🍛 Nasi Goreng - Indonesian fried rice",
            "🥩 Rendang - Spicy beef curry",
            "🌶️ Sambal - Chili pepper sauce",
            "🥥 Coconut Water - Fresh tropical drink",
            "🍳 Gado-Gado - Mixed vegetable salad"
        ],
        famousThings: [
            "🧘 Yoga Retreats - Wellness and spirituality",
            "🏄 Surfing - World-class waves",
            "💆 Spa Treatments - Traditional Balinese massage",
            "🎭 Traditional Dance - Kecak and Barong performances",
            "🏺 Handicrafts - Wood carving and silver jewelry"
        ]
    },
    {
        id: 4,
        name: "New York",
        country: "USA",
        region: "americas",
        theme: ["city", "culture"],
        rating: 4.5,
        price: 399,
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "The city that never sleeps offers endless entertainment, culture, and energy.",
        features: ["Broadway", "Museums", "Dining", "Shopping"],
        badge: "Luxury",
        bestPlaces: [
            "🗽 Statue of Liberty - Symbol of freedom",
            "🏢 Empire State Building - Art Deco skyscraper",
            "🌳 Central Park - Urban green oasis",
            "🎭 Broadway Theater District - World-class shows",
            "🖼️ Metropolitan Museum - Vast art collection"
        ],
        bestFood: [
            "🍕 New York Pizza - Thin crust slices",
            "🥯 Bagels - Fresh with cream cheese",
            "🌭 Hot Dogs - Street vendor classics",
            "🥪 Deli Sandwiches - Pastrami and corned beef",
            "🍰 Cheesecake - Rich New York style"
        ],
        famousThings: [
            "🎬 Times Square - Bright lights and billboards",
            "💼 Wall Street - Financial district",
            "🛍️ Shopping - Fifth Avenue and SoHo",
            "🎪 Entertainment - Broadway and comedy clubs",
            "🌉 Brooklyn Bridge - Historic suspension bridge"
        ]
    },
    {
        id: 5,
        name: "Santorini",
        country: "Greece",
        region: "europe",
        theme: ["beach", "culture"],
        rating: 4.9,
        price: 349,
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Stunning volcanic island with white-washed buildings and breathtaking sunsets.",
        features: ["Sunsets", "Architecture", "Wine", "Beaches"],
        badge: "Romantic",
        bestPlaces: [
            "🌅 Oia Village - Famous sunset viewpoint",
            "🏛️ Akrotiri Archaeological Site - Ancient ruins",
            "🏖️ Red Beach - Unique red volcanic sand",
            "🍷 Santo Wines - Vineyard with sea views",
            "⛪ Blue Dome Churches - Iconic Cycladic architecture"
        ],
        bestFood: [
            "🐙 Grilled Octopus - Fresh seafood delicacy",
            "🧀 Feta Cheese - Traditional Greek cheese",
            "🫒 Greek Olives - Local olive varieties",
            "🍷 Assyrtiko Wine - Volcanic soil wine",
            "🥙 Gyros - Traditional Greek wrap"
        ],
        famousThings: [
            "💒 Weddings - Popular destination wedding spot",
            "📸 Photography - Instagrammable white buildings",
            "🌋 Volcanic History - Caldera formation",
            "🛥️ Yacht Tours - Island hopping cruises",
            "🎨 Art Galleries - Local artist studios"
        ]
    },
    {
        id: 6,
        name: "Dubai",
        country: "UAE",
        region: "asia",
        theme: ["city", "luxury"],
        rating: 4.4,
        price: 459,
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Futuristic city of luxury shopping, ultramodern architecture, and desert adventures.",
        features: ["Luxury", "Shopping", "Desert", "Architecture"],
        badge: "Luxury",
        bestPlaces: [
            "🏗️ Burj Khalifa - World's tallest building",
            "🏖️ Jumeirah Beach - Luxury beach resort area",
            "🛍️ Dubai Mall - World's largest shopping mall",
            "🏝️ Palm Jumeirah - Artificial palm-shaped island",
            "🕌 Dubai Creek - Historic waterway and souks"
        ],
        bestFood: [
            "🥙 Shawarma - Middle Eastern wrap",
            "🍯 Kunafa - Sweet cheese pastry",
            "🐪 Camel Meat - Traditional Emirati dish",
            "🌶️ Makbous - Spiced rice with meat",
            "☕ Arabic Coffee - Traditional qahwa"
        ],
        famousThings: [
            "🛍️ Shopping Festivals - World-class retail therapy",
            "🏎️ Luxury Cars - Supercars and exotic vehicles",
            "🐪 Desert Safari - Dune bashing adventures",
            "🎿 Indoor Skiing - Ski Dubai at Mall of Emirates",
            "💎 Gold Souks - Traditional gold markets"
        ]
    },
    {
        id: 7,
        name: "Machu Picchu",
        country: "Peru",
        region: "americas",
        theme: ["adventure", "culture"],
        rating: 4.8,
        price: 219,
        image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Ancient Incan citadel perched high in the Andes Mountains.",
        features: ["Hiking", "History", "Mountains", "Adventure"],
        badge: "Adventure",
        bestPlaces: [
            "🏛️ Machu Picchu Citadel - Ancient Incan ruins",
            "⛰️ Huayna Picchu - Mountain hike with views",
            "🚂 Inca Trail - Multi-day hiking trail",
            "🏘️ Aguas Calientes - Base town for visitors",
            "🌄 Sun Gate - Sunrise viewing point"
        ],
        bestFood: [
            "🥔 Ceviche - Fresh fish in citrus marinade",
            "🌽 Quinoa - Superfood grain dishes",
            "🥩 Alpaca Meat - Traditional Andean protein",
            "🌶️ Rocoto Peppers - Spicy local chilies",
            "🍃 Coca Tea - Traditional altitude remedy"
        ],
        famousThings: [
            "🥾 Inca Trail Trek - Famous hiking route",
            "🏛️ UNESCO World Heritage - Protected ancient site",
            "📷 Photography - Iconic mountain citadel views",
            "🎒 Backpacking - Adventure travel destination",
            "🌿 Altitude - High Andes mountain experience"
        ]
    },
    {
        id: 8,
        name: "Serengeti",
        country: "Tanzania",
        region: "africa",
        theme: ["nature", "adventure"],
        rating: 4.9,
        price: 389,
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Vast plains teeming with wildlife and the Great Migration spectacle.",
        features: ["Safari", "Wildlife", "Photography", "Nature"],
        badge: "Wildlife",
        bestPlaces: [
            "🦁 Serengeti National Park - Wildlife safari paradise",
            "🌋 Ngorongoro Crater - Natural wildlife amphitheater",
            "🦓 Great Migration - Wildebeest and zebra migration",
            "🏕️ Luxury Safari Camps - Glamping experiences",
            "🗻 Olduvai Gorge - Cradle of mankind site"
        ],
        bestFood: [
            "🥩 Nyama Choma - Grilled meat specialty",
            "🌽 Ugali - Traditional cornmeal staple",
            "🐟 Tilapia - Fresh lake fish",
            "🥥 Coconut Rice - Coastal-inspired dish",
            "🍌 Tropical Fruits - Mangoes, papayas, bananas"
        ],
        famousThings: [
            "📸 Wildlife Photography - Big Five safari animals",
            "🦁 Lion King - Inspiration for the movie",
            "🎯 Conservation - Wildlife protection efforts",
            "🏕️ Camping - Under African stars",
            "🌍 UNESCO Site - World Heritage protection"
        ]
    },
    {
        id: 9,
        name: "Sydney",
        country: "Australia",
        region: "oceania",
        theme: ["city", "beach"],
        rating: 4.6,
        price: 279,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Harbor city with iconic landmarks, beautiful beaches, and laid-back lifestyle.",
        features: ["Harbor", "Beaches", "Opera", "Dining"],
        badge: "Iconic",
        bestPlaces: [
            "🎭 Sydney Opera House - Architectural masterpiece",
            "🌉 Sydney Harbour Bridge - Iconic steel arch bridge",
            "🏖️ Bondi Beach - Famous surfing beach",
            "🌳 Royal Botanic Gardens - Harbourside gardens",
            "🏛️ The Rocks - Historic cobblestone area"
        ],
        bestFood: [
            "🦘 Kangaroo Meat - Unique Australian protein",
            "🦐 Prawns - Fresh Australian seafood",
            "🍖 BBQ - Traditional Aussie barbecue",
            "🥧 Meat Pies - Classic Australian pastry",
            "☕ Coffee Culture - Excellent café scene"
        ],
        famousThings: [
            "🏄 Surfing - World-class beaches and waves",
            "🎆 New Year's Eve - Harbor fireworks spectacular",
            "🐨 Wildlife - Koalas and kangaroos nearby",
            "🍷 Wine Regions - Hunter Valley day trips",
            "☀️ Climate - Year-round outdoor lifestyle"
        ]
    },
    {
        id: 10,
        name: "Iceland",
        country: "Iceland",
        region: "europe",
        theme: ["nature", "adventure"],
        rating: 4.7,
        price: 329,
        image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Land of fire and ice with geysers, glaciers, and Northern Lights.",
        features: ["Northern Lights", "Geysers", "Glaciers", "Hot Springs"],
        badge: "Natural Wonder",
        bestPlaces: [
            "💎 Blue Lagoon - Geothermal spa",
            "💧 Gullfoss Waterfall - Golden Falls",
            "🌋 Geysir - Original geyser hot spring",
            "🏔️ Vatnajökull Glacier - Largest glacier in Europe",
            "✨ Northern Lights - Aurora borealis viewing"
        ],
        bestFood: [
            "🐟 Fresh Fish - Cod, salmon, arctic char",
            "🐑 Lamb - Grass-fed Icelandic lamb",
            "🦐 Langoustine - Icelandic lobster",
            "🧀 Skyr - Traditional yogurt-like dairy",
            "🍞 Rye Bread - Geothermally baked"
        ],
        famousThings: [
            "✨ Aurora Hunting - Northern Lights tours",
            "🏔️ Glacier Hiking - Ice climbing adventures",
            "♨️ Hot Springs - Natural geothermal pools",
            "📚 Literature - Rich storytelling tradition",
            "🎬 Film Location - Game of Thrones and more"
        ]
    }
];

// Load and display destinations
// Optimized destinations loading with lazy loading
function loadDestinations() {
    const destinationsGrid = document.getElementById('destinationsGrid');
    if (!destinationsGrid) return;
    
    // Use requestIdleCallback for non-blocking rendering
    requestIdleCallback(() => {
        displayDestinations(destinationsData);
    });
}

// Display destinations in the grid - Optimized with virtual scrolling concept
function displayDestinations(destinations) {
    const destinationsGrid = document.getElementById('destinationsGrid');
    if (!destinationsGrid) return;
    
    // Use DocumentFragment for better performance
    const fragment = document.createDocumentFragment();
    
    destinations.forEach(destination => {
        const card = createDestinationCard(destination);
        fragment.appendChild(card);
    });
    
    // Clear and append all at once
    destinationsGrid.innerHTML = '';
    destinationsGrid.appendChild(fragment);
    
    // Initialize lazy loading for images
    initializeLazyLoading();
}

// Create individual destination card - Optimized
function createDestinationCard(destination) {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.setAttribute('data-destination-id', destination.id);
    
    card.innerHTML = `
        <div class="destination-image" data-bg="${destination.image}">
            <div class="destination-badge">${destination.badge}</div>
        </div>
        <div class="destination-content">
            <div class="destination-title">${destination.name}</div>
            <div class="destination-location">
                <i class="fas fa-map-marker-alt"></i>
                ${destination.country}
            </div>
            <div class="destination-description">
                ${destination.description}
            </div>
            <div class="destination-features">
                ${destination.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            <div class="destination-price">
                <div class="price-info">From $${destination.price}/night</div>
                <div class="destination-rating">
                    <i class="fas fa-star"></i>
                    ${destination.rating}
                </div>
            </div>
        </div>
    `;
    
    // Add click handler using event delegation (handled in main.js)
    card.addEventListener('click', () => showDestinationDetails(destination.id), { passive: true });
    
    return card;
}

// Initialize lazy loading for destination images
function initializeLazyLoading() {
    const bgImages = document.querySelectorAll('[data-bg]');
    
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

// Filter destinations based on selected filters
function filterDestinations() {
    const regionFilter = document.getElementById('regionFilter')?.value;
    const themeFilter = document.getElementById('themeFilter')?.value;
    const popularityFilter = document.getElementById('popularityFilter')?.value;
    
    let filteredDestinations = [...destinationsData];
    
    // Apply region filter
    if (regionFilter) {
        filteredDestinations = filteredDestinations.filter(dest => dest.region === regionFilter);
    }
    
    // Apply theme filter
    if (themeFilter) {
        filteredDestinations = filteredDestinations.filter(dest => 
            dest.theme.includes(themeFilter)
        );
    }
    
    // Apply sorting based on popularity filter
    switch (popularityFilter) {
        case 'rating':
            filteredDestinations.sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            filteredDestinations.sort((a, b) => a.price - b.price);
            break;
        case 'luxury':
            filteredDestinations.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
        default:
            // Keep original order (already sorted by popularity)
            break;
    }
    
    displayDestinations(filteredDestinations);
}

// Show detailed destination information
function showDestinationDetails(destinationId) {
    const destination = destinationsData.find(dest => dest.id === destinationId);
    if (!destination) return;
    
    const modal = createModal(`${destination.name}, ${destination.country}`, `
        <div class="destination-details">
            <div class="destination-hero" style="margin: -2rem -2rem 2rem -2rem;">
                <div style="height: 300px; background: url('${destination.image}') center/cover; position: relative;">
                    <div style="position: absolute; inset: 0; background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.7)); display: flex; align-items: end;">
                        <div style="padding: 2rem; color: white;">
                            <h2 style="margin: 0 0 0.5rem 0; font-size: 2.5rem;">${destination.name}</h2>
                            <p style="margin: 0; font-size: 1.2rem; opacity: 0.9;">${destination.country}</p>
                            <div style="display: flex; align-items: center; gap: 1rem; margin-top: 1rem;">
                                <div style="display: flex; align-items: center; gap: 0.25rem;">
                                    <i class="fas fa-star" style="color: #f59e0b;"></i>
                                    <span>${destination.rating}</span>
                                </div>
                                <div style="font-size: 1.5rem; font-weight: 600;">From $${destination.price}/night</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <p style="font-size: 1.1rem; line-height: 1.6; color: #6b7280;">${destination.description}</p>
            </div>
            
            <div class="destination-highlights" style="display: grid; gap: 2rem; margin: 2rem 0;">
                <div class="highlight-section">
                    <h3 style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; color: #667eea;">
                        <span style="font-size: 1.5rem;">🌟</span>
                        Best Places to Visit
                    </h3>
                    <ul style="list-style: none; padding: 0; display: grid; gap: 0.75rem;">
                        ${destination.bestPlaces.map(place => `
                            <li style="padding: 0.75rem; background: #f8fafc; border-radius: 8px; border-left: 4px solid #667eea;">
                                ${place}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="highlight-section">
                    <h3 style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; color: #667eea;">
                        <span style="font-size: 1.5rem;">🍽️</span>
                        Best Food to Try
                    </h3>
                    <ul style="list-style: none; padding: 0; display: grid; gap: 0.75rem;">
                        ${destination.bestFood.map(food => `
                            <li style="padding: 0.75rem; background: #f8fafc; border-radius: 8px; border-left: 4px solid #10b981;">
                                ${food}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="highlight-section">
                    <h3 style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; color: #667eea;">
                        <span style="font-size: 1.5rem;">🎯</span>
                        Most Famous Things
                    </h3>
                    <ul style="list-style: none; padding: 0; display: grid; gap: 0.75rem;">
                        ${destination.famousThings.map(thing => `
                            <li style="padding: 0.75rem; background: #f8fafc; border-radius: 8px; border-left: 4px solid #f59e0b;">
                                ${thing}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
            
            <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 3rem; flex-wrap: wrap;">
                <button class="btn btn-primary" onclick="bookDestination(${destination.id})">
                    <i class="fas fa-bed"></i>
                    Book Now
                </button>
                <button class="btn btn-secondary" onclick="addToWishlist(${destination.id})" style="background: white; color: #667eea; border: 2px solid #667eea;">
                    <i class="fas fa-heart"></i>
                    Add to Wishlist
                </button>
                <button class="btn btn-secondary" onclick="shareDestination(${destination.id})" style="background: white; color: #667eea; border: 2px solid #667eea;">
                    <i class="fas fa-share"></i>
                    Share
                </button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// Book destination
function bookDestination(destinationId) {
    const destination = destinationsData.find(dest => dest.id === destinationId);
    if (!destination) return;
    
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser.email) {
        showNotification('Please log in to book destinations', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }
    
    closeModal();
    
    // Open booking modal
    const modal = createModal(`Book ${destination.name}`, `
        <div class="booking-form">
            <div style="display: flex; gap: 1rem; margin-bottom: 2rem; padding: 1rem; background: #f8fafc; border-radius: 8px;">
                <div style="width: 100px; height: 80px; background: url('${destination.image}') center/cover; border-radius: 4px;"></div>
                <div>
                    <h4 style="margin: 0 0 0.5rem 0;">${destination.name}, ${destination.country}</h4>
                    <div style="color: #f59e0b; margin-bottom: 0.5rem;">
                        ${'★'.repeat(Math.floor(destination.rating))} ${destination.rating}
                    </div>
                    <div style="font-weight: 600; color: #667eea;">From $${destination.price}/night</div>
                </div>
            </div>
            
            <form id="bookingForm">
                <div style="display: grid; gap: 1.5rem;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Check-in Date:</label>
                            <input type="date" id="checkinDate" required style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Check-out Date:</label>
                            <input type="date" id="checkoutDate" required style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                        </div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Guests:</label>
                            <select id="guestCount" required style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                                <option value="">Select guests</option>
                                <option value="1">1 Guest</option>
                                <option value="2">2 Guests</option>
                                <option value="3">3 Guests</option>
                                <option value="4">4 Guests</option>
                                <option value="5+">5+ Guests</option>
                            </select>
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Room Type:</label>
                            <select id="roomType" required style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                                <option value="">Select room</option>
                                <option value="standard">Standard Room</option>
                                <option value="deluxe">Deluxe Room (+$50/night)</option>
                                <option value="suite">Suite (+$100/night)</option>
                            </select>
                        </div>
                    </div>
                    
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Special Requests:</label>
                        <textarea id="specialRequests" rows="3" placeholder="Any special requests or preferences..." style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px; resize: vertical;"></textarea>
                    </div>
                    
                    <div id="bookingTotal" style="padding: 1rem; background: #f8fafc; border-radius: 8px; border: 2px solid #667eea;">
                        <div style="display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: 600; color: #667eea;">
                            <span>Total Cost:</span>
                            <span id="totalAmount">$0</span>
                        </div>
                    </div>
                </div>
                
                <div style="text-align: center; margin-top: 2rem;">
                    <button type="submit" class="btn btn-primary" style="padding: 1rem 2rem; font-size: 1.1rem;">
                        <i class="fas fa-credit-card"></i>
                        Confirm Booking
                    </button>
                </div>
            </form>
        </div>
    `);
    
    document.body.appendChild(modal);
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkinDate').min = today;
    document.getElementById('checkoutDate').min = today;
    
    // Update total when dates or room type change
    const updateTotal = () => {
        const checkin = document.getElementById('checkinDate').value;
        const checkout = document.getElementById('checkoutDate').value;
        const roomType = document.getElementById('roomType').value;
        
        if (checkin && checkout && roomType) {
            const checkinDate = new Date(checkin);
            const checkoutDate = new Date(checkout);
            const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
            
            if (nights > 0) {
                let basePrice = destination.price;
                if (roomType === 'deluxe') basePrice += 50;
                if (roomType === 'suite') basePrice += 100;
                
                const total = basePrice * nights;
                document.getElementById('totalAmount').textContent = `$${total}`;
            }
        }
    };
    
    // Optimized event listeners with debouncing
    const debouncedUpdate = debounce(updateTotal, 300);
    document.getElementById('checkinDate').addEventListener('change', debouncedUpdate);
    document.getElementById('checkoutDate').addEventListener('change', debouncedUpdate);
    document.getElementById('roomType').addEventListener('change', debouncedUpdate);
    
    // Handle booking form submission - Optimized
    document.getElementById('bookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;
        
        // Process booking
        requestIdleCallback(() => {
            try {
                const bookingData = {
                    destinationId: destination.id,
                    destination: destination.name,
                    checkin: document.getElementById('checkinDate').value,
                    checkout: document.getElementById('checkoutDate').value,
                    guests: document.getElementById('guestCount').value,
                    roomType: document.getElementById('roomType').value,
                    specialRequests: document.getElementById('specialRequests').value,
                    total: document.getElementById('totalAmount').textContent,
                    bookingDate: new Date().toISOString(),
                    userId: currentUser?.id || 'guest',
                    status: 'confirmed'
                };
                
                // Save booking to localStorage with error handling
                try {
                    const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
                    bookings.push(bookingData);
                    localStorage.setItem('userBookings', JSON.stringify(bookings));
                } catch (storageError) {
                    console.warn('LocalStorage not available:', storageError);
                }
                
                // Restore button and show success
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    showNotification('Booking confirmed! Check your email for details.', 'success');
                    closeModal();
                }, 500);
                
            } catch (error) {
                console.error('Booking error:', error);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                showNotification('Booking failed. Please try again.', 'error');
            }
        });
    });
}

// Add destination to wishlist
function addToWishlist(destinationId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser.email) {
        showNotification('Please log in to save to wishlist', 'warning');
        return;
    }
    
    const wishlist = JSON.parse(localStorage.getItem('userWishlist') || '[]');
    
    if (wishlist.some(item => item.destinationId === destinationId)) {
        showNotification('Already in your wishlist!', 'info');
        return;
    }
    
    const destination = destinationsData.find(dest => dest.id === destinationId);
    wishlist.push({
        destinationId: destinationId,
        destination: destination.name,
        country: destination.country,
        image: destination.image,
        price: destination.price,
        addedDate: new Date().toISOString(),
        userId: currentUser.id
    });
    
    localStorage.setItem('userWishlist', JSON.stringify(wishlist));
    showNotification('Added to wishlist!', 'success');
}

// Share destination
function shareDestination(destinationId) {
    const destination = destinationsData.find(dest => dest.id === destinationId);
    if (!destination) return;
    
    if (navigator.share) {
        navigator.share({
            title: `${destination.name}, ${destination.country}`,
            text: destination.description,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareText = `Check out ${destination.name}, ${destination.country}! ${destination.description}`;
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Destination info copied to clipboard!', 'success');
        });
    }
}