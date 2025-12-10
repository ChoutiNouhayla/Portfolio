// Variables globales
let currentLanguage = 'fr';
let isTyping = false;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

// Fonction d'initialisation principale
function initializePortfolio() {
    setupNavigation();
    setupScrollAnimations();
    setupTypewriterEffect();
    setupLanguageSwitcher();
    setupFormHandling();
    setupPrintStyles();
}

// Configuration de la navigation
function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Fermer le menu mobile lors du clic sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Navigation sticky
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling pour les liens de navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Configuration du changement de langue
function setupLanguageSwitcher() {
    const languageSwitcher = document.getElementById('languageSwitcher');
    if (languageSwitcher) {
        languageSwitcher.addEventListener('click', () => {
            currentLanguage = currentLanguage === 'fr' ? 'en' : 'fr';
            updateLanguage();
        });
    }
}

// Mise à jour de la langue
function updateLanguage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = getTranslation(key);
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Mise à jour des placeholders
    const placeholders = document.querySelectorAll('[data-translate-placeholder]');
    placeholders.forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        const translation = getTranslation(key);
        if (translation) {
            element.placeholder = translation;
        }
    });
    
    // Mise à jour du bouton de langue
    const languageSwitcher = document.getElementById('languageSwitcher');
    if (languageSwitcher) {
        languageSwitcher.textContent = translations[currentLanguage].language;
    }
    
    // Mise à jour du titre de la page
    document.title = currentLanguage === 'fr' ? 
        'NOUHAYLA CHOUTI - Portfolio' : 
        'NOUHAYLA CHOUTI - Portfolio';
}

// Fonction pour obtenir la traduction
function getTranslation(key) {
    const keys = key.split('.');
    let value = translations[currentLanguage];
    
    for (const k of keys) {
        if (value && value[k]) {
            value = value[k];
        } else {
            return null;
        }
    }
    
    return value;
}

// Configuration des animations de scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, observerOptions);
    
    // Observer tous les éléments avec la classe fade-in
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Configuration de l'effet typewriter
function setupTypewriterEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && !isTyping) {
        isTyping = true;
        const originalText = heroTitle.innerHTML;
        
        // Effet de typewriter pour le titre principal
        typeWriter(heroTitle, originalText, 100);
    }
}

// Effet de typewriter pour le titre principal
function typeWriter(element, text, speed = 100) {
    // Créer un élément temporaire pour parser le HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = text;

    // Extraire le texte pur sans les balises HTML
    const textContent = tempDiv.textContent || tempDiv.innerText || '';

    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < textContent.length) {
            // Construire le HTML progressivement
            let currentText = textContent.substring(0, i + 1);

            // Reconstruire le HTML avec la classe highlight
            if (currentText.includes('NOUHAYLA CHOUTI')) {
                const beforeName = currentLanguage === 'fr' ? 'Bonjour, je suis ' : 'Hello, I\'m ';
                const name = 'NOUHAYLA CHOUTI';
                const afterName = currentText.substring(beforeName.length + name.length);

                element.innerHTML = `${beforeName}<span class="highlight">${name}</span>${afterName}`;
            } else {
                element.innerHTML = currentText;
            }

            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Configuration de la gestion des formulaires
function setupFormHandling() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des données du formulaire
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Validation basique
            if (!name || !email || !subject || !message) {
                showNotification('Veuillez remplir tous les champs', 'error');
                return;
            }
            
            // Simulation d'envoi
            showNotification('Message envoyé avec succès !', 'success');
            this.reset();
        });
    }
}

// Configuration des styles d'impression
function setupPrintStyles() {
    // Ajouter un bouton d'impression dans le footer
    const footer = document.querySelector('.footer .container');
    if (footer) {
        const printButton = document.createElement('button');
        printButton.innerHTML = '<i class="fas fa-print"></i> Imprimer le Portfolio';
        printButton.className = 'btn btn-secondary print-btn';
        printButton.addEventListener('click', () => {
            window.print();
        });
        footer.appendChild(printButton);
    }
}

// Système de notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Suppression automatique
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Animation des statistiques
function animateStats() {
    const stats = document.querySelectorAll('.stat h3');
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current) + '+';
        }, 50);
    });
}

// Lazy loading des images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Amélioration de l'accessibilité
function setupAccessibility() {
    // Navigation au clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Focus visible pour la navigation au clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
}

// Initialisation des fonctionnalités supplémentaires
document.addEventListener('DOMContentLoaded', function() {
    setupLazyLoading();
    setupAccessibility();
    
    // Animation des statistiques lors du scroll
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(aboutSection);
    }
}); 