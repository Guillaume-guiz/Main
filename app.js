// Système de génération de prompts professionnels
class PromptGenerator {
    constructor() {
        this.profession = '';
        this.promptCategories = [
            'Analyse',
            'Création',
            'Stratégie',
            'Optimisation',
            'Résolution',
            'Innovation',
            'Formation',
            'Communication'
        ];
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        const professionInput = document.getElementById('profession-input');
        const startBtn = document.getElementById('start-btn');
        const chips = document.querySelectorAll('.chip');
        const changeProfessionBtn = document.getElementById('change-profession');
        const regenerateBtn = document.getElementById('regenerate-btn');

        // Démarrage de la génération
        startBtn.addEventListener('click', () => this.startGeneration());
        professionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startGeneration();
        });

        // Suggestions de métiers
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                professionInput.value = chip.textContent;
                this.startGeneration();
            });
        });

        // Changement de métier
        changeProfessionBtn.addEventListener('click', () => this.resetProfession());

        // Régénération des prompts
        regenerateBtn.addEventListener('click', () => this.generatePrompts());
    }

    startGeneration() {
        const input = document.getElementById('profession-input');
        const profession = input.value.trim();

        if (!profession) {
            input.style.borderColor = '#ef4444';
            setTimeout(() => {
                input.style.borderColor = '';
            }, 2000);
            return;
        }

        this.profession = profession;
        document.getElementById('selected-profession').textContent = profession;
        this.showSection('prompts-section');
        this.generatePrompts();
    }

    resetProfession() {
        this.profession = '';
        document.getElementById('profession-input').value = '';
        this.showSection('profession-section');
    }

    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');
    }

    generatePrompts() {
        const container = document.getElementById('prompts-container');
        container.innerHTML = '';

        // Générer 6 prompts variés
        const numberOfPrompts = 6;
        const prompts = [];

        for (let i = 0; i < numberOfPrompts; i++) {
            const category = this.promptCategories[i % this.promptCategories.length];
            const prompt = this.createPrompt(category);
            prompts.push(prompt);
        }

        prompts.forEach(prompt => {
            const card = this.createPromptCard(prompt);
            container.appendChild(card);
        });
    }

    createPrompt(category) {
        const templates = {
            'Analyse': [
                `En tant qu'expert en ${this.profession}, analyse en détail [SUJET/SITUATION]. Fournis une évaluation structurée incluant : les points forts, les points faibles, les opportunités et les risques. Propose des recommandations actionnables basées sur les meilleures pratiques du secteur.`,
                `Réalise une analyse approfondie de [DONNÉES/PROBLÉMATIQUE] du point de vue d'un ${this.profession}. Identifie les tendances clés, les patterns importants et les insights critiques. Présente tes conclusions sous forme de rapport structuré avec des recommandations prioritisées.`,
                `En tant que ${this.profession} expérimenté, examine [CONTEXTE/PROJET] et effectue un diagnostic complet. Évalue la situation actuelle, identifie les gaps et propose un plan d'action détaillé avec des KPIs mesurables.`
            ],
            'Création': [
                `En tant que ${this.profession} créatif, conçois [LIVRABLE/SOLUTION] pour [OBJECTIF/CLIENT]. Le résultat doit être innovant, pratique et aligné avec les meilleures pratiques actuelles. Détaille ton approche créative et justifie tes choix.`,
                `Développe un concept original de [PRODUIT/SERVICE/CONTENU] en adoptant la perspective d'un ${this.profession}. Inclus : le concept principal, les caractéristiques clés, la proposition de valeur unique et un plan de mise en œuvre étape par étape.`,
                `Crée un [FRAMEWORK/MÉTHODE/SYSTÈME] complet pour [BESOIN SPÉCIFIQUE] dans le domaine du ${this.profession}. Assure-toi qu'il soit reproductible, scalable et facile à implémenter.`
            ],
            'Stratégie': [
                `En tant que ${this.profession} stratégique, élabore un plan stratégique pour [OBJECTIF]. Inclus : l'analyse du contexte, les objectifs SMART, les stratégies clés, les tactiques spécifiques, le timeline et les indicateurs de succès.`,
                `Développe une roadmap stratégique pour [PROJET/INITIATIVE] du point de vue d'un ${this.profession}. Identifie les phases clés, les jalons critiques, les ressources nécessaires et les risques potentiels avec leurs stratégies d'atténuation.`,
                `Conçois une stratégie complète pour [DÉFI/OPPORTUNITÉ] en tant qu'expert ${this.profession}. Fournis une vision claire, des objectifs mesurables, des initiatives prioritaires et un plan d'exécution détaillé.`
            ],
            'Optimisation': [
                `En tant que ${this.profession}, optimise [PROCESSUS/SYSTÈME] pour maximiser [MÉTRIQUE/RÉSULTAT]. Analyse l'état actuel, identifie les inefficacités, propose des améliorations concrètes et estime l'impact potentiel.`,
                `Réalise un audit d'optimisation de [ACTIVITÉ/RESSOURCE] avec l'expertise d'un ${this.profession}. Identifie les quick wins, les optimisations à moyen terme et les transformations stratégiques. Priorise les recommandations selon leur ROI.`,
                `Améliore les performances de [DOMAINE SPÉCIFIQUE] en appliquant les meilleures pratiques du ${this.profession}. Fournis un plan d'optimisation avec des actions concrètes, des métriques de suivi et des benchmarks sectoriels.`
            ],
            'Résolution': [
                `En tant que ${this.profession} expert en résolution de problèmes, analyse [PROBLÈME] et propose des solutions viables. Utilise une approche structurée : définition du problème, analyse des causes racines, génération de solutions alternatives et sélection de la meilleure option.`,
                `Résous [DÉFI/OBSTACLE] en adoptant la méthodologie d'un ${this.profession}. Décompose le problème, identifie les contraintes, explore plusieurs approches et recommande la solution la plus efficace avec un plan d'implémentation.`,
                `Face à [SITUATION PROBLÉMATIQUE], applique ton expertise de ${this.profession} pour développer une solution complète. Inclus : diagnostic, options de résolution, analyse comparative, choix recommandé et plan de déploiement.`
            ],
            'Innovation': [
                `En tant que ${this.profession} innovant, imagine comment [TECHNOLOGIE/TENDANCE] pourrait transformer [DOMAINE/SECTEUR]. Propose des cas d'usage concrets, évalue la faisabilité et dessine une vision du futur.`,
                `Identifie 5 opportunités d'innovation dans [SECTEUR/DOMAINE] du point de vue d'un ${this.profession}. Pour chaque opportunité, décris : le concept, le potentiel disruptif, les bénéfices attendus et les prérequis de mise en œuvre.`,
                `Conçois une solution innovante pour [BESOIN/PROBLÈME] en combinant ton expertise de ${this.profession} avec les technologies émergentes. Détaille l'innovation, sa différenciation, son impact potentiel et sa roadmap de développement.`
            ],
            'Formation': [
                `En tant que ${this.profession} pédagogue, crée un programme de formation complet sur [SUJET]. Structure le contenu en modules progressifs, définis les objectifs d'apprentissage, propose des exercices pratiques et des critères d'évaluation.`,
                `Développe un guide d'apprentissage pour maîtriser [COMPÉTENCE/OUTIL] destiné à [AUDIENCE CIBLE]. Adopte l'approche didactique d'un ${this.profession} : concepts fondamentaux, applications pratiques, erreurs courantes à éviter et exercices progressifs.`,
                `Conçois un parcours de montée en compétence sur [THÉMATIQUE] avec la méthodologie d'un ${this.profession}. Inclus : prérequis, curriculum détaillé, ressources recommandées, projets pratiques et étapes de certification.`
            ],
            'Communication': [
                `En tant que ${this.profession}, rédige une communication professionnelle sur [SUJET] destinée à [AUDIENCE]. Le message doit être clair, persuasif et adapté au contexte. Inclus : message clé, arguments structurés et call-to-action.`,
                `Prépare une présentation impactante sur [THÈME] du point de vue d'un ${this.profession}. Structure le contenu pour captiver l'audience : accroche, développement argumenté, visualisation des données et conclusion mémorable.`,
                `Élabore une stratégie de communication pour [PROJET/INITIATIVE] en tant qu'expert ${this.profession}. Définis : les messages clés, les canaux appropriés, le timing, les formats de contenu et les métriques de succès.`
            ]
        };

        const categoryTemplates = templates[category];
        const template = categoryTemplates[Math.floor(Math.random() * categoryTemplates.length)];

        return {
            category: category,
            title: this.generateTitle(category),
            text: template
        };
    }

    generateTitle(category) {
        const titles = {
            'Analyse': [
                'Analyse Approfondie',
                'Diagnostic Expert',
                'Évaluation Stratégique',
                'Audit Complet'
            ],
            'Création': [
                'Conception Créative',
                'Développement Innovation',
                'Design de Solution',
                'Création Sur-Mesure'
            ],
            'Stratégie': [
                'Plan Stratégique',
                'Roadmap Complète',
                'Vision Stratégique',
                'Planification Avancée'
            ],
            'Optimisation': [
                'Amélioration Continue',
                'Optimisation Performance',
                'Maximisation ROI',
                'Efficacité Accrue'
            ],
            'Résolution': [
                'Solution Problème',
                'Résolution Défi',
                'Déblocage Situation',
                'Approche Corrective'
            ],
            'Innovation': [
                'Exploration Innovation',
                'Transformation Digitale',
                'Disruption Créative',
                'Future Vision'
            ],
            'Formation': [
                'Programme Formation',
                'Parcours Apprentissage',
                'Guide Compétences',
                'Formation Expert'
            ],
            'Communication': [
                'Communication Efficace',
                'Message Impactant',
                'Présentation Pro',
                'Stratégie Influence'
            ]
        };

        const categoryTitles = titles[category];
        return categoryTitles[Math.floor(Math.random() * categoryTitles.length)];
    }

    createPromptCard(prompt) {
        const card = document.createElement('div');
        card.className = 'prompt-card';
        card.style.animation = 'fadeIn 0.5s ease-in';

        card.innerHTML = `
            <div class="prompt-header">
                <span class="prompt-category">${prompt.category}</span>
            </div>
            <h3 class="prompt-title">${prompt.title}</h3>
            <p class="prompt-text">${prompt.text}</p>
            <div class="prompt-actions">
                <button class="btn-copy" data-prompt="${this.escapeHtml(prompt.text)}">
                    📋 Copier le prompt
                </button>
            </div>
        `;

        // Ajouter l'événement de copie
        const copyBtn = card.querySelector('.btn-copy');
        copyBtn.addEventListener('click', () => this.copyPrompt(copyBtn));

        return card;
    }

    async copyPrompt(button) {
        const promptText = button.getAttribute('data-prompt');

        try {
            await navigator.clipboard.writeText(promptText);

            const originalText = button.textContent;
            button.textContent = '✓ Copié !';
            button.classList.add('copied');

            setTimeout(() => {
                button.textContent = originalText;
                button.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Erreur lors de la copie:', err);
            button.textContent = '❌ Erreur';
            setTimeout(() => {
                button.textContent = '📋 Copier le prompt';
            }, 2000);
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    new PromptGenerator();
});
