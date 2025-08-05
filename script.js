// Navigation and Screen Management
function navigateTo(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        
        // Add entrance animation
        targetScreen.style.animation = 'slideRight 0.3s ease-out';
        setTimeout(() => {
            targetScreen.style.animation = '';
        }, 300);
    }
}

// Modal Management
function openChargingModal() {
    const modal = document.getElementById('charging-modal');
    modal.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeChargingModal() {
    const modal = document.getElementById('charging-modal');
    modal.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// Recent Trip Functionality
function fillRecentTrip(start, destination) {
    document.getElementById('start-location').value = start;
    document.getElementById('destination').value = destination;
    
    // Add visual feedback
    const startInput = document.getElementById('start-location');
    const destInput = document.getElementById('destination');
    
    startInput.style.backgroundColor = '#E8F5E8';
    destInput.style.backgroundColor = '#E8F5E8';
    
    setTimeout(() => {
        startInput.style.backgroundColor = '';
        destInput.style.backgroundColor = '';
    }, 1000);
}

// Route Selection
function selectRoute(routeCard) {
    // Remove selection from all cards
    const allCards = document.querySelectorAll('.route-card');
    allCards.forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selection to clicked card
    routeCard.classList.add('selected');
    
    // Add visual feedback
    routeCard.style.transform = 'scale(0.98)';
    setTimeout(() => {
        routeCard.style.transform = '';
    }, 150);
}

// Add to Route Functionality
function addToRoute() {
    // Show success feedback
    const button = event.target;
    const originalText = button.textContent;
    
    button.textContent = 'Added to Route!';
    button.style.backgroundColor = '#4CAF50';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
        closeChargingModal();
    }, 1500);
}

// Input Field Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add focus effects to input fields
    const inputFields = document.querySelectorAll('.input-field');
    inputFields.forEach(field => {
        const input = field.querySelector('input, select');
        if (input) {
            input.addEventListener('focus', () => {
                field.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', () => {
                field.style.transform = 'scale(1)';
            });
        }
    });
    
    // Add loading states to buttons
    const primaryButtons = document.querySelectorAll('.btn-primary');
    primaryButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Don't add loading to modal buttons
            if (button.closest('.modal')) return;
            
            const originalText = button.textContent;
            button.textContent = 'Loading...';
            button.classList.add('loading');
            
            // Simulate loading
            setTimeout(() => {
                button.textContent = originalText;
                button.classList.remove('loading');
            }, 1000);
        });
    });
    
    // Add card hover effects
    const cards = document.querySelectorAll('.trip-card, .charging-card, .route-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Close modal when clicking outside
    const modal = document.getElementById('charging-modal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeChargingModal();
        }
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeChargingModal();
        }
    });
});

// Battery Status Simulation
function updateBatteryStatus() {
    const batteryIcon = document.querySelector('.battery-info i');
    const batteryText = document.querySelector('.battery-info span');
    
    // Simulate battery drain
    let batteryLevel = 85;
    const interval = setInterval(() => {
        batteryLevel -= 0.1;
        
        if (batteryLevel <= 0) {
            clearInterval(interval);
            batteryLevel = 0;
        }
        
        // Update icon
        if (batteryLevel > 80) {
            batteryIcon.className = 'fas fa-battery-full';
        } else if (batteryLevel > 60) {
            batteryIcon.className = 'fas fa-battery-three-quarters';
        } else if (batteryLevel > 40) {
            batteryIcon.className = 'fas fa-battery-half';
        } else if (batteryLevel > 20) {
            batteryIcon.className = 'fas fa-battery-quarter';
        } else {
            batteryIcon.className = 'fas fa-battery-empty';
        }
        
        // Update text
        batteryText.textContent = `${Math.round(batteryLevel)}% • Next: Tesla SC`;
        
        // Warning for low battery
        if (batteryLevel < 20) {
            batteryIcon.style.color = '#F44336';
        } else {
            batteryIcon.style.color = '#00C853';
        }
    }, 5000); // Update every 5 seconds
}

// Navigation Simulation
function simulateNavigation() {
    const directions = [
        'Turn right in 500 ft onto Main Street',
        'Continue straight for 2.3 miles',
        'Turn left in 0.8 miles onto Oak Avenue',
        'Take the exit toward Downtown',
        'Merge onto Highway 101',
        'Exit in 1.2 miles toward Charging Station'
    ];
    
    const directionCard = document.querySelector('.direction-card h3');
    const directionSubtext = document.querySelector('.direction-card p');
    
    let currentDirection = 0;
    
    const interval = setInterval(() => {
        const direction = directions[currentDirection];
        const parts = direction.split(' onto ');
        
        directionCard.textContent = parts[0];
        directionSubtext.textContent = parts[1] || '';
        
        currentDirection = (currentDirection + 1) % directions.length;
    }, 8000); // Change direction every 8 seconds
}

// Start navigation simulation when entering live navigation
function startNavigationSimulation() {
    updateBatteryStatus();
    simulateNavigation();
}

// Enhanced Input Validation
function validateInputs() {
    const startLocation = document.getElementById('start-location').value;
    const destination = document.getElementById('destination').value;
    const vehicle = document.getElementById('vehicle-select').value;
    
    if (!startLocation || !destination) {
        showError('Please fill in both start location and destination');
        return false;
    }
    
    return true;
}

function showError(message) {
    // Create error notification
    const notification = document.createElement('div');
    notification.className = 'error-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #F44336;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 10000;
        animation: slideDown 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS for error notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Enhanced Button Click Handlers
document.addEventListener('DOMContentLoaded', function() {
    // Plan Route button with validation
    const planRouteBtn = document.querySelector('#start-screen .btn-primary');
    if (planRouteBtn) {
        planRouteBtn.addEventListener('click', function(e) {
            if (!validateInputs()) {
                e.preventDefault();
                return;
            }
        });
    }
    
    // Start Trip button
    const startTripBtn = document.querySelector('#trip-summary .btn-primary');
    if (startTripBtn) {
        startTripBtn.addEventListener('click', function() {
            startNavigationSimulation();
        });
    }
    
    // Pause/Resume functionality
    const pauseBtn = document.querySelector('.nav-controls .btn-secondary');
    if (pauseBtn) {
        pauseBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const text = this.querySelector('span');
            
            if (icon.classList.contains('fa-pause')) {
                icon.className = 'fas fa-play';
                text.textContent = 'Resume';
                this.style.backgroundColor = '#00C853';
                this.style.color = '#FFFFFF';
            } else {
                icon.className = 'fas fa-pause';
                text.textContent = 'Pause';
                this.style.backgroundColor = '#FFFFFF';
                this.style.color = '#00C853';
            }
        });
    }
    
    // End Trip confirmation
    const endTripBtn = document.querySelector('.nav-controls .btn-danger');
    if (endTripBtn) {
        endTripBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to end this trip?')) {
                navigateTo('start-screen');
            }
        });
    }
});

// Touch Gesture Support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        const currentScreen = document.querySelector('.screen.active');
        
        if (diff > 0) {
            // Swipe left - go forward
            if (currentScreen.id === 'start-screen') {
                navigateTo('trip-summary');
            } else if (currentScreen.id === 'trip-summary') {
                navigateTo('alternative-routes');
            }
        } else {
            // Swipe right - go back
            if (currentScreen.id === 'trip-summary') {
                navigateTo('start-screen');
            } else if (currentScreen.id === 'alternative-routes') {
                navigateTo('trip-summary');
            }
        }
    }
}

// Performance Optimization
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

// Optimize input handling
const debouncedInput = debounce(function(input) {
    // Simulate autocomplete
    console.log('Searching for:', input.value);
}, 300);

document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="text"]');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            debouncedInput(this);
        });
    });
}); 