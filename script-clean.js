// Text Effect Showcase Configuration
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
        // Add more effects as needed...
    ],
    keyframes: `
        @keyframes neon-pulse {
            from { text-shadow: 0 0 5px currentColor, 0 0 10px currentColor; }
            to { text-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor; }
        }
        @keyframes gradient {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }
    `
};

// State management
let state = {
    loadedCards: 0,
    isLoading: false,
    hasMore: true
};

// Track used effects and available effects
let availableEffects = [...CONFIG.textEffects];
let usedEffects = [];

// Add keyframes to the document
const addKeyframes = () => {
    const style = document.createElement('style');
    style.textContent = CONFIG.keyframes;
    document.head.appendChild(style);
};

// Theme Management
const initTheme = () => {
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Set initial theme
    const currentTheme = localStorage.getItem(CONFIG.theme.storageKey) || 
                        (prefersDarkScheme.matches ? CONFIG.theme.dark : CONFIG.theme.light);
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === CONFIG.theme.dark ? CONFIG.theme.light : CONFIG.theme.dark;
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem(CONFIG.theme.storageKey, newTheme);
        });
    }
    
    return { toggleTheme: () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === CONFIG.theme.dark ? CONFIG.theme.light : CONFIG.theme.dark;
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem(CONFIG.theme.storageKey, newTheme);
    }};
};

// Show notification
const showNotification = (message, isError = false) => {
    const notification = document.createElement('div');
    notification.className = `notification ${isError ? 'error' : 'success'}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after delay
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
};

// Get a random text effect
const getTextEffect = () => {
    // If we've used all effects, reset the available effects
    if (availableEffects.length === 0) {
        availableEffects = [...CONFIG.textEffects];
        usedEffects = [];
    }
    
    // Get a random effect from available effects
    const randomIndex = Math.floor(Math.random() * availableEffects.length);
    const effect = availableEffects[randomIndex];
    
    // Move the effect from available to used
    availableEffects.splice(randomIndex, 1);
    usedEffects.push(effect);
    
    return effect;
};

// Create a card element with text effect
const createCard = (index) => {
    const effect = getTextEffect();
    const card = document.createElement('div');
    card.className = 'card';
    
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
            navigator.clipboard.writeText(css).then(() => {
                showNotification('CSS copied to clipboard!');
            }).catch(err => {
                console.error('Failed to copy text: ', err);
                showNotification('Failed to copy CSS', true);
            });
        });
    }
    
    return card;
};

// Load more cards with staggered animations
const loadMoreCards = () => {
    if (state.isLoading || !state.hasMore) return;
    
    state.isLoading = true;
    const container = document.querySelector('.cards-container');
    const loadingIndicator = document.querySelector('.loading-indicator');
    
    if (!container) return;
    
    // Show loading indicator
    if (loadingIndicator) {
        loadingIndicator.style.display = 'block';
    }
    
    // Calculate number of cards to load
    const remainingCards = CONFIG.totalCards - state.loadedCards;
    const cardsToLoad = Math.min(CONFIG.batchSize, remainingCards);
    
    if (cardsToLoad <= 0) {
        state.hasMore = false;
        if (loadingIndicator) {
            loadingIndicator.style.display = 'none';
        }
        return;
    }
    
    // Load cards with staggered delay
    for (let i = 0; i < cardsToLoad; i++) {
        setTimeout(() => {
            const card = createCard(state.loadedCards + i);
            container.appendChild(card);
            
            // Add fade-in animation
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
            
            // Update state after last card
            if (i === cardsToLoad - 1) {
                state.loadedCards += cardsToLoad;
                state.isLoading = false;
                
                if (loadingIndicator) {
                    loadingIndicator.style.display = 'none';
                }
                
                // Check if we've loaded all cards
                if (state.loadedCards >= CONFIG.totalCards) {
                    state.hasMore = false;
                }
            }
        }, i * 100); // Stagger the loading of cards
    }
};

// Handle scroll events for infinite scrolling
const handleScroll = () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    
    if (scrollTop + clientHeight >= scrollHeight - CONFIG.scrollThreshold) {
        loadMoreCards();
    }
};

// Debounce function to limit how often a function can be called
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Initialize the page
const initPage = () => {
    // Add keyframes to the document
    addKeyframes();
    
    // Initialize theme
    initTheme();
    
    // Set up event listeners
    window.addEventListener('scroll', debounce(handleScroll, 100));
    window.addEventListener('resize', debounce(handleScroll, 100));
    
    // Set up filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            console.log('Filter clicked:', filter);
            // Add filter functionality here
        });
    });
    
    // Load initial batch of cards
    loadMoreCards();
};

// Initialize the application when the DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}

