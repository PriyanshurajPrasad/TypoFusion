// Text Effect Showcase
// Configuration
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
        {
            name: 'Silver Foil',
            type: 'Metallic',
            css: `
                background: linear-gradient(135deg, #e2e2e2 0%, #dbdbdb 50%, #d1d1d1 51%, #fefefe 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-shadow: 0 1px 1px rgba(0,0,0,0.3);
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
        {
            name: 'Neon Green',
            type: 'Neon',
            css: `
                color: #39ff14;
                text-shadow: 0 0 5px #39ff14, 0 0 10px #39ff14, 0 0 20px #39ff14, 0 0 40px #2ecc71;
                animation: neon-pulse 1.5s infinite alternate;
            `
        },
        
        // Add more effects here...
        
    ],
    
    // Animation keyframes as a separate property
    keyframes: `
        @keyframes neon-pulse {
            from { text-shadow: 0 0 5px currentColor, 0 0 10px currentColor; }
            to { text-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor; }
        }
        
        @keyframes electric {
            0% { text-shadow: 0 0 5px #00f7ff, 0 0 10px #00f7ff; }
            50% { text-shadow: 0 0 10px #00f7ff, 0 0 20px #00f7ff, 0 0 30px #00f7ff; }
            100% { text-shadow: 0 0 5px #00f7ff, 0 0 10px #00f7ff; }
        }
    `
};

// Add keyframes to the document
const addKeyframes = () => {
    const style = document.createElement('style');
    style.textContent = CONFIG.keyframes;
    document.head.appendChild(style);
};

// Initialize the application
const init = () => {
    addKeyframes();
};

// Start the application when the DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// State
let state = {
    loadedCards: 0,
    isLoading: false,
    hasMore: true
};

// Track used effects and available effects
let availableEffects = [...CONFIG.textEffects];
let usedEffects = [];

// Get a random text effect
const getTextEffect = () => {
    if (availableEffects.length === 0) {
        availableEffects = [...CONFIG.textEffects];
        usedEffects = [];
    }
    
    const randomIndex = Math.floor(Math.random() * availableEffects.length);
    const effect = availableEffects[randomIndex];
    
    // Move the effect to used effects
    availableEffects.splice(randomIndex, 1);
    usedEffects.push(effect);
    
    return effect;
};

// Creates a card element with the specified text effect
const createCard = (index) => {
    const effect = getTextEffect();
    const card = document.createElement('div');
    card.className = 'card';
    
    const content = document.createElement('div');
    content.className = 'card-content';
    content.style.cssText = effect.css;
    content.textContent = 'Hello';
    
    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = effect.name;
    
    card.appendChild(content);
    card.appendChild(title);
    
    return card;
};

// Loads more cards into the container
const loadMoreCards = () => {
    if (state.isLoading || !state.hasMore) return;
    
    state.isLoading = true;
    const container = document.getElementById('cards-container');
    const fragment = document.createDocumentFragment();
    
    const start = state.loadedCards;
    const end = Math.min(start + CONFIG.batchSize, CONFIG.totalCards);
    
    for (let i = start; i < end; i++) {
        fragment.appendChild(createCard(i));
    }
    
    container.appendChild(fragment);
    state.loadedCards = end;
    state.hasMore = state.loadedCards < CONFIG.totalCards;
    state.isLoading = false;
};

// Handles scroll events for infinite scrolling
const handleScroll = () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    
    if (scrollTop + clientHeight >= scrollHeight - CONFIG.scrollThreshold) {
        loadMoreCards();
    }
};

// Handle window resize
const handleResize = () => {
    // Handle window resize if needed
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
    loadMoreCards();
    
    // Add event listeners
    window.addEventListener('scroll', debounce(handleScroll, 100));
    window.addEventListener('resize', debounce(handleResize, 100));
};

// Initialize the application when the DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}
