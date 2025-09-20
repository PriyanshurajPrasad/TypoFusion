/**
 * Text Effect Showcase
 * A modern, responsive web application for displaying text effects with infinite scroll
 */

// Main application configuration
const CONFIG = {
    totalCards: 150,
    batchSize: 15,
    loadingDelay: 100,
    scrollThreshold: 200,
    theme: {
        light: 'light',
        dark: 'dark',
        storageKey: 'dark-theme-preference'
    },
    textEffects: [
        // 3D Effects
        {
            name: '3D Rotate',
            type: '3D',
            css: `
                transform: perspective(500px) rotateX(20deg);
                text-shadow: 0 1px 0 #ccc, 0 2px 0 #c9c9c9, 0 3px 0 #bbb, 0 4px 0 #b9b9b9, 0 5px 0 #aaa, 0 6px 1px rgba(0,0,0,.1), 0 0 5px rgba(0,0,0,.1), 0 1px 3px rgba(0,0,0,.3), 0 3px 5px rgba(0,0,0,.2), 0 5px 10px rgba(0,0,0,.25), 0 10px 10px rgba(0,0,0,.2), 0 20px 20px rgba(0,0,0,.15);
                color: #fff;
            `
        },
        {
            name: '3D Emboss',
            type: '3D',
            css: `
                color: #f0f0f0;
                background: #666666;
                text-shadow: 0px 1px 1px #ffffff, 0px -1px 1px #000000;
                font-weight: bold;
            `
        },
        {
            name: '3D Extrude',
            type: '3D',
            css: `
                color: #3498db;
                text-shadow: 1px 1px 0 #2980b9, 2px 2px 0 #2980b9, 3px 3px 0 #2980b9, 4px 4px 0 #2980b9;
                transform: rotateX(30deg);
            `
        },
        
        // Metallic Effects
        {
            name: 'Metallic Gold',
            type: 'Metallic',
            css: `
                background: linear-gradient(to right, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-shadow: 0 1px 1px rgba(0,0,0,0.3);
            `
        },
        {
            name: 'Chrome',
            type: 'Metallic',
            css: `
                background: linear-gradient(to right, #1a1a1a, #4d4d4d, #999, #4d4d4d, #1a1a1a);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-shadow: 0 0 10px rgba(255,255,255,0.3);
            `
        },
        
        // Neon Effects
        {
            name: 'Neon Blue',
            type: 'Neon',
            css: `
                color: #00f3ff;
                text-shadow: 0 0 5px #00f3ff, 0 0 10px #00f3ff, 0 0 20px #00f3ff, 0 0 40px #00a2ff;
                animation: neon-pulse 1.5s infinite alternate;
            `
        },
        {
            name: 'Neon Pink',
            type: 'Neon',
            css: `
                color: #ff00ff;
                text-shadow: 0 0 5px #ff00ff, 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px #ff00aa;
                animation: neon-pulse 1.5s infinite alternate;
            `
        },
        
        // Gradient Effects
        {
            name: 'Animated Gradient',
            type: 'Gradient',
            css: `
                background: linear-gradient(90deg, #00f0ff, #b026ff, #ff2d75, #00f0ff);
                background-size: 300% auto;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                animation: gradient 3s linear infinite;
            `
        },
        
        // Add more effects as needed...
    ],
    
    // Animation keyframes
    keyframes: `
        @keyframes neon-pulse {
            from { text-shadow: 0 0 5px currentColor, 0 0 10px currentColor; }
            to { text-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor; }
        }
        
        @keyframes gradient {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }
        
        @keyframes glow {
            from { text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 20px #00ff00, 0 0 40px #00ff00; }
            to { text-shadow: 0 0 10px #fff, 0 0 20px #fff, 0 0 30px #00ff00, 0 0 50px #00ff00, 0 0 60px #00ff00; }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `
};

// Application state
const state = {
    loadedCards: 0,
    isLoading: false,
    hasMore: true,
    availableEffects: [...CONFIG.textEffects],
    usedEffects: []
};

// DOM Elements
const elements = {
    container: document.querySelector('.cards-container'),
    loadingIndicator: document.querySelector('.loading-indicator'),
    themeToggle: document.getElementById('theme-toggle'),
    filterButtons: document.querySelectorAll('.filter-btn')
};

/**
 * Initialize the application
 */
function init() {
    // Add keyframes to the document
    addKeyframes();
    
    // Initialize theme
    initTheme();
    
    // Set up event listeners
    setupEventListeners();
    
    // Load initial batch of cards
    loadMoreCards();
}

/**
 * Add animation keyframes to the document
 */
function addKeyframes() {
    const style = document.createElement('style');
    style.textContent = CONFIG.keyframes;
    document.head.appendChild(style);
}

/**
 * Initialize theme functionality
 */
function initTheme() {
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Set initial theme
    const currentTheme = localStorage.getItem(CONFIG.theme.storageKey) || 
                        (prefersDarkScheme.matches ? CONFIG.theme.dark : CONFIG.theme.light);
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Toggle theme on button click
    if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Watch for system theme changes
    prefersDarkScheme.addListener((e) => {
        if (!localStorage.getItem(CONFIG.theme.storageKey)) {
            document.documentElement.setAttribute('data-theme', 
                e.matches ? CONFIG.theme.dark : CONFIG.theme.light);
        }
    });
}

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === CONFIG.theme.dark ? CONFIG.theme.light : CONFIG.theme.dark;
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem(CONFIG.theme.storageKey, newTheme);
}

/**
 * Set up event listeners
 */
function setupEventListeners() {
    // Infinite scroll
    window.addEventListener('scroll', debounce(handleScroll, 100));
    
    // Filter buttons
    elements.filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            applyFilter(filter);
        });
    });
}

/**
 * Handle scroll events for infinite scrolling
 */
function handleScroll() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    
    if (scrollTop + clientHeight >= scrollHeight - CONFIG.scrollThreshold) {
        loadMoreCards();
    }
}

/**
 * Apply filter to the cards
 * @param {string} filter - The filter to apply
 */
function applyFilter(filter) {
    if (!elements.container) return;
    
    const cards = elements.container.querySelectorAll('.card');
    
    cards.forEach(card => {
        const type = card.dataset.type;
        if (filter === 'all' || type === filter) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

/**
 * Get a random text effect
 * @returns {Object} - The selected text effect
 */
function getTextEffect() {
    // If we've used all effects, reset the available effects
    if (state.availableEffects.length === 0) {
        state.availableEffects = [...state.usedEffects];
        state.usedEffects = [];
    }
    
    // Get a random effect from available effects
    const randomIndex = Math.floor(Math.random() * state.availableEffects.length);
    const effect = state.availableEffects[randomIndex];
    
    // Move the effect from available to used
    state.availableEffects.splice(randomIndex, 1);
    state.usedEffects.push(effect);
    
    return effect;
}

/**
 * Create a card element with text effect
 * @param {number} index - The index of the card
 * @returns {HTMLElement} - The created card element
 */
function createCard(index) {
    const effect = getTextEffect();
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.type = effect.type.toLowerCase();
    
    const cardContent = `
        <div class="card-inner">
            <h3 class="effect-name">${effect.name}</h3>
            <div class="effect-preview" style="${effect.css}">
                Text Effect
            </div>
            <div class="card-actions">
                <button class="copy-btn" data-css="${effect.css.replace(/`/g, '\\`')}">
                    Copy CSS
                </button>
            </div>
        </div>
    `;
    
    card.innerHTML = cardContent;
    
    // Add click event to copy button
    const copyBtn = card.querySelector('.copy-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const css = copyBtn.getAttribute('data-css').replace(/\\n/g, '\n');
            copyToClipboard(css);
        });
    }
    
    return card;
}

/**
 * Copy text to clipboard
 * @param {string} text - The text to copy
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => showNotification('CSS copied to clipboard!'))
        .catch(err => {
            console.error('Failed to copy text: ', err);
            showNotification('Failed to copy CSS', true);
        });
}

/**
 * Show a notification
 * @param {string} message - The message to display
 * @param {boolean} isError - Whether the notification is an error
 */
function showNotification(message, isError = false) {
    const notification = document.createElement('div');
    notification.className = `notification ${isError ? 'error' : 'success'}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after delay
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Load more cards with staggered animations
 */
function loadMoreCards() {
    if (state.isLoading || !state.hasMore || !elements.container) return;
    
    state.isLoading = true;
    
    // Show loading indicator
    if (elements.loadingIndicator) {
        elements.loadingIndicator.style.display = 'block';
    }
    
    // Calculate number of cards to load
    const remainingCards = CONFIG.totalCards - state.loadedCards;
    const cardsToLoad = Math.min(CONFIG.batchSize, remainingCards);
    
    if (cardsToLoad <= 0) {
        state.hasMore = false;
        if (elements.loadingIndicator) {
            elements.loadingIndicator.style.display = 'none';
        }
        return;
    }
    
    // Load cards with staggered delay
    for (let i = 0; i < cardsToLoad; i++) {
        setTimeout(() => {
            const card = createCard(state.loadedCards + i);
            elements.container.appendChild(card);
            
            // Add fade-in animation
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
            
            // Update state after last card
            if (i === cardsToLoad - 1) {
                state.loadedCards += cardsToLoad;
                state.isLoading = false;
                
                if (elements.loadingIndicator) {
                    elements.loadingIndicator.style.display = 'none';
                }
                
                // Check if we've loaded all cards
                if (state.loadedCards >= CONFIG.totalCards) {
                    state.hasMore = false;
                }
            }
        }, i * 100); // Stagger the loading of cards
    }
}

/**
 * Debounce function to limit how often a function can be called
 * @param {Function} func - The function to debounce
 * @param {number} wait - The time to wait in milliseconds
 * @returns {Function} - The debounced function
 */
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

// Initialize the application when the DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
