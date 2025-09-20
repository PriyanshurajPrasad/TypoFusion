// Text Effect Showcase - Working Version

// Wait for the DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

function initApp() {
    // Initialize the application
    const app = new TextEffectApp();
    app.init();
}

class TextEffectApp {
    constructor() {
        this.config = {
            totalCards: 150,
            batchSize: 15,
            loadingDelay: 100,
            scrollThreshold: 200,
            theme: {
                light: 'light',
                dark: 'dark',
                storageKey: 'dark-theme-preference'
            },
            textEffects: (() => {
                const effects = [];
                const colors = [
                    '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff',
                    '#ff8000', '#ff0080', '#8000ff', '#00ff80', '#80ff00', '#0080ff',
                    '#ff4000', '#ff0040', '#4000ff', '#00ff40', '#40ff00', '#0040ff',
                    '#ff8080', '#80ff80', '#8080ff', '#ffff80', '#ff80ff', '#80ffff'
                ];

                // Generate gradient effects
                for (let i = 0; i < 30; i++) {
                    const color1 = colors[Math.floor(Math.random() * colors.length)];
                    const color2 = colors[Math.floor(Math.random() * colors.length)];
                    const color3 = colors[Math.floor(Math.random() * colors.length)];
                    const angle = Math.floor(Math.random() * 360);
                    const name = `Gradient ${i + 1}`;
                    
                    effects.push({
                        name: name,
                        type: 'Gradient',
                        css: `
                            background: linear-gradient(${angle}deg, ${color1}, ${color2}, ${color3});
                            -webkit-background-clip: text;
                            -webkit-text-fill-color: transparent;
                            background-size: 200% 200%;
                            animation: gradient 8s ease infinite;
                        `
                    });
                }

                // Generate neon effects
                for (let i = 0; i < 20; i++) {
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    const blur = 5 + Math.random() * 10;
                    const spread = 5 + Math.random() * 15;
                    const name = `Neon ${i + 1}`;
                    
                    effects.push({
                        name: name,
                        type: 'Neon',
                        css: `
                            color: ${color};
                            text-shadow: 0 0 ${blur}px ${color}, 0 0 ${blur * 2}px ${color};
                            animation: neonPulse ${1 + Math.random() * 2}s infinite alternate;
                        `
                    });
                }

                // Generate 3D effects
                for (let i = 0; i < 20; i++) {
                    const color = `hsl(${Math.random() * 360}, 100%, 70%)`;
                    const depth = 2 + Math.floor(Math.random() * 5);
                    let shadow = '';
                    
                    for (let j = 1; j <= depth; j++) {
                        const offset = j * 1;
                        const blur = j * 2;
                        const opacity = 1 - (j / (depth + 1));
                        shadow += `${offset}px ${offset}px ${blur}px rgba(0,0,0,${opacity})`;
                        if (j < depth) shadow += ', ';
                    }
                    
                    effects.push({
                        name: `3D Effect ${i + 1}`,
                        type: '3D',
                        css: `
                            color: ${color};
                            text-shadow: ${shadow};
                            transform: rotateX(${Math.random() * 30 - 15}deg) rotateY(${Math.random() * 30 - 15}deg);
                        `
                    });
                }

                // Generate outline effects
                for (let i = 0; i < 15; i++) {
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    const width = 1 + Math.random() * 3;
                    
                    effects.push({
                        name: `Outline ${i + 1}`,
                        type: 'Outline',
                        css: `
                            color: transparent;
                            -webkit-text-stroke: ${width}px ${color};
                            text-shadow: none;
                        `
                    });
                }

                // Generate animated text effects
                for (let i = 0; i < 30; i++) {
                    const color1 = colors[Math.floor(Math.random() * colors.length)];
                    const color2 = colors[Math.floor(Math.random() * colors.length)];
                    const duration = 5 + Math.random() * 10;
                    const name = `Animated ${i + 1}`;
                    
                    effects.push({
                        name: name,
                        type: 'Animated',
                        css: `
                            background: linear-gradient(90deg, ${color1}, ${color2});
                            -webkit-background-clip: text;
                            -webkit-text-fill-color: transparent;
                            background-size: 200% 200%;
                            animation: gradient ${duration}s ease infinite;
                        `
                    });
                }

                // Generate glow effects
                for (let i = 0; i < 15; i++) {
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    const blur = 5 + Math.random() * 15;
                    
                    effects.push({
                        name: `Glow ${i + 1}`,
                        type: 'Glow',
                        css: `
                            color: ${color};
                            text-shadow: 0 0 ${blur}px ${color};
                        `
                    });
                }

                // Generate vintage/retro effects
                for (let i = 0; i < 20; i++) {
                    const color1 = `hsl(${Math.random() * 60 + 0}, 100%, 70%)`;
                    const color2 = `hsl(${Math.random() * 60 + 0}, 100%, 50%)`;
                    const angle = Math.random() * 360;
                    
                    effects.push({
                        name: `Vintage ${i + 1}`,
                        type: 'Vintage',
                        css: `
                            color: ${color1};
                            text-shadow: 3px 3px 0px ${color2}, 5px 5px 0px ${color1};
                            transform: rotate(${Math.random() * 10 - 5}deg);
                        `
                    });
                }

                // Shuffle all effects for better distribution
                return effects.sort(() => Math.random() - 0.5);
            })(),
            keyframes: `
                @keyframes neonPulse {
                    from { text-shadow: 0 0 5px currentColor, 0 0 10px currentColor; }
                    to { text-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor; }
                }
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 100% 50%; }
                }
                @keyframes glitch {
                    0% { text-shadow: 0.05em 0 0 #ff00c1, -0.03em -0.04em 0 #00f9fe; }
                    15% { text-shadow: 0.05em 0 0 #ff00c1, -0.03em -0.04em 0 #00f9fe; }
                    16% { text-shadow: -0.05em -0.025em 0 #ff00c1, 0.025em 0.035em 0 #00f9fe; }
                    49% { text-shadow: -0.05em -0.025em 0 #ff00c1, 0.025em 0.035em 0 #00f9fe; }
                    50% { text-shadow: 0.05em 0.035em 0 #ff00c1, 0.03em 0 0 #00f9fe; }
                    99% { text-shadow: 0.05em 0.035em 0 #ff00c1, 0.03em 0 0 #00f9fe; }
                    100% { text-shadow: -0.05em 0 0 #ff00c1, -0.025em -0.04em 0 #00f9fe; }
                }
                @keyframes fire {
                    0% { filter: drop-shadow(0 0 10px #ff0058); }
                    100% { filter: drop-shadow(0 0 20px #ff8a00); }
                }
                @keyframes underwater {
                    0%, 100% { transform: translateY(0) scale(1); opacity: 0.8; }
                    50% { transform: translateY(-5px) scale(1.02); opacity: 1; }
                }
                @keyframes neonGlow {
                    from { text-shadow: 0 0 10px #fff, 0 0 20px #fff, 0 0 30px #e60073, 0 0 40px #e60073; }
                    to { text-shadow: 0 0 20px #fff, 0 0 30px #ff4da6, 0 0 40px #ff4da6, 0 0 50px #ff4da6, 0 0 60px #ff4da6; }
                }
                @keyframes holographic {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                @keyframes rainbow {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }`
        };

        this.state = {
            loadedCards: 0,
            isLoading: false,
            hasMore: true
        };

        this.availableEffects = [];
        this.usedEffects = [];
        
        // Bind methods
        this.init = this.init.bind(this);
        this.loadMoreCards = this.loadMoreCards.bind(this);
        this.handleScroll = this.handleScroll.bind(this);
        this.copyToClipboard = this.copyToClipboard.bind(this);
        this.updateStyleCount = this.updateStyleCount.bind(this);
        this.setupCopyButton = this.setupCopyButton.bind(this);
        this.setupThemeToggle = this.setupThemeToggle.bind(this);
    }

    init() {
        console.log('Initializing TextEffectApp...');
        
        // Add keyframes to document
        this.addKeyframes();
        
        // Initialize available effects - make a deep copy of the effects
        this.availableEffects = JSON.parse(JSON.stringify(this.config.textEffects));
        
        // Shuffle the available effects for more randomness
        this.availableEffects = this.shuffleArray([...this.availableEffects]);
        
        // Reset used effects
        this.usedEffects = [];
        
        // Load initial batch of cards
        this.loadMoreCards();
        
        // Add scroll event listener with debounce
        const debouncedScroll = this.debounce(() => this.handleScroll(), 100);
        window.addEventListener('scroll', debouncedScroll);
        
        // Set up theme toggle
        this.setupThemeToggle();
        
        // Set up copy all button
        this.setupCopyButton();
        
        // Initial style count update
        this.updateStyleCount();
        
        // Add window resize handler for responsive adjustments
        window.addEventListener('resize', this.debounce(() => {
            // You can add responsive adjustments here if needed
        }, 250));
    }

    addKeyframes() {
        // Check if keyframes already exist
        if (document.getElementById('text-effect-keyframes')) return;
        
        const style = document.createElement('style');
        style.id = 'text-effect-keyframes';
        style.textContent = this.config.keyframes;
        document.head.appendChild(style);
    }

    getTextEffect(index) {
        // If we have enough effects, use the one at the current index (modulo the number of effects)
        if (this.config.textEffects.length > 0) {
            const effectIndex = index % this.config.textEffects.length;
            return JSON.parse(JSON.stringify(this.config.textEffects[effectIndex]));
        }
        
        // Fallback in case no effects are defined
        console.error('No text effects available');
        return {
            name: 'Default',
            type: 'Default',
            css: 'color: #ffffff;'
        };
    }

    createCard(index) {
        const effect = this.getTextEffect(index);
        const card = document.createElement('div');
        card.className = 'card bg-dark-lighter p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1';
        
        const content = document.createElement('div');
        content.className = 'card-content text-4xl font-bold text-center mb-4 h-20 flex items-center justify-center';
        content.style.cssText = effect.css;
        content.textContent = 'Hello';
        
        const title = document.createElement('div');
        title.className = 'card-title text-sm text-gray-400 text-center mt-2';
        title.textContent = effect.name;
        
        const copyBtn = document.createElement('button');
        copyBtn.className = 'group relative mt-3 w-full flex items-center justify-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200';
        copyBtn.innerHTML = `
            <span class="relative z-10 flex items-center">
                <svg class="w-4 h-4 mr-1.5 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                </svg>
                <span class="copy-text">Copy CSS</span>
            </span>
            <span class="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
            <span class="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 rounded-lg opacity-0 group-active:opacity-100 group-hover:opacity-0 transition-opacity duration-200"></span>
            <span class="absolute inset-0.5 bg-dark-lighter rounded-md group-hover:bg-opacity-0 transition-all duration-200"></span>
        `;
        
        // Add tooltip
        const tooltip = document.createElement('div');
        tooltip.className = 'invisible absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs font-medium px-2.5 py-1.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:visible transition-all duration-200';
        tooltip.textContent = 'Click to copy CSS';
        copyBtn.appendChild(tooltip);
        
        // Add click handler with visual feedback
        copyBtn.onclick = (e) => {
            e.stopPropagation();
            this.copyToClipboard(effect.css, `${effect.name} CSS copied!`);
            
            // Visual feedback
            const icon = copyBtn.querySelector('svg');
            const copyText = copyBtn.querySelector('.copy-text');
            const originalText = copyText.textContent;
            
            // Change to success state
            copyBtn.classList.add('text-green-400');
            icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>';
            copyText.textContent = 'Copied!';
            tooltip.textContent = 'Copied to clipboard!';
            
            // Reset after delay
            setTimeout(() => {
                copyBtn.classList.remove('text-green-400');
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>';
                copyText.textContent = originalText;
                tooltip.textContent = 'Click to copy CSS';
            }, 2000);
        };
        
        card.appendChild(content);
        card.appendChild(title);
        card.appendChild(copyBtn);
        
        return card;
    }

    loadMoreCards() {
        if (this.state.isLoading || !this.state.hasMore) return;
        
        this.state.isLoading = true;
        const container = document.getElementById('cardsContainer');
        const loadingIndicator = document.getElementById('loadingIndicator');
        
        if (!container) {
            console.error('Container element not found');
            return;
        }
        
        // Show loading indicator
        if (loadingIndicator) {
            loadingIndicator.classList.remove('hidden');
        }
        
        // Simulate loading delay
        setTimeout(() => {
            const fragment = document.createDocumentFragment();
            const start = this.state.loadedCards;
            const end = Math.min(start + this.config.batchSize, this.config.totalCards);
            
            for (let i = start; i < end; i++) {
                fragment.appendChild(this.createCard(i));
            }
            
            container.appendChild(fragment);
            this.state.loadedCards = end;
            this.state.hasMore = this.state.loadedCards < this.config.totalCards;
            this.state.isLoading = false;
            
            // Hide loading indicator
            if (loadingIndicator) {
                loadingIndicator.classList.add('hidden');
            }
            
            // Update style counter
            this.updateStyleCount();
        }, this.config.loadingDelay);
    }

    handleScroll() {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        
        if (scrollTop + clientHeight >= scrollHeight - this.config.scrollThreshold) {
            this.loadMoreCards();
        }
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;
        
        // Check for saved theme preference
        const savedTheme = localStorage.getItem(this.config.theme.storageKey);
        if (savedTheme === this.config.theme.light) {
            document.documentElement.classList.remove('dark');
        }
        
        themeToggle.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            const isDark = document.documentElement.classList.contains('dark');
            localStorage.setItem(this.config.theme.storageKey, isDark ? this.config.theme.dark : this.config.theme.light);
        });
    }

    setupCopyButton() {
        const copyAllBtn = document.getElementById('copyAllBtn');
        if (!copyAllBtn) return;
        
        copyAllBtn.addEventListener('click', () => {
            const allStyles = this.config.textEffects
                .map(effect => `/* ${effect.name} (${effect.type}) */\n${effect.css}\n`)
                .join('\n');
            
            this.copyToClipboard(allStyles, 'All styles copied to clipboard!');
        });
    }

    copyToClipboard(text, message = 'CSS copied to clipboard!') {
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification(message);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            this.showNotification('Failed to copy CSS');
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg transform transition-all duration-300 translate-y-2 opacity-0';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Trigger reflow
        void notification.offsetWidth;
        
        // Show notification
        notification.classList.remove('translate-y-2', 'opacity-0');
        notification.classList.add('translate-y-0', 'opacity-100');
        
        // Hide after 3 seconds
        setTimeout(() => {
            notification.classList.add('translate-y-2', 'opacity-0');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Utility method to shuffle an array
    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    // Debounce function to limit how often a function is called
    debounce(func, wait) {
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

    updateStyleCount() {
        const styleCount = document.getElementById('styleCount');
        if (styleCount) {
            styleCount.textContent = this.state.loadedCards;
        }
    }
}

script-working.js