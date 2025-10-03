// Travel Explorer Main JavaScript - Performance Optimized
let isInitialized = false;
let observers = {};

// Use requestIdleCallback for non-critical initialization
function initializeWhenIdle() {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(initializeApp, { timeout: 2000 });
    } else {
        setTimeout(initializeApp, 100);
    }
}

// Optimized DOMContentLoaded with lazy initialization
document.addEventListener('DOMContentLoaded', function() {
    // Critical path - load immediately
    checkAuthStatus();
    initializeNavigation();
    
    // Non-critical - load when idle
    initializeWhenIdle();
    
    // Lazy load sections when they come into view
    setupIntersectionObservers();
});

// Initialize the application - Performance optimized
function initializeApp() {
    if (isInitialized) return;
    isInitialized = true;
    
    // Batch DOM operations
    const fragment = document.createDocumentFragment();
    
    // Set current date as minimum for travel date picker
    const travelDateInput = document.getElementById('travelDate');
    if (travelDateInput) {
        const today = new Date().toISOString().split('T')[0];
        travelDateInput.min = today;
        travelDateInput.value = today;
    }
    
    // Initialize search tabs
    initializeSearchTabs();
    
    // Initialize trip type cards
    initializeTripTypeCards();
    
    // Initialize news filters
    initializeNewsFilters();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize chat system
    if (typeof initializeChat === 'function') {
        initializeChat();
    }
}

// Setup Intersection Observers for lazy loading
function setupIntersectionObservers() {
    if (!('IntersectionObserver' in window)) {
        // Fallback for older browsers
        loadDestinations();
        loadTravelNews();
        loadReviews();
        return;
    }
    
    // Destinations observer
    observers.destinations = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                loadDestinations();
                observers.destinations.unobserve(entry.target);
            }
        });
    }, { rootMargin: '100px' });
    
    // News observer
    observers.news = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                loadTravelNews();
                observers.news.unobserve(entry.target);
            }
        });
    }, { rootMargin: '100px' });
    
    // Reviews observer
    observers.reviews = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                loadReviews();
                observers.reviews.unobserve(entry.target);
            }
        });
    }, { rootMargin: '100px' });
    
    // Start observing sections
    const destinationsSection = document.getElementById('destinations');
    const newsSection = document.getElementById('news');
    const reviewsSection = document.getElementById('reviews');
    
    if (destinationsSection) observers.destinations.observe(destinationsSection);
    if (newsSection) observers.news.observe(newsSection);
    if (reviewsSection) observers.reviews.observe(reviewsSection);
}

// Check authentication status
function checkAuthStatus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userMenu = document.getElementById('userMenu');
    const authButtons = document.getElementById('authButtons');
    
    if (currentUser.email) {
        // User is logged in
        if (userMenu) {
            userMenu.style.display = 'flex';
            const username = userMenu.querySelector('.username');
            if (username) {
                username.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
            }
        }
        if (authButtons) {
            authButtons.style.display = 'none';
        }
    } else {
        // User is not logged in
        if (userMenu) {
            userMenu.style.display = 'none';
        }
        if (authButtons) {
            authButtons.style.display = 'flex';
        }
    }
}

// Initialize event listeners - Optimized with delegation
function initializeEventListeners() {
    // Use event delegation for better performance
    document.addEventListener('click', handleGlobalClicks);
    document.addEventListener('keypress', handleGlobalKeypress);    
    document.addEventListener('change', handleGlobalChanges);
}

// Global event handlers using delegation
function handleGlobalClicks(e) {
    // Search functionality
    if (e.target.matches('.btn-search')) {
        e.preventDefault();
        performSearch();
        return;
    }
    
    // Navigation toggle for mobile
    if (e.target.matches('#nav-toggle') || e.target.closest('#nav-toggle')) {
        const navMenu = document.getElementById('nav-menu');
        if (navMenu) {
            navMenu.classList.toggle('active');
        }
        return;
    }
    
    // Close mobile menu when clicking on links
    if (e.target.matches('.nav-link')) {
        const navMenu = document.getElementById('nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
        return;
    }
    
    // Feature cards
    if (e.target.closest('.feature-card')) {
        const card = e.target.closest('.feature-card');
        if (card.onclick) {
            card.onclick();
        }
        return;
    }
}

function handleGlobalKeypress(e) {
    // Enter key for search
    if (e.target.matches('#searchDestination') && e.key === 'Enter') {
        performSearch();
        return;
    }
    
    // Chat input enter key
    if (e.target.matches('#chatInput') && e.key === 'Enter') {
        sendChatMessage();
        return;
    }
}

function handleGlobalChanges(e) {
    // Filter change handlers
    if (e.target.matches('#regionFilter, #themeFilter, #popularityFilter')) {
        // Debounce filter changes
        clearTimeout(window.filterTimeout);
        window.filterTimeout = setTimeout(() => {
            filterDestinations();
        }, 300);
        return;
    }
    
    // Review sort handler
    if (e.target.matches('#reviewSort')) {
        loadReviews(e.target.value);
        return;
    }
}

// Initialize search tabs
function initializeSearchTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all tabs
            tabButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Update search form based on tab
            updateSearchForm(this.dataset.tab);
        });
    });
}

// Update search form based on selected tab
function updateSearchForm(tabType) {
    const searchField = document.getElementById('searchDestination');
    if (!searchField) return;
    
    switch(tabType) {
        case 'destinations':
            searchField.placeholder = 'Where do you want to go?';
            break;
        case 'experiences':
            searchField.placeholder = 'What experience are you looking for?';
            break;
        case 'hotels':
            searchField.placeholder = 'Search hotels in...';
            break;
    }
}

// Initialize navigation
function initializeNavigation() {
    // Smooth scrolling for anchor links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Update active nav link based on scroll position
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Initialize trip type cards
function initializeTripTypeCards() {
    const tripTypeCards = document.querySelectorAll('.trip-type-card');
    tripTypeCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all cards
            tripTypeCards.forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked card
            this.classList.add('selected');
            
            // Store selected trip type
            const tripType = this.dataset.type;
            localStorage.setItem('selectedTripType', tripType);
            
            // Update travel group selector
            const travelGroupSelect = document.getElementById('travelGroup');
            if (travelGroupSelect) {
                travelGroupSelect.value = tripType;
            }
        });
    });
}

// Initialize news filters
function initializeNewsFilters() {
    const newsFilters = document.querySelectorAll('.news-filter');
    newsFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Remove active class from all filters
            newsFilters.forEach(f => f.classList.remove('active'));
            // Add active class to clicked filter
            this.classList.add('active');
            
            // Filter news by category
            const category = this.dataset.category;
            filterNews(category);
        });
    });
}

// Perform search functionality - Optimized
function performSearch() {
    const destination = document.getElementById('searchDestination')?.value;
    const travelDate = document.getElementById('travelDate')?.value;
    const travelGroup = document.getElementById('travelGroup')?.value;
    const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
    
    if (!destination?.trim()) {
        showNotification('Please enter a destination', 'warning');
        return;
    }
    
    // Show loading state immediately
    const searchBtn = document.querySelector('.btn-search');
    if (searchBtn) {
        searchBtn.classList.add('loading');
        searchBtn.disabled = true;
    }
    
    // Create search object
    const searchData = {
        destination: destination.trim(),
        date: travelDate,
        group: travelGroup,
        type: activeTab
    };
    
    // Store search data for results page
    try {
        localStorage.setItem('searchData', JSON.stringify(searchData));
    } catch (e) {
        console.warn('LocalStorage not available');
    }
    
    // Show loading message
    showNotification('Searching for amazing destinations...', 'info');
    
    // Use requestIdleCallback for non-blocking search
    requestIdleCallback(() => {
        setTimeout(() => {
            if (searchBtn) {
                searchBtn.classList.remove('loading');
                searchBtn.disabled = false;
            }
            showSearchResults(searchData);
        }, 800); // Reduced delay
    });
}

// Show search results
function showSearchResults(searchData) {
    // For demo purposes, we'll show a modal with results
    const modal = createModal('Search Results', `
        <div class="search-results">
            <h3>Results for "${searchData.destination}"</h3>
            <p><strong>Travel Date:</strong> ${new Date(searchData.date).toLocaleDateString()}</p>
            <p><strong>Travel Style:</strong> ${searchData.group || 'Any'}</p>
            <p><strong>Search Type:</strong> ${searchData.type}</p>
            
            <div class="results-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-top: 2rem;">
                <div class="result-card" style="padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                    <h4>Paris, France</h4>
                    <p>The City of Light awaits you</p>
                    <div style="color: #667eea; font-weight: 600;">From $299/night</div>
                </div>
                <div class="result-card" style="padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                    <h4>Tokyo, Japan</h4>
                    <p>Modern meets traditional</p>
                    <div style="color: #667eea; font-weight: 600;">From $189/night</div>
                </div>
                <div class="result-card" style="padding: 1rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                    <h4>New York, USA</h4>
                    <p>The city that never sleeps</p>
                    <div style="color: #667eea; font-weight: 600;">From $399/night</div>
                </div>
            </div>
            
            <div style="margin-top: 2rem; text-align: center;">
                <button class="btn btn-primary" onclick="closeModal()">Book Now</button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Open various tools/features
function openTripPlanner() {
    const modal = createModal('Trip Planner', `
        <div class="trip-planner">
            <h3>Plan Your Perfect Trip</h3>
            <form id="tripPlannerForm">
                <div style="display: grid; gap: 1rem; margin: 2rem 0;">
                    <div>
                        <label>Destination:</label>
                        <input type="text" id="planDestination" style="width: 100%; padding: 0.5rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label>Start Date:</label>
                            <input type="date" id="planStartDate" style="width: 100%; padding: 0.5rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                        </div>
                        <div>
                            <label>End Date:</label>
                            <input type="date" id="planEndDate" style="width: 100%; padding: 0.5rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                        </div>
                    </div>
                    <div>
                        <label>Budget Range:</label>
                        <select id="planBudget" style="width: 100%; padding: 0.5rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                            <option value="">Select Budget</option>
                            <option value="budget">Budget ($0 - $500)</option>
                            <option value="mid">Mid-range ($500 - $1500)</option>
                            <option value="luxury">Luxury ($1500+)</option>
                        </select>
                    </div>
                    <div>
                        <label>Travel Style:</label>
                        <select id="planStyle" style="width: 100%; padding: 0.5rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                            <option value="">Select Style</option>
                            <option value="adventure">Adventure</option>
                            <option value="relaxation">Relaxation</option>
                            <option value="culture">Cultural</option>
                            <option value="nature">Nature</option>
                        </select>
                    </div>
                </div>
                <div style="text-align: center;">
                    <button type="submit" class="btn btn-primary">Create Trip Plan</button>
                </div>
            </form>
        </div>
    `);
    
    document.body.appendChild(modal);
    
    // Set minimum dates
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('planStartDate').min = today;
    document.getElementById('planEndDate').min = today;
    
    // Handle form submission
    document.getElementById('tripPlannerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Trip plan created successfully!', 'success');
        closeModal();
    });
}

function openDestinationExplorer() {
    scrollToSection('destinations');
}

function openBudgetCalculator() {
    const modal = createModal('Budget Calculator', `
        <div class="budget-calculator">
            <h3>Trip Budget Calculator</h3>
            <form id="budgetForm">
                <div style="display: grid; gap: 1.5rem; margin: 2rem 0;">
                    <div>
                        <label>Destination:</label>
                        <input type="text" id="budgetDestination" placeholder="Enter destination" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label>Duration (days):</label>
                            <input type="number" id="budgetDuration" min="1" value="7" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                        </div>
                        <div>
                            <label>Number of People:</label>
                            <input type="number" id="budgetPeople" min="1" value="2" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                        </div>
                    </div>
                    
                    <div>
                        <label>Trip Type:</label>
                        <select id="budgetTripType" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                            <option value="budget">Budget Travel</option>
                            <option value="mid">Mid-range</option>
                            <option value="luxury">Luxury</option>
                        </select>
                    </div>
                    
                    <div>
                        <label>Include:</label>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <label style="display: flex; align-items: center; gap: 0.5rem;">
                                <input type="checkbox" id="includeFlights" checked>
                                Flights
                            </label>
                            <label style="display: flex; align-items: center; gap: 0.5rem;">
                                <input type="checkbox" id="includeAccommodation" checked>
                                Accommodation
                            </label>
                            <label style="display: flex; align-items: center; gap: 0.5rem;">
                                <input type="checkbox" id="includeFood" checked>
                                Food & Dining
                            </label>
                            <label style="display: flex; align-items: center; gap: 0.5rem;">
                                <input type="checkbox" id="includeActivities" checked>
                                Activities
                            </label>
                        </div>
                    </div>
                </div>
                
                <div style="text-align: center; margin: 2rem 0;">
                    <button type="button" onclick="calculateBudget()" class="btn btn-primary">Calculate Budget</button>
                </div>
                
                <div id="budgetResults" style="display: none; margin-top: 2rem; padding: 2rem; background: #f8fafc; border-radius: 8px;">
                    <!-- Results will be inserted here -->
                </div>
            </form>
        </div>
    `);
    
    document.body.appendChild(modal);
}

function openWeatherChecker() {
    const modal = createModal('Weather Checker', `
        <div class="weather-checker">
            <h3>Weather & Travel Conditions</h3>
            <div style="margin: 2rem 0;">
                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                    <input type="text" id="weatherDestination" placeholder="Enter destination" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                    <button onclick="checkWeather()" class="btn btn-primary">Check Weather</button>
                </div>
                
                <div id="weatherResults" style="display: none;">
                    <div class="weather-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                        <div class="weather-card" style="padding: 1.5rem; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center;">
                            <h4>Current Weather</h4>
                            <div style="font-size: 2rem; margin: 1rem 0;">🌤️</div>
                            <div style="font-size: 1.5rem; font-weight: 600; color: #667eea;" id="currentTemp">24°C</div>
                            <div id="currentCondition">Partly Cloudy</div>
                        </div>
                        
                        <div class="weather-card" style="padding: 1.5rem; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                            <h4>Details</h4>
                            <div style="margin: 1rem 0;">
                                <div style="display: flex; justify-content: space-between; margin: 0.5rem 0;">
                                    <span>Humidity:</span>
                                    <span id="humidity">65%</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin: 0.5rem 0;">
                                    <span>Wind Speed:</span>
                                    <span id="windSpeed">12 km/h</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin: 0.5rem 0;">
                                    <span>Visibility:</span>
                                    <span id="visibility">10 km</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="weather-card" style="padding: 1.5rem; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                            <h4>Travel Conditions</h4>
                            <div style="margin: 1rem 0;">
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin: 0.5rem 0;">
                                    <span style="color: #10b981;">✓</span>
                                    <span style="font-size: 0.9rem;">Good for outdoor activities</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin: 0.5rem 0;">
                                    <span style="color: #10b981;">✓</span>
                                    <span style="font-size: 0.9rem;">Ideal for sightseeing</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin: 0.5rem 0;">
                                    <span style="color: #f59e0b;">⚠</span>
                                    <span style="font-size: 0.9rem;">Pack light jacket</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 2rem;">
                        <h4>7-Day Forecast</h4>
                        <div class="forecast-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 1rem; margin-top: 1rem;">
                            ${generateForecast()}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

function openTransportFinder() {
    const modal = createModal('Transport Facilities', `
        <div class="transport-finder">
            <h3>Transportation Options</h3>
            <div style="margin: 2rem 0;">
                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                    <input type="text" id="transportFrom" placeholder="From" style="padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                    <input type="text" id="transportTo" placeholder="To" style="padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                    <button onclick="findTransport()" class="btn btn-primary">Find Routes</button>
                </div>
                
                <div id="transportResults" style="display: none;">
                    <div class="transport-options" style="display: grid; gap: 1rem;">
                        <div class="transport-option" style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div style="display: flex; align-items: center; gap: 1rem;">
                                    <div style="font-size: 2rem;">✈️</div>
                                    <div>
                                        <h4>Flight</h4>
                                        <p style="color: #6b7280; margin: 0;">2h 30m • Direct</p>
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">$299</div>
                                    <button class="btn btn-primary" style="margin-top: 0.5rem; padding: 0.5rem 1rem; font-size: 0.9rem;">Book</button>
                                </div>
                            </div>
                        </div>
                        
                        <div class="transport-option" style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div style="display: flex; align-items: center; gap: 1rem;">
                                    <div style="font-size: 2rem;">🚄</div>
                                    <div>
                                        <h4>High-Speed Train</h4>
                                        <p style="color: #6b7280; margin: 0;">4h 15m • 1 stop</p>
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">$89</div>
                                    <button class="btn btn-primary" style="margin-top: 0.5rem; padding: 0.5rem 1rem; font-size: 0.9rem;">Book</button>
                                </div>
                            </div>
                        </div>
                        
                        <div class="transport-option" style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div style="display: flex; align-items: center; gap: 1rem;">
                                    <div style="font-size: 2rem;">🚌</div>
                                    <div>
                                        <h4>Bus</h4>
                                        <p style="color: #6b7280; margin: 0;">6h 45m • 2 stops</p>
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">$29</div>
                                    <button class="btn btn-primary" style="margin-top: 0.5rem; padding: 0.5rem 1rem; font-size: 0.9rem;">Book</button>
                                </div>
                            </div>
                        </div>
                        
                        <div class="transport-option" style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div style="display: flex; align-items: center; gap: 1rem;">
                                    <div style="font-size: 2rem;">🚗</div>
                                    <div>
                                        <h4>Car Rental</h4>
                                        <p style="color: #6b7280; margin: 0;">5h 30m • Self-drive</p>
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">$45/day</div>
                                    <button class="btn btn-primary" style="margin-top: 0.5rem; padding: 0.5rem 1rem; font-size: 0.9rem;">Book</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 2rem;">
                        <h4>Local Transit Information</h4>
                        <div style="background: #f8fafc; padding: 1.5rem; border-radius: 8px; margin-top: 1rem;">
                            <ul style="list-style: none; padding: 0;">
                                <li style="margin: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem;">
                                    <span>🚇</span>
                                    <span>Metro/Subway: Available with day passes from $8</span>
                                </li>
                                <li style="margin: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem;">
                                    <span>🚕</span>
                                    <span>Taxi/Rideshare: Uber, Lyft available 24/7</span>
                                </li>
                                <li style="margin: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem;">
                                    <span>🚲</span>
                                    <span>Bike Sharing: City bikes available at $5/hour</span>
                                </li>
                                <li style="margin: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem;">
                                    <span>🚶</span>
                                    <span>Walking: City center very walkable</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

function openBookingPortal() {
    const modal = createModal('Booking Portal', `
        <div class="booking-portal">
            <h3>Book Your Travel</h3>
            
            <div class="booking-tabs" style="display: flex; gap: 1rem; margin: 2rem 0; border-bottom: 1px solid #e5e7eb;">
                <button class="booking-tab active" data-tab="hotels" style="padding: 1rem; border: none; background: none; font-weight: 600; border-bottom: 2px solid #667eea;">Hotels</button>
                <button class="booking-tab" data-tab="flights" style="padding: 1rem; border: none; background: none; font-weight: 600;">Flights</button>
                <button class="booking-tab" data-tab="agencies" style="padding: 1rem; border: none; background: none; font-weight: 600;">Travel Agencies</button>
                <button class="booking-tab" data-tab="guides" style="padding: 1rem; border: none; background: none; font-weight: 600;">Local Guides</button>
            </div>
            
            <div id="hotelsTab" class="booking-content">
                <div style="display: grid; gap: 1rem;">
                    <div class="hotel-card" style="display: flex; gap: 1rem; padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                        <div style="width: 120px; height: 80px; background: url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300') center/cover; border-radius: 4px;"></div>
                        <div style="flex: 1;">
                            <h4>Grand Hotel Paradise</h4>
                            <p style="color: #6b7280; margin: 0.5rem 0;">⭐⭐⭐⭐⭐ (4.8) • Downtown</p>
                            <p style="margin: 0.5rem 0;">Luxury hotel with spa, pool, and fine dining</p>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">$299/night</div>
                            <button class="btn btn-primary" style="margin-top: 0.5rem;">Book Now</button>
                        </div>
                    </div>
                    
                    <div class="hotel-card" style="display: flex; gap: 1rem; padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                        <div style="width: 120px; height: 80px; background: url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=300') center/cover; border-radius: 4px;"></div>
                        <div style="flex: 1;">
                            <h4>Boutique City Inn</h4>
                            <p style="color: #6b7280; margin: 0.5rem 0;">⭐⭐⭐⭐ (4.5) • City Center</p>
                            <p style="margin: 0.5rem 0;">Charming boutique hotel with modern amenities</p>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">$189/night</div>
                            <button class="btn btn-primary" style="margin-top: 0.5rem;">Book Now</button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div id="flightsTab" class="booking-content" style="display: none;">
                <div style="display: grid; gap: 1rem;">
                    <div class="flight-card" style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <h4>American Airlines</h4>
                                <p style="margin: 0.5rem 0;">JFK → LAX • Direct Flight</p>
                                <p style="color: #6b7280; margin: 0;">Departure: 2:30 PM • Arrival: 5:45 PM</p>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">$459</div>
                                <button class="btn btn-primary" style="margin-top: 0.5rem;">Book Flight</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div id="agenciesTab" class="booking-content" style="display: none;">
                <div style="display: grid; gap: 1rem;">
                    <div class="agency-card" style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                        <h4>Adventure Travel Co.</h4>
                        <p style="color: #6b7280;">Specializing in adventure tours and expeditions</p>
                        <div style="margin: 1rem 0;">
                            <span style="background: #f3f4f6; padding: 0.25rem 0.5rem; border-radius: 4px; margin-right: 0.5rem;">Adventure</span>
                            <span style="background: #f3f4f6; padding: 0.25rem 0.5rem; border-radius: 4px; margin-right: 0.5rem;">Mountain</span>
                            <span style="background: #f3f4f6; padding: 0.25rem 0.5rem; border-radius: 4px;">Wildlife</span>
                        </div>
                        <button class="btn btn-primary">Contact Agency</button>
                    </div>
                </div>
            </div>
            
            <div id="guidesTab" class="booking-content" style="display: none;">
                <div style="display: grid; gap: 1rem;">
                    <div class="guide-card" style="display: flex; gap: 1rem; padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                        <div style="width: 60px; height: 60px; background: #667eea; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600;">MJ</div>
                        <div style="flex: 1;">
                            <h4>Maria Johnson</h4>
                            <p style="color: #6b7280; margin: 0.5rem 0;">⭐⭐⭐⭐⭐ (4.9) • 150+ tours</p>
                            <p style="margin: 0.5rem 0;">Local expert specializing in cultural and historical tours</p>
                            <div style="margin-top: 1rem;">
                                <span style="background: #f3f4f6; padding: 0.25rem 0.5rem; border-radius: 4px; margin-right: 0.5rem;">Cultural</span>
                                <span style="background: #f3f4f6; padding: 0.25rem 0.5rem; border-radius: 4px; margin-right: 0.5rem;">History</span>
                                <span style="background: #f3f4f6; padding: 0.25rem 0.5rem; border-radius: 4px;">Food Tours</span>
                            </div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 1.25rem; font-weight: 600; color: #667eea;">$75/hour</div>
                            <button class="btn btn-primary" style="margin-top: 0.5rem;">Book Guide</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
    
    // Initialize booking tabs
    const bookingTabs = modal.querySelectorAll('.booking-tab');
    const bookingContents = modal.querySelectorAll('.booking-content');
    
    bookingTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            bookingTabs.forEach(t => {
                t.classList.remove('active');
                t.style.borderBottom = 'none';
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            this.style.borderBottom = '2px solid #667eea';
            
            // Hide all content
            bookingContents.forEach(content => {
                content.style.display = 'none';
            });
            
            // Show selected content
            const targetTab = this.dataset.tab;
            const targetContent = modal.querySelector(`#${targetTab}Tab`);
            if (targetContent) {
                targetContent.style.display = 'block';
            }
        });
    });
}

// Utility functions for modals and features
function calculateBudget() {
    const destination = document.getElementById('budgetDestination').value;
    const duration = parseInt(document.getElementById('budgetDuration').value);
    const people = parseInt(document.getElementById('budgetPeople').value);
    const tripType = document.getElementById('budgetTripType').value;
    
    if (!destination) {
        showNotification('Please enter a destination', 'warning');
        return;
    }
    
    // Base costs per person per day
    const baseCosts = {
        budget: { accommodation: 30, food: 25, activities: 20, transport: 15 },
        mid: { accommodation: 80, food: 50, activities: 40, transport: 30 },
        luxury: { accommodation: 200, food: 100, activities: 80, transport: 60 }
    };
    
    const costs = baseCosts[tripType];
    
    // Calculate total costs
    const accommodationTotal = costs.accommodation * duration * Math.ceil(people / 2); // Assuming room sharing
    const foodTotal = costs.food * duration * people;
    const activitiesTotal = costs.activities * duration * people;
    const transportTotal = costs.transport * duration * people;
    const flightCost = people * (tripType === 'luxury' ? 800 : tripType === 'mid' ? 500 : 300);
    
    const totalCost = accommodationTotal + foodTotal + activitiesTotal + transportTotal + flightCost;
    
    const resultsDiv = document.getElementById('budgetResults');
    resultsDiv.innerHTML = `
        <h4>Estimated Budget for ${people} person${people > 1 ? 's' : ''} - ${duration} days</h4>
        <div style="display: grid; gap: 1rem; margin: 1rem 0;">
            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #e5e7eb;">
                <span>✈️ Flights</span>
                <span>$${flightCost}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #e5e7eb;">
                <span>🏨 Accommodation</span>
                <span>$${accommodationTotal}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #e5e7eb;">
                <span>🍽️ Food & Dining</span>
                <span>$${foodTotal}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #e5e7eb;">
                <span>🎯 Activities</span>
                <span>$${activitiesTotal}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #e5e7eb;">
                <span>🚗 Local Transport</span>
                <span>$${transportTotal}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 1rem 0; font-size: 1.25rem; font-weight: 600; color: #667eea; border-top: 2px solid #667eea;">
                <span>Total Estimated Cost</span>
                <span>$${totalCost}</span>
            </div>
        </div>
        <div style="background: #eff6ff; padding: 1rem; border-radius: 8px; margin-top: 1rem;">
            <p style="margin: 0; font-size: 0.9rem; color: #1e40af;">
                💡 <strong>Tip:</strong> Add 10-20% buffer for unexpected expenses and shopping.
            </p>
        </div>
    `;
    
    resultsDiv.style.display = 'block';
}

function checkWeather() {
    const destination = document.getElementById('weatherDestination').value;
    if (!destination) {
        showNotification('Please enter a destination', 'warning');
        return;
    }
    
    showNotification('Checking weather conditions...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        document.getElementById('weatherResults').style.display = 'block';
        showNotification('Weather updated successfully!', 'success');
    }, 1000);
}

function findTransport() {
    const from = document.getElementById('transportFrom').value;
    const to = document.getElementById('transportTo').value;
    
    if (!from || !to) {
        showNotification('Please enter both departure and destination', 'warning');
        return;
    }
    
    showNotification('Finding transport options...', 'info');
    
    setTimeout(() => {
        document.getElementById('transportResults').style.display = 'block';
        showNotification('Transport options found!', 'success');
    }, 1000);
}

function generateForecast() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const icons = ['☀️', '🌤️', '⛅', '🌧️', '⛈️', '🌤️', '☀️'];
    const temps = ['26°', '23°', '21°', '19°', '22°', '25°', '28°'];
    
    return days.map((day, index) => `
        <div style="text-align: center; padding: 1rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <div style="font-weight: 600; margin-bottom: 0.5rem;">${day}</div>
            <div style="font-size: 1.5rem; margin: 0.5rem 0;">${icons[index]}</div>
            <div style="font-weight: 600; color: #667eea;">${temps[index]}</div>
        </div>
    `).join('');
}

// User profile functions
function showProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const modal = createModal('My Profile', `
        <div class="profile-content">
            <div style="text-align: center; margin-bottom: 2rem;">
                <div style="width: 100px; height: 100px; background: var(--gradient-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem; font-weight: 700; margin: 0 auto 1rem;">${currentUser.firstName?.[0] || 'U'}${currentUser.lastName?.[0] || 'U'}</div>
                <h3>${currentUser.firstName} ${currentUser.lastName}</h3>
                <p style="color: #6b7280;">${currentUser.email}</p>
            </div>
            
            <div style="display: grid; gap: 1rem;">
                <div style="display: flex; justify-content: space-between; padding: 1rem; background: #f8fafc; border-radius: 8px;">
                    <span>Phone:</span>
                    <span>${currentUser.phone}</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 1rem; background: #f8fafc; border-radius: 8px;">
                    <span>Travel Preference:</span>
                    <span>${currentUser.travelPreference}</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 1rem; background: #f8fafc; border-radius: 8px;">
                    <span>Member Since:</span>
                    <span>${new Date(currentUser.joinDate).toLocaleDateString()}</span>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <button class="btn btn-primary" onclick="editProfile()">Edit Profile</button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

function showBookings() {
    const modal = createModal('My Bookings', `
        <div class="bookings-content">
            <h3>Your Bookings</h3>
            <div style="display: grid; gap: 1rem; margin-top: 2rem;">
                <div style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                    <div style="display: flex; justify-content: between; align-items: start;">
                        <div>
                            <h4>Paris Adventure</h4>
                            <p style="color: #6b7280; margin: 0.5rem 0;">March 15-22, 2024</p>
                            <p style="margin: 0.5rem 0;">Hotel + Flight Package</p>
                        </div>
                        <span style="background: #10b981; color: white; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.8rem;">Confirmed</span>
                    </div>
                </div>
                
                <div style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div>
                            <h4>Tokyo Explorer</h4>
                            <p style="color: #6b7280; margin: 0.5rem 0;">June 10-17, 2024</p>
                            <p style="margin: 0.5rem 0;">Flight Only</p>
                        </div>
                        <span style="background: #f59e0b; color: white; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.8rem;">Pending</span>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

function showReviews() {
    const modal = createModal('My Reviews', `
        <div class="my-reviews-content">
            <h3>Your Reviews</h3>
            <div style="text-align: center; margin: 2rem 0;">
                <button class="btn btn-primary" onclick="closeModal(); openReviewForm();">Write New Review</button>
            </div>
            <div style="display: grid; gap: 1rem; margin-top: 2rem;">
                <div style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px;">
                    <h4>Amazing Paris Trip</h4>
                    <div style="color: #f59e0b; margin: 0.5rem 0;">⭐⭐⭐⭐⭐</div>
                    <p style="color: #6b7280;">Paris exceeded all my expectations! The Eiffel Tower at sunset was breathtaking...</p>
                    <div style="font-size: 0.9rem; color: #9ca3af; margin-top: 1rem;">Posted 2 weeks ago</div>
                </div>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberUser');
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

// Review form function
function openReviewForm() {
    const modal = createModal('Share Your Experience', `
        <div class="review-form">
            <h3>Write a Review</h3>
            <form id="reviewForm">
                <div style="display: grid; gap: 1.5rem; margin: 2rem 0;">
                    <div>
                        <label>Destination:</label>
                        <input type="text" id="reviewDestination" placeholder="Where did you travel?" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;" required>
                    </div>
                    
                    <div>
                        <label>Rating:</label>
                        <div class="rating-input" style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="radio" name="rating" value="5" id="star5" style="display: none;">
                            <label for="star5" class="star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                            <input type="radio" name="rating" value="4" id="star4" style="display: none;">
                            <label for="star4" class="star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                            <input type="radio" name="rating" value="3" id="star3" style="display: none;">
                            <label for="star3" class="star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                            <input type="radio" name="rating" value="2" id="star2" style="display: none;">
                            <label for="star2" class="star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                            <input type="radio" name="rating" value="1" id="star1" style="display: none;">
                            <label for="star1" class="star" style="font-size: 2rem; color: #d1d5db; cursor: pointer;">⭐</label>
                        </div>
                    </div>
                    
                    <div>
                        <label>Review Title:</label>
                        <input type="text" id="reviewTitle" placeholder="Give your review a title" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;" required>
                    </div>
                    
                    <div>
                        <label>Your Experience:</label>
                        <textarea id="reviewContent" rows="5" placeholder="Share your travel experience..." style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px; resize: vertical;" required></textarea>
                    </div>
                    
                    <div>
                        <label>Upload Photos (optional):</label>
                        <input type="file" id="reviewPhotos" multiple accept="image/*" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 4px;">
                    </div>
                </div>
                
                <div style="text-align: center;">
                    <button type="submit" class="btn btn-primary">Submit Review</button>
                </div>
            </form>
        </div>
    `);
    
    document.body.appendChild(modal);
    
    // Initialize star rating
    const stars = modal.querySelectorAll('.star');
    const ratingInputs = modal.querySelectorAll('input[name="rating"]');
    
    stars.forEach((star, index) => {
        star.addEventListener('click', function() {
            const rating = 5 - index;
            ratingInputs[index].checked = true;
            updateStarDisplay(stars, rating);
        });
        
        star.addEventListener('mouseover', function() {
            const rating = 5 - index;
            updateStarDisplay(stars, rating, true);
        });
    });
    
    modal.querySelector('.rating-input').addEventListener('mouseleave', function() {
        const checkedRating = modal.querySelector('input[name="rating"]:checked');
        const rating = checkedRating ? checkedRating.value : 0;
        updateStarDisplay(stars, rating);
    });
    
    // Handle form submission
    document.getElementById('reviewForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const reviewData = {
            destination: formData.get('reviewDestination'),
            rating: formData.get('rating'),
            title: formData.get('reviewTitle'),
            content: formData.get('reviewContent'),
            photos: formData.getAll('reviewPhotos'),
            date: new Date().toISOString(),
            author: JSON.parse(localStorage.getItem('currentUser') || '{}')
        };
        
        if (!reviewData.rating) {
            showNotification('Please select a rating', 'warning');
            return;
        }
        
        // Save review to localStorage
        const reviews = JSON.parse(localStorage.getItem('travelReviews') || '[]');
        reviews.unshift(reviewData);
        localStorage.setItem('travelReviews', JSON.stringify(reviews));
        
        showNotification('Review submitted successfully!', 'success');
        closeModal();
        loadReviews(); // Refresh reviews display
    });
}

function updateStarDisplay(stars, rating, hover = false) {
    stars.forEach((star, index) => {
        const starRating = 5 - index;
        if (starRating <= rating) {
            star.style.color = '#f59e0b';
        } else {
            star.style.color = hover ? '#fbbf24' : '#d1d5db';
        }
    });
}

// Create modal utility function
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 800px; width: 90vw;">
            <button class="modal-close" onclick="closeModal()">&times;</button>
            <h2 style="margin-bottom: 2rem; color: var(--text-dark);">${title}</h2>
            ${content}
        </div>
    `;
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    return modal;
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.remove());
}

// Show notification utility function
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        max-width: 350px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideInNotification 0.3s ease-out;
    `;
    
    // Set color based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    // Add slide-in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInNotification {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideInNotification 0.3s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}