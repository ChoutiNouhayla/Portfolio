const translations = {
    fr: {
        // Navigation
        nav: {
            home: "Accueil",
            about: "À propos",
            skills: "Compétences",
            projects: "Projets",
            contact: "Contact"
        },
        
        // Hero Section
        hero: {
            greeting: "Bonjour, je suis",
            name: "NOUHAYLA CHOUTI",
            subtitle: "Data Scientist & Développeuse Full Stack",
            description: "Diplômée d'un Master en Data Science, spécialisée en intelligence artificielle et apprentissage automatique. Je combine expertise technique et créativité pour créer des solutions innovantes en machine learning et développement web.",
            buttons: {
                projects: "Voir mes projets",
                contact: "Me contacter"
            }
        },
        
        // About Section
        about: {
            title: "À propos de moi",
            description1: "Diplômée d'un Master en Data Science, spécialisée en intelligence artificielle, apprentissage automatique et développement web. Compétente en Python et avec des bases solides en SQL, je continue de renforcer mes connaissances techniques.",
            description2: "Mon projet de fin d'études portait sur la détection et la prévention des cyberattaques via des modèles de machine learning. Je cherche à intégrer une équipe technique pour contribuer à des projets data ambitieux.",
            education: {
                title: "Formation",
                master: "Master en Science des Données et Systèmes Intelligents",
                masterLocation: "Faculté des Sciences et Techniques Fes, Maroc",
                licence: "Licence en Génie Informatique",
                licenceLocation: "Faculté des Sciences et Techniques Fes, Maroc",
                mip: "Diplôme d'Étude Universitaire Scientifiques et Technique (MIP)",
                mipLocation: "Faculté des Sciences et Techniques Fes, Maroc",
                bac: "Baccalauréat en Science Physique",
                bacLocation: "Lycée BIRANZARANE Sefrou, Maroc"
            },
            stats: {
                projects: "Projets ML/AI",
                apps: "Applications Web",
                languages: "Langues maîtrisées"
            }
        },
        
        // Skills Section
        skills: {
            title: "Mes Compétences",
            ml: "Machine Learning & IA",
            web: "Développement Web",
            tools: "Outils & Technologies"
        },
        
        // Projects Section
        projects: {
            title: "Mes Projets",
            cyberattacks: "Détection et Prévention des Cyberattaques",
            cyberattacksDesc: "Système de détection et prévention des cyberattaques en temps réel via machine learning. Génération de données via Scapy, entraînement de modèles personnalisés, et visualisation sur tableau de bord interactif avec Plotly.",
            amazon: "Classification des Avis Amazon",
            amazonDesc: "Modèle de classification des avis produits d'Amazon en catégories \"positif\" et \"négatif\" utilisant NLP, Deep Learning et transformers (BERT).",
            syndicats: "Gestion des Syndicats et Résidents",
            syndicatsDesc: "Site web dynamique pour la gestion des syndicats et résidents utilisant React pour le front-end et Laravel pour le back-end.",
            employees: "Gestion des Employés",
            employeesDesc: "Application web de gestion des employés basée sur Java JEE avec interface utilisateur moderne et base de données relationnelle.",
            traffic: "Reconnaissance de Panneaux de Signalisation",
            trafficDesc: "Application de reconnaissance de panneaux de signalisation utilisant TensorFlow et algorithmes de machine learning pour la classification d'images.",
            heart: "Prédiction du Risque de Maladie Coronarienne",
            heartDesc: "Projet d'analyse prédictive utilisant PySpark pour évaluer le risque de maladie coronarienne sur 10 ans à partir de jeux de données cliniques.",
            buttons: {
                view: "Voir le projet",
                source: "Code source"
            }
        },
        
        // Contact Section
        contact: {
            title: "Contactez-moi",
            subtitle: "Parlons de votre projet",
            description: "Je suis toujours ouvert à de nouvelles opportunités et collaborations intéressantes dans le domaine de la data science et du développement web.",
            form: {
                name: "Votre nom",
                email: "Votre email",
                subject: "Sujet",
                message: "Votre message",
                send: "Envoyer le message"
            }
        },
        
        // Footer
        footer: "© 2024 NOUHAYLA CHOUTI - Portfolio. Tous droits réservés.",
        
        // Language Switcher
        language: "EN"
    },
    
    en: {
        // Navigation
        nav: {
            home: "Home",
            about: "About",
            skills: "Skills",
            projects: "Projects",
            contact: "Contact"
        },
        
        // Hero Section
        hero: {
            greeting: "Hello, I'm",
            name: "NOUHAYLA CHOUTI",
            subtitle: "Data Scientist & Full Stack Developer",
            description: "Graduated with a Master's in Data Science, specialized in artificial intelligence and machine learning. I combine technical expertise and creativity to create innovative solutions in machine learning and web development.",
            buttons: {
                projects: "View my projects",
                contact: "Contact me"
            }
        },
        
        // About Section
        about: {
            title: "About Me",
            description1: "Graduated with a Master's in Data Science, specialized in artificial intelligence, machine learning and web development. Proficient in Python with solid SQL foundations, I continue to strengthen my technical knowledge.",
            description2: "My final year project focused on detecting and preventing cyberattacks through machine learning models. I'm looking to join a technical team to contribute to ambitious data projects.",
            education: {
                title: "Education",
                master: "Master's in Data Science and Intelligent Systems",
                masterLocation: "Faculty of Sciences and Technology Fes, Morocco",
                licence: "Bachelor's in Computer Engineering",
                licenceLocation: "Faculty of Sciences and Technology Fes, Morocco",
                mip: "University Scientific and Technical Study Diploma (MIP)",
                mipLocation: "Faculty of Sciences and Technology Fes, Morocco",
                bac: "High School Diploma in Physical Sciences",
                bacLocation: "BIRANZARANE High School Sefrou, Morocco"
            },
            stats: {
                projects: "ML/AI Projects",
                apps: "Web Applications",
                languages: "Languages Mastered"
            }
        },
        
        // Skills Section
        skills: {
            title: "My Skills",
            ml: "Machine Learning & AI",
            web: "Web Development",
            tools: "Tools & Technologies"
        },
        
        // Projects Section
        projects: {
            title: "My Projects",
            cyberattacks: "Cyberattack Detection and Prevention",
            cyberattacksDesc: "Real-time cyberattack detection and prevention system via machine learning. Data generation via Scapy, custom model training, and visualization on interactive dashboard with Plotly.",
            amazon: "Amazon Review Classification",
            amazonDesc: "Model for classifying Amazon product reviews into \"positive\" and \"negative\" categories using NLP, Deep Learning and transformers (BERT).",
            syndicats: "Syndicates and Residents Management",
            syndicatsDesc: "Dynamic website for managing syndicates and residents using React for front-end and Laravel for back-end.",
            employees: "Employee Management",
            employeesDesc: "Web application for employee management based on Java JEE with modern user interface and relational database.",
            traffic: "Traffic Sign Recognition",
            trafficDesc: "Traffic sign recognition application using TensorFlow and machine learning algorithms for image classification.",
            heart: "Coronary Heart Disease Risk Prediction",
            heartDesc: "Predictive analysis project using PySpark to assess 10-year coronary heart disease risk from clinical datasets.",
            buttons: {
                view: "View Project",
                source: "Source Code"
            }
        },
        
        // Contact Section
        contact: {
            title: "Contact Me",
            subtitle: "Let's talk about your project",
            description: "I'm always open to new opportunities and interesting collaborations in data science and web development.",
            form: {
                name: "Your name",
                email: "Your email",
                subject: "Subject",
                message: "Your message",
                send: "Send message"
            }
        },
        
        // Footer
        footer: "© 2024 NOUHAYLA CHOUTI - Portfolio. All rights reserved.",
        
        // Language Switcher
        language: "FR"
    }
}; 