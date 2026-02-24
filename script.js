/**
 * Fake News Detection System - JavaScript
 * Frontend prototype with simulated predictions
 */

// ============================================
// DOM Element References
// ============================================
const newsInput = document.getElementById('news-input');
const predictBtn = document.getElementById('predict-btn');
const loadingSection = document.getElementById('loading-section');
const resultsSection = document.getElementById('results-section');
const finalPrediction = document.getElementById('final-prediction');
const predictionValue = document.getElementById('prediction-value');
const svmResult = document.getElementById('svm-result');
const rnnResult = document.getElementById('rnn-result');
const votingResult = document.getElementById('voting-result');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// ============================================
// Utility Functions
// ============================================

/**
 * Shows an element by removing the 'hidden' class
 * @param {HTMLElement} element - The element to show
 */
function showElement(element) {
    element.classList.remove('hidden');
}

/**
 * Hides an element by adding the 'hidden' class
 * @param {HTMLElement} element - The element to hide
 */
function hideElement(element) {
    element.classList.add('hidden');
}

/**
 * Generates a random prediction (0 for Fake, 1 for Real)
 * @returns {number} - 0 (Fake) or 1 (Real)
 */
function getRandomPrediction() {
    return Math.random() > 0.5 ? 1 : 0;
}

/**
 * Converts prediction number to label string
 * @param {number} prediction - 0 or 1
 * @returns {string} - "Fake" or "Real"
 */
function getPredictionLabel(prediction) {
    return prediction === 0 ? 'Fake' : 'Real';
}

/**
 * Applies styling classes based on prediction result
 * @param {HTMLElement} element - The element to style
 * @param {number} prediction - 0 (Fake) or 1 (Real)
 */
function applyResultStyling(element, prediction) {
    // Remove existing classes
    element.classList.remove('fake', 'real');
    // Add appropriate class
    element.classList.add(prediction === 0 ? 'fake' : 'real');
}

/**
 * Displays an error message to the user
 * @param {string} message - The error message to display
 */
function showError(message) {
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(239, 68, 68, 0.9);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 2000;
        animation: slideDown 0.3s ease;
    `;
    errorDiv.textContent = message;
    
    document.body.appendChild(errorDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        errorDiv.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => errorDiv.remove(), 300);
    }, 3000);
}

// ============================================
// Prediction Logic
// ============================================

/**
 * Simulates the prediction process using SVM and RNN models
 * Uses Majority Voting for final decision
 * @returns {Object} - Prediction results from both models and final decision
 */
function simulatePrediction() {
    // Get predictions from both models
    const svmPrediction = getRandomPrediction();
    const rnnPrediction = getRandomPrediction();
    
    // Majority Voting: if both agree, use that; otherwise randomly choose
    // (In a real system, this would use confidence scores)
    let finalDecision;
    if (svmPrediction === rnnPrediction) {
        finalDecision = svmPrediction;
    } else {
        // When models disagree, randomly select one (simulating confidence-based selection)
        finalDecision = Math.random() > 0.5 ? svmPrediction : rnnPrediction;
    }
    
    return {
        svm: svmPrediction,
        rnn: rnnPrediction,
        final: finalDecision
    };
}

/**
 * Updates the UI with prediction results
 * @param {Object} results - Object containing svm, rnn, and final predictions
 */
function displayResults(results) {
    // Update SVM result
    svmResult.textContent = getPredictionLabel(results.svm);
    applyResultStyling(svmResult, results.svm);
    
    // Update RNN result
    rnnResult.textContent = getPredictionLabel(results.rnn);
    applyResultStyling(rnnResult, results.rnn);
    
    // Update Voting result
    votingResult.textContent = getPredictionLabel(results.final);
    applyResultStyling(votingResult, results.final);
    
    // Update final prediction display
    predictionValue.textContent = getPredictionLabel(results.final);
    applyResultStyling(finalPrediction, results.final);
    
    // Show results section
    hideElement(loadingSection);
    showElement(resultsSection);
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Main prediction handler
 * Validates input and triggers the prediction simulation
 */
function handlePrediction() {
    // Get input text
    const text = newsInput.value.trim();
    
    // Validate input
    if (!text) {
        showError('Please enter a news article to analyze.');
        newsInput.focus();
        return;
    }
    
    // Minimum length check
    if (text.length < 20) {
        showError('Please enter at least 20 characters for accurate analysis.');
        newsInput.focus();
        return;
    }
    
    // Hide previous results if any
    hideElement(resultsSection);
    
    // Show loading animation
    showElement(loadingSection);
    
    // Disable button during processing
    predictBtn.disabled = true;
    predictBtn.style.opacity = '0.7';
    predictBtn.textContent = 'Analyzing...';
    
    // Simulate processing delay (2 seconds)
    setTimeout(() => {
        // Run prediction simulation
        const results = simulatePrediction();
        
        // Display results
        displayResults(results);
        
        // Re-enable button
        predictBtn.disabled = false;
        predictBtn.style.opacity = '1';
        predictBtn.innerHTML = `
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
            </svg>
            Analyze News
        `;
    }, 2000);
}

// ============================================
// Event Listeners
// ============================================

// Predict button click event
predictBtn.addEventListener('click', handlePrediction);

// Allow Ctrl+Enter or Cmd+Enter to submit
newsInput.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        handlePrediction();
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
    }
});

// ============================================
// Smooth Scroll for Navigation Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Add CSS animations dynamically
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Console Welcome Message
// ============================================
console.log('%c🔍 Fake News Detection System', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cFrontend Prototype Ready', 'color: #06b6d4; font-size: 14px;');
console.log('%cThis is a demo version. Backend integration with Flask and ML models coming soon!', 'color: #94a3b8; font-size: 12px;');
