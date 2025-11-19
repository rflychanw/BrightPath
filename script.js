// ===========================
// BRIGHTPATH INTERACTIVE FEATURES
// ===========================

// Theme Toggle (Light/Dark Mode)
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Initialize theme from localStorage
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    html.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===========================
// MENTAL HEALTH TEST
// ===========================

const moodSlider = document.getElementById('moodSlider');
const sliderValue = document.getElementById('sliderValue');

moodSlider.addEventListener('input', (e) => {
    sliderValue.textContent = e.target.value;
});

function calculateMentalScore() {
    const score = parseInt(moodSlider.value);
    const resultCard = document.getElementById('resultCard');
    const resultContent = document.getElementById('resultContent');

    let assessment, suggestions, color;

    if (score <= 3) {
        assessment = 'Low Mood';
        suggestions = [
            '🧘 Try a 5-minute meditation session',
            '🚶 Go for a short walk in fresh air',
            '💬 Reach out to a trusted friend or family member',
            '📚 Read one of our wellness articles'
        ];
        color = '#FACC15';
    } else if (score <= 6) {
        assessment = 'Moderate Mood';
        suggestions = [
            '✍️ Journal your thoughts and feelings',
            '🎯 Set one small achievable goal for today',
            '🎵 Listen to uplifting music',
            '💪 Try some light exercise'
        ];
        color = '#68C7FF';
    } else {
        assessment = 'Good Mood';
        suggestions = [
            '🌟 Keep up the positive momentum!',
            '🤝 Share your positivity with others',
            '🎊 Celebrate your achievements',
            '📈 Track your progress over time'
        ];
        color = '#4ADE80';
    }

    resultContent.innerHTML = `
        <p style="font-size: 1.2rem; font-weight: 600; color: ${color};">Your Assessment: ${assessment}</p>
        <p style="margin-bottom: 1rem;">Based on your mood score, here are our suggestions:</p>
        <ul style="list-style: none; padding: 0;">
            ${suggestions.map(s => `<li style="padding: 0.5rem 0; font-size: 0.95rem;">${s}</li>`).join('')}
        </ul>
        <p style="margin-top: 1rem; font-size: 0.85rem; color: #718096;">
            💡 Remember: Your mental health is important. If you're struggling, consider speaking with a professional.
        </p>
    `;

    resultCard.style.display = 'block';
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ===========================
// ARTICLE FILTERING
// ===========================

function filterArticles(category) {
    const articles = document.querySelectorAll('.article-card');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Filter articles
    articles.forEach(article => {
        if (category === 'all' || article.getAttribute('data-category') === category) {
            article.style.display = 'block';
            setTimeout(() => {
                article.style.animation = 'slideIn 0.3s ease-out';
            }, 0);
        } else {
            article.style.display = 'none';
        }
    });
}

// ===========================
// CHATBOT FUNCTIONALITY
// ===========================

const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

// Sample responses from the chatbot
const botResponses = {
    hello: "Hi there! How can I help you today? 😊",
    mental: "I can help you with mental health resources, self-assessment tools, and wellness articles. What would you like to know?",
    job: "Looking for a job? I can help you find accessible job opportunities tailored to your needs.",
    stress: "Stress is common. Here are some quick tips: deep breathing exercises, taking breaks, and practicing mindfulness. Would you like more specific advice?",
    anxiety: "Anxiety can be challenging. Remember that it's normal, and there are many strategies to manage it. Our articles have great techniques!",
    depression: "If you're experiencing depression, please know you're not alone. Our platform provides support resources and professional consultation options.",
    course: "We offer various training courses to help you develop new skills and advance your career. Interested in any specific area?",
    certificate: "You can earn certificates by completing our courses. They're recognized by many employers and great for your resume!",
    community: "Our community is supportive and welcoming. You can share stories, ask questions, and find mentors there.",
    accessibility: "We have comprehensive accessibility features including high contrast mode, larger fonts, and text-to-speech. Check our accessibility settings!",
    default: "That's a great question! I'm here to help. Could you tell me more about what you'd like to know?"
};

function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();

    for (let key in botResponses) {
        if (message.includes(key)) {
            return botResponses[key];
        }
    }

    return botResponses.default;
}

function sendMessage() {
    const message = chatInput.value.trim();

    if (!message) return;

    // Add user message
    addMessage(message, 'user');

    // Clear input
    chatInput.value = '';

    // Simulate bot thinking
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, 'assistant');
    }, 500);
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `<p>${text}</p>`;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Allow Enter key to send message
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// ===========================
// ACCESSIBILITY FEATURES
// ===========================

function toggleHighContrast() {
    const body = document.body;
    const checkbox = document.getElementById('highContrast');

    if (checkbox.checked) {
        body.classList.add('high-contrast');
        localStorage.setItem('highContrast', 'true');
    } else {
        body.classList.remove('high-contrast');
        localStorage.setItem('highContrast', 'false');
    }
}

function toggleLargeFont() {
    const body = document.body;
    const checkbox = document.getElementById('largeFont');

    if (checkbox.checked) {
        body.classList.add('large-font');
        localStorage.setItem('largeFont', 'true');
    } else {
        body.classList.remove('large-font');
        localStorage.setItem('largeFont', 'false');
    }
}

function toggleTextToSpeech() {
    const checkbox = document.getElementById('textToSpeech');

    if (checkbox.checked) {
        enableTextToSpeech();
        localStorage.setItem('textToSpeech', 'true');
    } else {
        disableTextToSpeech();
        localStorage.setItem('textToSpeech', 'false');
    }
}

function toggleReduceMotion() {
    const body = document.body;
    const checkbox = document.getElementById('reduceMotion');

    if (checkbox.checked) {
        body.classList.add('reduce-motion');
        localStorage.setItem('reduceMotion', 'true');
    } else {
        body.classList.remove('reduce-motion');
        localStorage.setItem('reduceMotion', 'false');
    }
}

function enableTextToSpeech() {
    document.addEventListener('click', (e) => {
        const headings = e.target.closest('h1, h2, h3, h4, p, button');
        if (headings) {
            const text = headings.innerText;
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.rate = 0.9;
                window.speechSynthesis.speak(utterance);
            }
        }
    });
}

function disableTextToSpeech() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
}

// Load accessibility preferences on page load
window.addEventListener('load', () => {
    if (localStorage.getItem('highContrast') === 'true') {
        document.getElementById('highContrast').checked = true;
        toggleHighContrast();
    }

    if (localStorage.getItem('largeFont') === 'true') {
        document.getElementById('largeFont').checked = true;
        toggleLargeFont();
    }

    if (localStorage.getItem('textToSpeech') === 'true') {
        document.getElementById('textToSpeech').checked = true;
        toggleTextToSpeech();
    }

    if (localStorage.getItem('reduceMotion') === 'true') {
        document.getElementById('reduceMotion').checked = true;
        toggleReduceMotion();
    }
});

// ===========================
// FAQ TOGGLE
// ===========================

function toggleFAQ(button) {
    const answer = button.nextElementSibling;
    const icon = button.querySelector('.faq-icon');

    // Close all other FAQs
    document.querySelectorAll('.faq-answer').forEach(ans => {
        if (ans !== answer) {
            ans.style.display = 'none';
            ans.previousElementSibling.querySelector('.faq-icon').textContent = '+';
        }
    });

    // Toggle current FAQ
    if (answer.style.display === 'none' || answer.style.display === '') {
        answer.style.display = 'block';
        icon.textContent = '−';
    } else {
        answer.style.display = 'none';
        icon.textContent = '+';
    }
}

// ===========================
// FORM SUBMISSION
// ===========================

function handleContactSubmit(event) {
    event.preventDefault();

    // Show success message
    const form = event.target;
    const successMessage = document.createElement('div');
    successMessage.style.cssText = `
        padding: 1rem;
        background: #D6FFF6;
        color: #0059A8;
        border-radius: 8px;
        margin-top: 1rem;
        font-weight: 600;
        text-align: center;
    `;
    successMessage.textContent = '✅ Thank you for your message! We\'ll get back to you soon.';

    form.reset();
    form.parentElement.appendChild(successMessage);

    // Remove message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

// ===========================
// SMOOTH SCROLL NAVIGATION
// ===========================

function scrollToSection(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        navMenu.classList.remove('active');
    }
}

// ===========================
// LAZY LOADING & PERFORMANCE
// ===========================

// Intersection Observer for fade-in animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideIn 0.6s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards on page load
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.card, .pillar-card, .job-card, .article-card, .course-card').forEach(card => {
        observer.observe(card);
    });
});

// ===========================
// STATS COUNTER ANIMATION
// ===========================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Animate stats when they come into view
window.addEventListener('scroll', () => {
    const stats = document.querySelectorAll('.stat-card h3');
    let animated = false;

    stats.forEach(stat => {
        if (!animated && stat.getBoundingClientRect().top < window.innerHeight) {
            animated = true;
            const text = stat.textContent;
            const number = parseInt(text.replace(/\D/g, ''));

            if (!isNaN(number)) {
                animateCounter(stat, number);
            }
        }
    });
}, { once: true });

// ===========================
// KEYBOARD NAVIGATION
// ===========================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        document.querySelectorAll('.faq-answer').forEach(ans => {
            ans.style.display = 'none';
        });
    }
});

// ===========================
// UTILITY FUNCTIONS
// ===========================

// Copy to clipboard (for certificates)
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    });
}

// Print function
function printCertificate(certificateName) {
    window.print();
}

// Share function
function sharePage(title, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        }).catch(err => console.log('Share error:', err));
    } else {
        alert('Share functionality not available in your browser');
    }
}

// Performance: Defer non-critical images
document.addEventListener('load', () => {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.addEventListener('load', () => {
            img.classList.add('loaded');
        });
    });
});

console.log('✨ BrightPath loaded successfully!');
