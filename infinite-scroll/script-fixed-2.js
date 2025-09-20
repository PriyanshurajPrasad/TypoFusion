// Text Effect Showcase - Fixed Version
// Configuration

// Wait for the DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new TextEffectApp().init());
} else {
    new TextEffectApp().init();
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
                    name: 'Neon Glow',
                    type: 'Neon',
                    css: `
                        color: #00f3ff;
                        text-shadow: 0 0 5px #00f3ff, 0 0 10px #00f3ff, 0 0 20px #00f3ff, 0 0 40px #00a2ff;
                        animation: neonPulse 1.5s infinite alternate;
                    `
                },
                {
                    name: 'Gradient Text',
                    type: 'Gradient',
                    css: `
                        background: linear-gradient(90deg, #ff00cc, #3333ff, #00ccff, #ff00cc);
                        background-size: 300% auto;
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        animation: gradient 8s linear infinite;
                    `
                },
                {
                    name: 'Glitch Effect',
                    type: 'Glitch',
                    css: `
                        position: relative;
                        color: #fff;
                        text-shadow: 0.05em 0 0 #ff00c1, -0.03em -0.04em 0 #00f9fe;
                        animation: glitch 725ms infinite;
                    `
                }
            ],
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
            `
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
        this.handleResize = this.handleResize.bind(this);
        this.showNotification = this.showNotification.bind(this);
        this.copyToClipboard = this.copyToClipboard.bind(this);
        this.updateStyleCount = this.updateStyleCount.bind(this);
    }

    init() {
        // Add keyframes to document
        this.addKeyframes();
        
        // Initialize available effects
        this.availableEffects = [...this.config.textEffects];
        
        // Load initial batch of cards
        this.loadMoreCards();
        
        // Add scroll event listener
        window.addEventListener('scroll', this.handleScroll);
        
        // Add resize event listener
        window.addEventListener('resize', this.handleResize);
        
        // Set up theme toggle
        this.setupThemeToggle();
        
        // Set up copy all button
        this.setupCopyButton();
        
        // Initial style count update
        this.updateStyleCount();
    }

    addKeyframes() {
        // Check if keyframes already exist
        if (document.getElementById('text-effect-keyframes')) return;
        
        const style = document.createElement('style');
        style.id = 'text-effect-keyframes';
        style.textContent = this.config.keyframes;
        document.head.appendChild(style);
    }

    getTextEffect() {
        if (this.availableEffects.length === 0) {
            this.availableEffects = [...this.usedEffects];
            this.usedEffects = [];
        }
        
        const randomIndex = Math.floor(Math.random() * this.availableEffects.length);
        const effect = this.availableEffects[randomIndex];
        
        // Move the effect to used effects
        this.availableEffects.splice(randomIndex, 1);
        this.usedEffects.push(effect);
        
        return effect;
    }

    createCard(index) {
        const effect = this.getTextEffect();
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
        copyBtn.className = 'mt-3 text-xs bg-dark-lightest hover:bg-dark-lightest/80 text-gray-300 px-3 py-1 rounded-md transition-colors';
        copyBtn.textContent = 'Copy CSS';
        copyBtn.onclick = () => this.copyToClipboard(effect.css, effect.name);
        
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

    handleResize() {
        // Handle window resize if needed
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

    updateStyleCount() {
        const styleCount = document.getElementById('styleCount');
        if (styleCount) {
            styleCount.textContent = this.state.loadedCards;
        }
    }
}
