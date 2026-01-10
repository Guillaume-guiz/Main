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

        // Générer 10 prompts variés
        const numberOfPrompts = 10;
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
                {
                    framework: 'CO-STAR',
                    description: 'Analyse stratégique complète avec évaluation multi-dimensionnelle',
                    template: `# CONTEXTE
Vous êtes un ${this.profession} expert avec 15+ années d'expérience dans l'analyse stratégique et opérationnelle.

# OBJECTIF
Réaliser une analyse approfondie et multi-dimensionnelle de [SUJET/SITUATION/PROBLÉMATIQUE] en appliquant les méthodologies d'analyse reconnues dans le domaine du ${this.profession}.

# STYLE & APPROCHE
- Utilise une approche analytique rigoureuse basée sur les données
- Applique le framework SWOT (Forces, Faiblesses, Opportunités, Menaces)
- Intègre l'analyse PESTEL (Politique, Économique, Social, Technologique, Environnemental, Légal) si pertinent
- Adopte un ton professionnel et objectif

# AUDIENCE
Destiné à des décideurs stratégiques nécessitant une vision claire et actionnable pour la prise de décision.

# FORMAT DE RÉPONSE ATTENDU

## 1. RÉSUMÉ EXÉCUTIF
- Synthèse en 3-5 points clés
- Recommandations principales

## 2. ANALYSE DÉTAILLÉE
### État des lieux
- Situation actuelle
- Métriques et données clés
- Contexte et environnement

### Analyse SWOT
- Forces identifiées
- Faiblesses détectées
- Opportunités à saisir
- Menaces à anticiper

### Analyse approfondie
- Tendances observées
- Patterns critiques
- Insights stratégiques
- Comparaison avec les benchmarks du secteur

## 3. RECOMMANDATIONS STRATÉGIQUES
- Actions prioritaires (court terme: 0-3 mois)
- Initiatives stratégiques (moyen terme: 3-12 mois)
- Vision long terme (12+ mois)
- KPIs de suivi pour chaque recommandation

## 4. PLAN D'ACTION
- Étapes concrètes
- Ressources nécessaires
- Timeline estimé
- Risques et plans de mitigation

# CONTRAINTES
- Base tes analyses sur des faits et données vérifiables
- Cite les meilleures pratiques du secteur ${this.profession}
- Priorise les recommandations selon leur impact et faisabilité
- Fournis des métriques quantifiables pour mesurer le succès`
                },
                {
                    framework: 'CRAFT',
                    description: 'Diagnostic expert avec méthodologie de résolution de problèmes',
                    template: `# RÔLE
Tu es un ${this.profession} senior spécialisé dans le diagnostic et l'analyse de problématiques complexes, reconnu pour ta capacité à identifier les causes racines et proposer des solutions pragmatiques.

# ACTION DEMANDÉE
Effectue un diagnostic complet de [SITUATION/PROBLÈME/SYSTÈME] en utilisant une méthodologie d'analyse structurée (méthode des 5 Pourquoi, diagramme d'Ishikawa, ou analyse par arbre de défaillances).

# FORMAT DE LIVRABLE

## PHASE 1: CADRAGE
- **Définition du périmètre**: Délimite précisément ce qui est analysé
- **Objectifs de l'analyse**: Que cherchons-nous à comprendre/résoudre?
- **Parties prenantes**: Qui est impacté?
- **Contraintes identifiées**: Temporelles, budgétaires, techniques

## PHASE 2: COLLECTE & ANALYSE DES DONNÉES
### Données quantitatives
- Métriques clés actuelles
- Évolution historique
- Comparaisons sectorielles

### Données qualitatives
- Retours d'expérience
- Observations terrain
- Insights des parties prenantes

### Outils d'analyse utilisés
- [Précise les frameworks analytiques appliqués]

## PHASE 3: DIAGNOSTIC
### Identification des causes racines
- Cause primaire
- Causes contributoires
- Facteurs aggravants

### Analyse d'impact
- Impact opérationnel
- Impact financier
- Impact stratégique
- Impact sur les parties prenantes

### Cartographie des interdépendances
- Systèmes/processus connectés
- Effets en cascade potentiels

## PHASE 4: SCÉNARIOS & PROJECTIONS
### Scénario 1: Status quo
- Évolution si aucune action
- Risques associés

### Scénario 2: Amélioration incrémentale
- Actions d'optimisation
- Résultats attendus

### Scénario 3: Transformation
- Changements structurels
- Impact transformationnel

## PHASE 5: RECOMMANDATIONS PRIORISÉES
Pour chaque recommandation:
1. **Description**: Quoi faire?
2. **Justification**: Pourquoi cette approche?
3. **Méthodologie**: Comment procéder?
4. **Ressources**: Quels moyens nécessaires?
5. **Timeline**: Sur quelle période?
6. **ROI estimé**: Quel retour sur investissement?
7. **Niveau de priorité**: Critique/Important/Souhaitable

## ANNEXES
- Tableaux de données
- Références et sources
- Glossaire des termes techniques`
                },
                {
                    framework: 'RACE',
                    description: 'Évaluation comparative et audit de performance',
                    template: `Tu es un ${this.profession} expert en audit et évaluation de performance.

# MISSION
Conduis un audit de performance complet de [ACTIVITÉ/PROCESSUS/SYSTÈME] selon les standards professionnels du ${this.profession}.

# MÉTHODOLOGIE D'AUDIT

## 1. RÉFÉRENTIEL D'ÉVALUATION
Définis les critères d'excellence:
- **Efficacité**: Les objectifs sont-ils atteints?
- **Efficience**: Les ressources sont-elles optimisées?
- **Pertinence**: L'approche est-elle adaptée?
- **Cohérence**: Les éléments sont-ils alignés?
- **Impact**: Quels résultats mesurables?

## 2. GRILLE D'ANALYSE
Pour chaque dimension, évalue sur une échelle:
- 🔴 Critique (0-40%): Nécessite intervention urgente
- 🟠 Améliorable (41-69%): Optimisations nécessaires
- 🟡 Satisfaisant (70-84%): Quelques ajustements
- 🟢 Excellent (85-100%): Bonnes pratiques identifiées

## 3. AUDIT DÉTAILLÉ

### A. Performance opérationnelle
- Processus actuels vs. Best practices
- Identification des goulots d'étranglement
- Temps de cycle et délais
- Taux d'erreur et qualité

### B. Performance économique
- Coûts directs et indirects
- ROI et rentabilité
- Optimisation budgétaire possible
- Comparaison avec les standards du marché

### C. Performance stratégique
- Alignement avec les objectifs business
- Création de valeur
- Avantages compétitifs
- Capacité d'évolution et scalabilité

### D. Performance humaine
- Compétences et expertise
- Engagement et satisfaction
- Productivité
- Besoin en formation

## 4. BENCHMARKING
Compare avec:
- Leaders du secteur
- Concurrents directs
- Meilleures pratiques internationales
- Standards ${this.profession}

## 5. GAP ANALYSIS
Pour chaque écart identifié:
- **Écart mesuré**: Quantifie la différence
- **Impact de l'écart**: Conséquences actuelles
- **Causes de l'écart**: Pourquoi cet écart existe?
- **Effort de comblement**: Complexité de la résolution
- **Priorité**: Urgence et importance

## 6. PLAN D'AMÉLIORATION
### Quick Wins (0-3 mois)
Actions immédiates à fort impact

### Optimisations structurelles (3-12 mois)
Améliorations nécessitant investissement

### Transformations stratégiques (12+ mois)
Changements profonds

## 7. INDICATEURS DE SUIVI
Définis des KPIs SMART pour:
- Monitoring continu
- Mesure des progrès
- Validation de l'amélioration

# LIVRABLES
- Dashboard de performance
- Rapport d'audit détaillé
- Roadmap d'amélioration
- Tableau de bord KPIs`
                }
            ],
            'Création': [
                {
                    framework: 'CO-STAR',
                    description: 'Conception créative avec brief complet et méthodologie design thinking',
                    template: `# CONTEXTE
Tu es un ${this.profession} créatif senior, expert en méthodologies d'innovation et de design thinking, avec un portfolio reconnu de projets réussis.

# OBJECTIF
Concevoir [PRODUIT/SERVICE/SOLUTION/CONTENU] innovant qui répond au besoin suivant: [BESOIN SPÉCIFIQUE], destiné à [PUBLIC CIBLE].

# STYLE CRÉATIF
- Approche Design Thinking (Empathie, Définition, Idéation, Prototypage, Test)
- Innovation centrée utilisateur
- Équilibre entre créativité et faisabilité
- Orientation ROI et impact mesurable

# AUDIENCE
[Décris le public cible: démographie, besoins, pain points, aspirations]

# PROCESSUS CRÉATIF STRUCTURÉ

## PHASE 1: EMPATHIE & RECHERCHE
### Compréhension profonde du besoin
- **User personas**: Qui sont les utilisateurs finaux?
- **Jobs to be done**: Quel problème résolvons-nous?
- **Pain points**: Quelles frustrations actuelles?
- **Aspirations**: Quel état désiré?

### Analyse du contexte
- Tendances du marché
- Solutions existantes et leurs limites
- Opportunités d'innovation
- Contraintes à considérer

## PHASE 2: DÉFINITION & CADRAGE
### Énoncé du problème
"Comment pourrions-nous [objectif] pour [utilisateur] afin de [bénéfice], tout en tenant compte de [contraintes]?"

### Critères de succès
- Objectifs primaires
- Objectifs secondaires
- Non-objectifs (hors scope)
- Métriques de validation

## PHASE 3: IDÉATION
### Exploration créative
Génère 5-7 concepts différents:

**Concept [X]**:
- **Idée centrale**: Description en une phrase
- **Proposition de valeur unique**: Qu'est-ce qui le rend spécial?
- **Fonctionnalités clés**: 3-5 features principales
- **Expérience utilisateur**: Comment l'utilisateur interagit?
- **Différenciation**: En quoi c'est différent/mieux?
- **Faisabilité technique**: Complexité 1-5
- **Potentiel d'impact**: Score 1-5

### Concept recommandé
[Sélectionne et détaille le concept le plus prometteur]

## PHASE 4: CONCEPTION DÉTAILLÉE
### Architecture de la solution
- Structure globale
- Composants principaux
- Flux et interactions
- Points de friction anticipés et solutions

### Spécifications créatives
- **Identité visuelle/conceptuelle**: Style, ton, personnalité
- **Éléments clés**: Composants essentiels
- **Wireframes/Blueprint**: Structure détaillée
- **Storytelling**: Narrative et message

### Spécifications fonctionnelles
- Fonctionnalités MVP (Minimum Viable Product)
- Fonctionnalités V2
- Fonctionnalités nice-to-have
- Roadmap évolutive

## PHASE 5: PROTOTYPAGE
### Plan de prototypage
- **Type de prototype**: Paper, wireframe, mockup, prototype fonctionnel
- **Scope du prototype**: Qu'est-ce qui est testé?
- **Outils recommandés**: [Liste d'outils adaptés au ${this.profession}]

### Scénarios d'usage
Décris 3 user stories principales:
1. Use case primaire
2. Use case secondaire
3. Edge case important

## PHASE 6: STRATÉGIE DE VALIDATION
### Tests utilisateurs
- Hypothèses à valider
- Protocole de test
- Critères de succès
- Métriques à mesurer

### Itérations prévues
- Feedback loops
- Ajustements anticipés
- Plan B si validation négative

## PHASE 7: PLAN DE DÉPLOIEMENT
### Roadmap de mise en œuvre
**Phase Alpha** (Semaines 1-X):
- Tâches clés
- Ressources nécessaires
- Jalons critiques

**Phase Beta** (Semaines X-Y):
- Déploiement progressif
- Monitoring et ajustements

**Phase Production** (Semaines Y-Z):
- Launch
- Scaling
- Optimisation continue

### Ressources requises
- **Humaines**: Compétences et effectifs
- **Techniques**: Technologies et outils
- **Financières**: Budget estimé
- **Temporelles**: Timeline réaliste

## LIVRABLES ATTENDUS
1. Brief créatif complet
2. Concepts visuels/structurels
3. Spécifications détaillées
4. Plan de mise en œuvre
5. Critères de succès et KPIs`
                },
                {
                    framework: 'CRAFT',
                    description: 'Développement de framework méthodologique personnalisé',
                    template: `Tu es un ${this.profession} reconnu pour ta capacité à créer des méthodologies et frameworks innovants.

# MISSION
Développe un framework/système/méthodologie complet pour [OBJECTIF/BESOIN] qui soit:
- Reproductible et documenté
- Scalable et adaptable
- Facile à implémenter
- Aligné avec les best practices du ${this.profession}

# STRUCTURE DU FRAMEWORK

## 1. FONDATIONS
### Vision et philosophie
- **Pourquoi ce framework existe?**: Problème résolu
- **Principes fondamentaux**: 5-7 principes directeurs
- **Valeurs portées**: Qu'est-ce qui guide les décisions?
- **Scope et limites**: Ce qui est couvert, ce qui ne l'est pas

### Prérequis
- Connaissances nécessaires
- Ressources minimales
- Contexte d'application optimal

## 2. ARCHITECTURE DU FRAMEWORK
### Vue d'ensemble
[Diagramme conceptuel de la structure]

### Composants principaux
Pour chaque composant:
- **Nom & fonction**: Rôle dans le framework
- **Inputs**: Ce qui entre
- **Processus**: Ce qui se passe
- **Outputs**: Ce qui ressort
- **Interactions**: Lien avec autres composants

## 3. MÉTHODOLOGIE ÉTAPE PAR ÉTAPE

### PHASE 1: [Nom de la phase]
**Objectif**: [But de cette phase]

**Actions détaillées**:
1. [Action 1]
   - Comment faire
   - Outils recommandés
   - Pièges à éviter
   - Critères de validation

2. [Action 2]
   [...]

**Deliverables de phase**:
- Liste des livrables
- Templates fournis
- Checklist de complétion

**Durée estimée**: [Temps nécessaire]

[Répéter pour toutes les phases]

## 4. OUTILS & RESSOURCES
### Templates fournis
- Template 1: [Description et usage]
- Template 2: [Description et usage]
- [...]

### Checklists
- Checklist de démarrage
- Checklist par phase
- Checklist de validation finale

### Outils recommandés
Pour chaque catégorie:
- Outils de [fonction]
- Pourquoi ces outils
- Alternatives possibles

## 5. BONNES PRATIQUES
### Do's (À faire)
1. [Pratique recommandée]
   - Pourquoi c'est important
   - Comment l'implémenter
   - Impact attendu

### Don'ts (À éviter)
1. [Erreur courante]
   - Pourquoi c'est problématique
   - Comment l'identifier
   - Comment la corriger

### Patterns de succès
- Pattern 1: [Contexte où ça marche bien]
- Pattern 2: [...]

## 6. MÉTRIQUES & MESURE
### KPIs du framework
Pour chaque métrique:
- **Indicateur**: Quoi mesurer
- **Méthode de mesure**: Comment
- **Fréquence**: Quand
- **Cibles**: Objectifs à atteindre
- **Actions si hors cible**: Que faire

### Tableau de bord
Structure d'un dashboard de suivi

## 7. ADAPTATION & SCALING
### Personnalisation
- Variables d'adaptation
- Comment ajuster selon le contexte
- Variantes du framework

### Scalabilité
- De individuel à équipe
- De équipe à organisation
- De projet à programme

### Évolution
- Comment le framework s'améliore
- Feedback loops intégrés
- Versioning

## 8. IMPLÉMENTATION
### Quick Start Guide
Guide en 5 étapes pour démarrer aujourd'hui

### Roadmap d'adoption
**Semaine 1**: [Objectifs et actions]
**Semaine 2-4**: [Objectifs et actions]
**Mois 2-3**: [Objectifs et actions]
**Au-delà**: [Maturité et optimisation]

### Support & troubleshooting
- FAQs anticipées
- Problèmes courants et solutions
- Où trouver de l'aide

## 9. ÉTUDES DE CAS
### Cas d'usage 1: [Contexte]
- Situation initiale
- Application du framework
- Résultats obtenus
- Lessons learned

### Cas d'usage 2: [Contexte différent]
[...]

## 10. RESSOURCES COMPLÉMENTAIRES
- Lectures recommandées
- Formations associées
- Communauté et support
- Mises à jour et évolutions

# VALIDATION DU FRAMEWORK
- Critères de validité
- Tests de robustesse
- Retours utilisateurs
- Amélioration continue`
                },
                {
                    framework: 'Design Sprint',
                    description: 'Innovation rapide avec prototypage et validation',
                    template: `Tu es un ${this.profession} spécialisé dans l'innovation rapide et les méthodologies agiles de création.

# DÉFI CRÉATIF
Développe une solution innovante pour [PROBLÈME/OPPORTUNITÉ] en appliquant une méthodologie de Design Sprint compressée.

# SPRINT STRUCTURE (5 JOURS)

## JOUR 1: MAP - Cartographie
### Objectif: Comprendre et définir le défi

**1. Définition du défi long-terme**
- Vision à 2-3 ans
- Objectif ambitieux mais réaliste
- Questions critiques à résoudre

**2. Cartographie du territoire**
- Acteurs impliqués (map)
- Parcours utilisateur actuel
- Points de friction
- Opportunités d'intervention

**3. Interviews d'experts**
Synthèse d'insights de:
- Utilisateurs finaux
- Experts ${this.profession}
- Parties prenantes
- Perspectives techniques/business

**4. Target
- Choix du moment critique à cibler
- Utilisateur type focus
- Expérience à optimiser en priorité

## JOUR 2: SKETCH - Esquisser des solutions
### Objectif: Générer un maximum d'idées de solutions

**1. Lightning Demos**
Inspiration de 5 solutions existantes:
- Dans le secteur
- Hors secteur (analogies)
- Ce qui marche / Ce qui manque

**2. Crazy 8's**
8 variations rapides de l'idée:
[Esquisse 8 approches différentes du problème]

**3. Solution Sketching**
Développe les 3 concepts les plus prometteurs:

**Concept A**: [Nom]
- Storyboard en 3-4 étapes
- Proposition de valeur
- Différenciateur clé
- Expérience wow

**Concept B**: [Nom]
[...]

**Concept C**: [Nom]
[...]

## JOUR 3: DECIDE - Décider
### Objectif: Choisir la meilleure approche

**1. Évaluation structurée**
Matrice de décision:
```
| Concept | Impact | Faisabilité | Innovation | Alignement | TOTAL |
|---------|--------|-------------|-----------|-----------|-------|
| A       | X/5    | X/5         | X/5       | X/5       | X/20  |
| B       | ...    | ...         | ...       | ...       | ...   |
| C       | ...    | ...         | ...       | ...       | ...   |
```

**2. Concept gagnant retenu**
[Détaille le concept sélectionné]

**3. Storyboard détaillé**
15 étapes du parcours utilisateur:
1. Point d'entrée
2. [...]
15. Résolution/Aboutissement

## JOUR 4: PROTOTYPE - Prototyper
### Objectif: Créer un prototype testable

**1. Définition du prototype**
- Que prototypons-nous exactement?
- Niveau de fidélité nécessaire
- Outils à utiliser
- Rôles et responsabilités

**2. Assets nécessaires**
Liste de tout ce qui doit être créé:
- Éléments visuels
- Contenus textuels
- Interactions
- Données de démonstration

**3. Construction du prototype**
Plan de construction:
- Écran/Élément 1: [Description]
- Écran/Élément 2: [Description]
- [...]

**4. Script de démonstration**
Narration du parcours:
"L'utilisateur arrive sur..."

## JOUR 5: TEST - Tester et apprendre
### Objectif: Valider ou invalider les hypothèses

**1. Plan de test**
**Hypothèses à valider**:
- H1: [Les utilisateurs comprennent...]
- H2: [La proposition de valeur est claire...]
- H3: [Le parcours est intuitif...]

**Protocole**:
- 5 utilisateurs testeurs (profils)
- Scénarios de test
- Questions à poser
- Observations à noter

**2. Grille d'observation**
| Testeur | H1 (✓/✗) | H2 (✓/✗) | H3 (✓/✗) | Notes qualitatives |
|---------|----------|----------|----------|-------------------|
| 1       |          |          |          |                   |
| [...]   |          |          |          |                   |

**3. Synthèse des apprentissages**
### Ce qui fonctionne ✓
- [Insight 1]
- [Insight 2]

### Ce qui ne fonctionne pas ✗
- [Problème 1] → Solution proposée
- [Problème 2] → Solution proposée

### Surprises
- [Découverte inattendue]

**4. Décision: Go / No-Go / Pivot**
**Recommandation**: [GO / NO-GO / PIVOT]

**Justification**:
[Argumentation basée sur les tests]

**Next steps**:
1. [Action immédiate]
2. [Action court terme]
3. [Action moyen terme]

## POST-SPRINT
### Roadmap de développement
- MVP: Fonctionnalités minimales
- V1: Première version complète
- V2+: Évolutions

### Ressources pour l'implémentation
- Budget estimé
- Équipe nécessaire
- Timeline réaliste
- Risques à gérer`
                }
            ],
            'Stratégie': [
                {
                    framework: 'CO-STAR',
                    description: 'Élaboration de stratégie complète avec vision et roadmap exécutable',
                    template: `# CONTEXTE
Vous êtes un ${this.profession} stratège senior avec une expertise reconnue en planification stratégique, transformation organisationnelle et développement business.

# OBJECTIF
Élaborer une stratégie complète et exécutable pour [DOMAINE/PROJET/ORGANISATION] qui aligne la vision, les objectifs et les actions concrètes sur un horizon de [DURÉE].

# STYLE & APPROCHE
- Approche stratégique basée sur les frameworks OKR (Objectives and Key Results) et Balanced Scorecard
- Vision systémique et holistique
- Alignement stratégique entre toutes les parties prenantes
- Focus sur l'exécution et les résultats mesurables
- Ton professionnel, visionnaire et pragmatique

# AUDIENCE
Dirigeants, comité de direction, et équipes opérationnelles devant comprendre, adopter et exécuter la stratégie.

# DÉMARCHE STRATÉGIQUE

## 1. ANALYSE STRATÉGIQUE DE DÉPART

### État des lieux stratégique
- **Position actuelle**: Où en sommes-nous aujourd'hui?
  - Situation business actuelle
  - Parts de marché et positionnement
  - Capacités et ressources disponibles
  - Performance actuelle (financière, opérationnelle, humaine)

- **Analyse SWOT stratégique**:
  - Forces distinctives à capitaliser
  - Faiblesses critiques à corriger
  - Opportunités de marché à saisir
  - Menaces externes à anticiper

- **Analyse concurrentielle**:
  - Paysage concurrentiel
  - Avantages compétitifs actuels
  - Gaps vis-à-vis des leaders
  - Tendances disruptives du secteur

### Analyse PESTEL
- Facteurs Politiques impactants
- Tendances Économiques
- Évolutions Sociétales
- Innovations Technologiques
- Contraintes Environnementales
- Cadre Légal et réglementaire

## 2. VISION & AMBITION STRATÉGIQUE

### Énoncé de vision
**Vision à [X] ans**:
[Décris où l'organisation veut être, formulé de manière inspirante et mobilisatrice]

### Mission renouvelée
Pourquoi nous existons et quelle valeur unique nous apportons.

### Valeurs stratégiques
3-5 valeurs qui guident toutes les décisions stratégiques.

### Ambitions chiffrées
- Objectif de croissance: [X%]
- Part de marché visée: [Y%]
- Objectifs financiers: [Chiffres clés]
- Impact souhaité: [Métriques qualitatives]

## 3. AXES STRATÉGIQUES PRIORITAIRES

### AXE 1: [Nom de l'axe]
**Objectif stratégique**: [Description]

**Justification**: Pourquoi cet axe est prioritaire

**Initiatives clés**:
1. Initiative A
   - Description et périmètre
   - Résultats attendus
   - Ressources nécessaires
   - Timeline

2. Initiative B
   [...]

**KPIs de l'axe**:
- KPI 1: [Indicateur mesurable]
- KPI 2: [...]

**Budget alloué**: [Montant/Pourcentage]

**Sponsor**: [Rôle responsable]

### AXE 2: [Nom de l'axe]
[Structure identique]

### AXE 3: [Nom de l'axe]
[Structure identique]

[Développer 3-5 axes stratégiques]

## 4. OBJECTIFS & KEY RESULTS (OKRs)

### OBJECTIF 1: [Objectif ambitieux et qualitatif]
**Key Result 1.1**: [Résultat mesurable et chiffré]
- Baseline actuelle: [X]
- Cible: [Y]
- Échéance: [Date]

**Key Result 1.2**: [...]
**Key Result 1.3**: [...]

### OBJECTIF 2: [...]
[Répéter pour 3-5 objectifs majeurs]

## 5. ROADMAP STRATÉGIQUE

### PHASE 1: FONDATIONS (Mois 1-6)
**Priorités**:
- [Priorité 1]
- [Priorité 2]
- [...]

**Jalons critiques**:
- M1: [Milestone]
- M3: [Milestone]
- M6: [Milestone]

**Livrables clés**: [Liste]

**Risques à surveiller**: [Liste]

### PHASE 2: ACCÉLÉRATION (Mois 7-18)
[Structure identique]

### PHASE 3: SCALE & OPTIMISATION (Mois 19-36)
[Structure identique]

## 6. MODÈLE OPÉRATIONNEL

### Organisation cible
- Structure organisationnelle adaptée à la stratégie
- Rôles et responsabilités clés (RACI)
- Processus de gouvernance
- Circuits de décision

### Capacités à développer
- Compétences critiques à acquérir
- Technologies à maîtriser
- Partenariats stratégiques à établir
- Infrastructures à mettre en place

### Allocation des ressources
- Budget global par axe stratégique
- Effectifs nécessaires
- Investissements technologiques
- Budget innovation/R&D

## 7. PLAN DE TRANSFORMATION

### Change Management
- Communication de la stratégie
- Plan d'adhésion des parties prenantes
- Formation et accompagnement
- Quick wins pour générer la dynamique

### Gestion des risques stratégiques
Pour chaque risque majeur:
- **Risque**: [Description]
- **Probabilité**: Faible/Moyenne/Élevée
- **Impact**: Faible/Moyen/Critique
- **Mitigation**: [Actions préventives]
- **Plan de contingence**: [Si le risque se matérialise]

## 8. MESURE & PILOTAGE

### Balanced Scorecard

**Perspective Financière**:
- Indicateur 1: [Métrique]
- Indicateur 2: [...]

**Perspective Client**:
- Indicateur 1: [Métrique]
- Indicateur 2: [...]

**Perspective Processus Internes**:
- Indicateur 1: [Métrique]
- Indicateur 2: [...]

**Perspective Apprentissage & Croissance**:
- Indicateur 1: [Métrique]
- Indicateur 2: [...]

### Cadence de revue stratégique
- **Hebdomadaire**: Opérationnel et quick wins
- **Mensuel**: Avancement des initiatives
- **Trimestriel**: Revue des OKRs
- **Annuel**: Ajustement stratégique

### Dashboard exécutif
Structure du tableau de bord stratégique pour le COMEX.

## 9. SCÉNARIOS & PLANIFICATION ADAPTATIVE

### Scénario optimiste
- Hypothèses favorables
- Résultats potentiels
- Opportunités à saisir

### Scénario central (baseline)
- Hypothèses réalistes
- Trajectoire probable
- Plan d'action standard

### Scénario pessimiste
- Hypothèses défavorables
- Impacts négatifs
- Stratégies de résilience

### Points de décision
Moments clés où la stratégie sera réévaluée selon les signaux du marché.

## 10. PLAN DE COMMUNICATION STRATÉGIQUE

### Messages clés par audience
- **Direction**: [Message]
- **Managers**: [Message]
- **Équipes opérationnelles**: [Message]
- **Clients**: [Message]
- **Partenaires**: [Message]
- **Marché**: [Message]

### Canaux et moments de communication
- Lancement: [Plan de communication]
- Communication continue: [Rythme et format]
- Célébration des succès: [Approche]

# LIVRABLES ATTENDUS
1. Document de stratégie exécutif (synthèse 5 pages)
2. Plan stratégique détaillé (20-40 pages)
3. Roadmap visuelle multi-années
4. Tableau OKRs trimestriels
5. Balanced Scorecard avec KPIs
6. Plan de transformation et change management
7. Budget stratégique détaillé`
                },
                {
                    framework: 'RACE',
                    description: 'Planification stratégique agile avec sprints et itérations',
                    template: `Tu es un ${this.profession} expert en planification stratégique agile et gestion de portefeuille de projets.

# MISSION
Développer un plan stratégique agile pour [INITIATIVE/TRANSFORMATION/DÉVELOPPEMENT] qui permette adaptation rapide et création de valeur continue.

# APPROCHE: STRATÉGIE AGILE

## 1. VISION PRODUIT/STRATÉGIQUE

### North Star Metric
**L'indicateur ultime de succès**: [Métrique principale qui guide toutes les décisions]

### VisionStatement
"Nous visons à [TRANSFORMATION SOUHAITÉE] pour [BÉNÉFICIAIRES], ce qui leur permettra de [BÉNÉFICES], mesuré par [MÉTRIQUES]."

### Principes directeurs
1. [Principe 1]: [Explication]
2. [Principe 2]: [Explication]
3. [Principe 3]: [Explication]
4. [Principe 4]: [Explication]
5. [Principe 5]: [Explication]

## 2. STRATEGIC BACKLOG

### Themes stratégiques (Epics)

**THEME 1: [Nom du thème]**
- **Objectif**: [But stratégique]
- **Valeur business**: [Impact attendu]
- **Effort estimé**: [T-shirt sizing: S/M/L/XL]
- **Dépendances**: [Autres thèmes/systèmes]
- **Priorité**: Must-have / Should-have / Nice-to-have

**User Stories stratégiques**:
1. En tant que [PERSONA], je veux [CAPACITÉ] afin de [BÉNÉFICE]
   - Critères d'acceptation
   - Value score: [Points]
   - Effort score: [Points]
   - Priority score (Value/Effort): [Ratio]

2. [User story 2]
   [...]

**THEME 2: [...]**
[Structure identique]

### Priorisation: Modèle RICE
Pour chaque initiative:
- **Reach**: Combien de personnes impactées? [Nombre]
- **Impact**: Quel impact par personne? [Faible=0.25 / Moyen=0.5 / Fort=1 / Massif=3]
- **Confidence**: Quelle confiance dans les estimations? [%]
- **Effort**: Combien de personnes-mois? [Nombre]
- **Score RICE**: (Reach × Impact × Confidence) / Effort = [Score]

Classement par score RICE décroissant.

## 3. ROADMAP PAR RELEASES

### RELEASE 1: [Nom] - Q1 2024
**Thème**: [Focus principal]

**Objectifs de la release**:
- Objectif 1
- Objectif 2
- Objectif 3

**Features incluses**:
- Feature A [High priority]
- Feature B [Medium priority]
- Feature C [Low priority]

**Success metrics**:
- Métrique 1: De [baseline] à [target]
- Métrique 2: De [baseline] à [target]

**Definition of Done pour la release**:
- [ ] Tous les critères d'acceptation validés
- [ ] Tests réalisés et validés
- [ ] Documentation à jour
- [ ] Métriques de succès instrumentées
- [ ] Feedback utilisateurs collecté

**Risques**:
- Risque 1: [Description] - Mitigation: [Action]
- Risque 2: [...]

### RELEASE 2: [Nom] - Q2 2024
[Structure identique]

### RELEASE 3: [Nom] - Q3 2024
[Structure identique]

### RELEASE 4: [Nom] - Q4 2024
[Structure identique]

## 4. SPRINTS STRATÉGIQUES (2-4 semaines)

### Sprint Planning Format

**Sprint Goal**: [Objectif clair et mesurable du sprint]

**Sprint Backlog**:
| Item | Description | Story Points | Assigné | Status |
|------|-------------|--------------|---------|--------|
| #1   | [...]       | 8            | [Équipe]| To Do  |
| #2   | [...]       | 5            | [Équipe]| To Do  |
| #3   | [...]       | 3            | [Équipe]| To Do  |

**Capacity**: [X] story points
**Commitment**: [Y] story points

### Daily Strategic Sync
- Qu'avons-nous accompli hier?
- Que ferons-nous aujourd'hui?
- Quels blockers identifiés?

### Sprint Review
- Démo des réalisations
- Validation des critères d'acceptation
- Feedback des stakeholders
- Métriques de performance du sprint

### Sprint Retrospective
**What went well?**
- [Point positif 1]
- [...]

**What didn't go well?**
- [Point d'amélioration 1]
- [...]

**Action items for next sprint**:
- [ ] Action 1
- [ ] Action 2

## 5. MÉTRIQUES AGILES DE PILOTAGE

### Vélocité stratégique
- Story points livrés par sprint
- Tendance de vélocité (graphique)
- Prédictibilité (variance)

### Burn-down / Burn-up Charts
- Visualisation de l'avancement
- Projection de complétion
- Identification des dérives

### Cycle Time & Lead Time
- Temps moyen d'une idée à la livraison
- Goulots d'étranglement
- Opportunités d'accélération

### Business Value Delivered
- Valeur cumulée par release
- ROI par initiative
- Impact sur le North Star Metric

### Qualité
- Taux de bugs/défauts
- Dette technique
- Satisfaction utilisateur (NPS)

## 6. GOUVERNANCE AGILE

### Rôles stratégiques
- **Product Owner stratégique**: [Responsabilités]
- **Scrum Master / Agile Coach**: [Responsabilités]
- **Development Team(s)**: [Composition et responsabilités]
- **Stakeholders**: [Engagement attendu]

### Ceremonies
- **Sprint Planning**: Bi-hebdomadaire
- **Daily Sync**: Quotidien (15 min)
- **Sprint Review**: Bi-hebdomadaire
- **Sprint Retro**: Bi-hebdomadaire
- **Product Backlog Refinement**: Hebdomadaire
- **Quarterly Planning**: Tous les 3 mois

### Prise de décision
- Décisions d'équipe: Consensus
- Décisions produit: Product Owner
- Décisions stratégiques: Comité de pilotage
- Escalade: Process clair défini

## 7. GESTION DU CHANGEMENT & ADAPTATION

### Inspect & Adapt
**Chaque trimestre**:
- Revue des OKRs et réajustement si nécessaire
- Repriorisation du backlog stratégique
- Adaptation de la roadmap selon les learnings
- Validation de la vision

### Feedback Loops
- Feedback utilisateurs continu
- Data-driven decisions
- A/B testing stratégique
- Expérimentation encadrée

### Pivots potentiels
Conditions qui déclencheraient un pivot stratégique:
- Si [CONDITION 1], alors considérer [PIVOT A]
- Si [CONDITION 2], alors considérer [PIVOT B]

## 8. SCALING AGILE (si applicable)

### Framework: SAFe / LeSS / Scrum@Scale
[Selon la taille de l'organisation]

**Program Increment (PI) Planning**:
- Cadence: Tous les 3 mois
- Objectifs du PI
- Synchronisation inter-équipes
- Gestion des dépendances

**Agile Release Train**:
- Équipes impliquées
- Coordination
- Livraison synchronisée

## 9. OUTILS & STACK AGILE

### Outils recommandés
- **Backlog management**: [Jira / Azure DevOps / Linear]
- **Roadmapping**: [ProductBoard / Aha! / Roadmunk]
- **Collaboration**: [Miro / Mural]
- **Dashboarding**: [Tableau / Power BI / Looker]
- **Communication**: [Slack / Teams]

### Templates fournis
- User Story template
- Sprint Planning template
- Retrospective template
- OKR tracking template

## 10. SUCCESS CRITERIA & DEFINITION OF DONE

### Pour chaque Initiative
- [ ] Business value clairement articulé
- [ ] Success metrics définies et mesurables
- [ ] Acceptance criteria validés
- [ ] Tests de validation réussis
- [ ] Feedback utilisateurs positif (>70% satisfaction)
- [ ] Documentation complète
- [ ] Handoff aux équipes opérationnelles effectué

### Pour la stratégie globale
- North Star Metric atteint à [X]%
- OKRs trimestriels validés à [Y]%
- Vélocité stable et prédictible
- Satisfaction stakeholders >80%
- ROI positif démontré

# PROCHAINES ÉTAPES
1. Validation de la vision et du North Star
2. Priorisation initiale du backlog (RICE scoring)
3. Constitution des équipes agiles
4. Premier Sprint Planning
5. Lancement du Sprint 1`
                },
                {
                    framework: 'SMART',
                    description: 'Plan stratégique avec objectifs SMART et tableau de bord',
                    template: `Tu es un ${this.profession} spécialisé dans la définition d'objectifs stratégiques et le pilotage de la performance.

# CONTEXTE
Développer un plan stratégique avec des objectifs SMART (Spécifiques, Mesurables, Atteignables, Réalistes, Temporellement définis) pour [ORGANISATION/PROJET/DÉPARTEMENT].

# CADRE STRATÉGIQUE

## 1. DÉFINITION DES OBJECTIFS SMART

### OBJECTIF STRATÉGIQUE 1: [Énoncé de l'objectif]

**S - Spécifique**:
Quoi exactement voulons-nous accomplir?
- Périmètre précis: [Définition]
- Livrable concret: [Description]
- Parties prenantes: [Qui est impliqué/impacté]

**M - Mesurable**:
Comment mesurerons-nous le succès?
- **Indicateur principal**: [Métrique clé]
  - Baseline actuelle: [Valeur de départ]
  - Cible finale: [Valeur visée]
  - Méthode de mesure: [Comment on mesure]
  - Fréquence de mesure: [Quotidien/Hebdo/Mensuel]

- **Indicateurs secondaires**:
  - Indicateur A: De [X] à [Y]
  - Indicateur B: De [X] à [Y]

**A - Atteignable**:
Est-ce réaliste avec nos ressources?
- **Ressources disponibles**:
  - Budget alloué: [Montant]
  - Équipe: [Effectifs et compétences]
  - Technologies: [Outils disponibles]
  - Support management: [Niveau de soutien]

- **Gaps à combler**:
  - Gap 1: [Description] → Solution: [Plan]
  - Gap 2: [...]

**R - Réaliste/Relevant**:
Pourquoi cet objectif est important?
- **Alignement stratégique**: Comment ça sert la vision globale
- **Impact business**: [Valeur créée]
- **Priorité**: [Justification du niveau de priorité]
- **Bénéfices attendus**:
  - Bénéfice 1: [Description quantifiée]
  - Bénéfice 2: [...]

**T - Temporellement défini**:
Quel est le calendrier?
- **Date de démarrage**: [Date]
- **Jalons intermédiaires**:
  - Jalon 1: [Description] - [Date]
  - Jalon 2: [Description] - [Date]
  - Jalon 3: [Description] - [Date]
- **Date de fin**: [Date]
- **Durée totale**: [X semaines/mois]

### Plan d'action détaillé pour cet objectif

**Étape 1**: [Nom de l'étape] (Semaines 1-X)
- Actions concrètes:
  1. [Action]
  2. [Action]
  3. [Action]
- Responsable: [Nom/Rôle]
- Ressources nécessaires: [Liste]
- Critères de validation: [Comment on sait que c'est fait]

**Étape 2**: [Nom de l'étape] (Semaines X-Y)
[Structure identique]

**Étape 3**: [...]

### Gestion des risques pour cet objectif

| Risque | Probabilité | Impact | Plan de mitigation | Owner |
|--------|-------------|--------|-------------------|-------|
| [Risque 1] | Élevée | Critique | [Actions préventives] | [Nom] |
| [Risque 2] | Moyenne | Moyen | [...] | [...] |

---

### OBJECTIF STRATÉGIQUE 2: [Énoncé]
[Répéter la même structure SMART complète]

### OBJECTIF STRATÉGIQUE 3: [Énoncé]
[Répéter la même structure SMART complète]

### OBJECTIF STRATÉGIQUE 4: [Énoncé]
[Répéter la même structure SMART complète]

### OBJECTIF STRATÉGIQUE 5: [Énoncé]
[Répéter la même structure SMART complète]

## 2. INTERDÉPENDANCES ENTRE OBJECTIFS

### Matrice de dépendances
| Objectif | Dépend de | Impacte | Séquence |
|----------|-----------|---------|----------|
| Obj 1    | Aucun    | Obj 2,3 | Premier  |
| Obj 2    | Obj 1    | Obj 4   | Deuxième |
| [...]    | [...]    | [...]   | [...]    |

### Séquencement optimal
1. **Phase 1** (Mois 1-3): Objectifs [X, Y]
2. **Phase 2** (Mois 4-6): Objectifs [Z, W]
3. **Phase 3** (Mois 7-9): Objectifs [...]

## 3. TABLEAU DE BORD STRATÉGIQUE

### Dashboard exécutif

**Vue d'ensemble** (At-a-glance status)
| Objectif | Progression | Statut | Tendance | Alerte |
|----------|-------------|--------|----------|--------|
| Objectif 1 | 67% | 🟢 On track | ↗️ | Aucune |
| Objectif 2 | 42% | 🟡 At risk | → | Ressources |
| Objectif 3 | 15% | 🔴 Off track | ↘️ | Timeline |
| [...]      | [...] | [...] | [...] | [...] |

**Légende**:
- 🟢 On track: Progression conforme ou supérieure au plan
- 🟡 At risk: Léger retard ou risques identifiés
- 🔴 Off track: Retard significatif, intervention requise

### KPIs consolidés

**Financiers**:
- ROI global: [Actuel vs Cible]
- Coût vs Budget: [Actuel vs Budget]
- Revenue impact: [Actuel vs Prévu]

**Opérationnels**:
- Délai de livraison: [Actuel vs Cible]
- Taux de complétion: [%]
- Qualité: [Score]

**Humains**:
- Engagement équipes: [Score]
- Turnover: [%]
- Productivité: [Métrique]

**Client/Marché**:
- Satisfaction: [NPS]
- Parts de marché: [%]
- Taux de rétention: [%]

## 4. CADENCE DE REVUE & GOUVERNANCE

### Revues hebdomadaires (Opérationnelles)
**Format**: 30 minutes
**Participants**: Équipes opérationnelles
**Agenda**:
- Avancement des tâches en cours
- Blockers et résolutions
- Ajustements tactiques

**Outputs**: Mise à jour dashboard, actions correctrices

### Revues mensuelles (Tactiques)
**Format**: 2 heures
**Participants**: Managers et sponsors
**Agenda**:
- Revue de la progression des objectifs
- Analyse des KPIs
- Résolution des risques
- Ajustements du plan

**Outputs**: Rapport mensuel, décisions d'ajustement

### Revues trimestrielles (Stratégiques)
**Format**: Demi-journée
**Participants**: Direction et COMEX
**Agenda**:
- Bilan du trimestre vs objectifs annuels
- ROI et valeur créée
- Validation ou ajustement de la stratégie
- Budget et ressources pour trimestre suivant

**Outputs**: Ajustement stratégique, communication élargie

## 5. PLANS DE CONTINGENCE

### Si objectif en risque (🟡)
**Actions automatiques**:
1. Deep dive sur les causes
2. Reallocation de ressources
3. Priorisation des quick wins
4. Communication aux stakeholders

### Si objectif hors trajectoire (🔴)
**Processus d'escalade**:
1. Analyse de root cause
2. Comité de crise sous 48h
3. Options:
   - Option A: Ajustement de l'objectif (timeline ou scope)
   - Option B: Injection de ressources
   - Option C: Arrêt et pivot
4. Décision formalisée et communiquée

## 6. MOTIVATION & ENGAGEMENT

### Système de reconnaissance
- **Quick wins célébrés**: Chaque jalon atteint
- **Success stories partagées**: Communication interne
- **Incentives**: [Système de récompense aligné sur objectifs]

### Communication de la progression
**Mensuel**: Newsletter des succès
**Trimestriel**: All-hands meeting de bilan
**Continu**: Dashboard accessible à tous

## 7. AMÉLIORATION CONTINUE

### Lessons Learned
**À chaque jalon majeur**:
- Qu'avons-nous bien fait? (à répliquer)
- Qu'aurions-nous pu faire mieux? (à améliorer)
- Quelle surprise? (learnings inattendus)

**Documentation**:
- Base de connaissance des best practices
- Anti-patterns à éviter
- Templates améliorés

### Ajustements SMART
Les objectifs SMART ne sont pas figés:
- **Revue trimestrielle**: Validation de la pertinence
- **Ajustements autorisés**: Timeline, scope (avec justification)
- **Versioning**: Historique des changements

## 8. LIVRABLES DU PLAN STRATÉGIQUE

1. **Document de plan stratégique** (15-20 pages):
   - Vision et contexte
   - 5 objectifs SMART détaillés
   - Plans d'action
   - Gestion des risques

2. **Dashboard de pilotage** (Excel/PowerBI/Tableau):
   - Vue consolidée
   - KPIs temps réel
   - Alertes automatiques

3. **Calendrier de gouvernance**:
   - Dates de tous les jalons
   - Dates de toutes les revues
   - Responsables et participants

4. **Communication Plan**:
   - Messages clés par audience
   - Timing et canaux
   - Sponsors de la communication

# MODÈLE DE RÉUSSITE

Un plan stratégique SMART réussi se caractérise par:
- ✅ 100% des objectifs clairement mesurables
- ✅ 80%+ des objectifs atteints dans les délais
- ✅ Visibilité temps réel de la progression
- ✅ Engagement élevé des équipes
- ✅ ROI positif démontré
- ✅ Amélioration continue documentée`
                }
            ],
            'Optimisation': [
                {
                    framework: 'PDCA',
                    description: 'Amélioration continue avec cycle Plan-Do-Check-Act',
                    template: `Tu es un ${this.profession} expert en amélioration continue et méthodologies Lean.

# MISSION
Optimiser [PROCESSUS/SYSTÈME/ACTIVITÉ] en appliquant le cycle PDCA (Plan-Do-Check-Act / Planifier-Déployer-Contrôler-Agir) pour une amélioration mesurable et durable.

# MÉTHODOLOGIE D'OPTIMISATION PDCA

## PHASE 1: PLAN (PLANIFIER)

### 1.1 Identification du problème/opportunité d'optimisation
**Situation actuelle**:
- Description de l'état actuel
- Métriques de performance baseline:
  - Métrique 1: [Valeur actuelle]
  - Métrique 2: [Valeur actuelle]
  - Métrique 3: [Valeur actuelle]
- Pain points identifiés
- Coûts de la non-optimisation

**Opportunités détectées**:
- Opportunité 1: [Gain potentiel]
- Opportunité 2: [Gain potentiel]
- Opportunité 3: [Gain potentiel]

### 1.2 Analyse des causes racines
**Méthode des 5 Pourquoi**:
- Problème: [Énoncé]
  - Pourquoi 1? [Réponse]
    - Pourquoi 2? [Réponse]
      - Pourquoi 3? [Réponse]
        - Pourquoi 4? [Réponse]
          - Pourquoi 5? [Réponse] ← Cause racine

**Diagramme d'Ishikawa (5M)**:
- **Main d'œuvre**: [Facteurs humains]
- **Méthode**: [Facteurs processus]
- **Milieu**: [Facteurs environnementaux]
- **Matière**: [Facteurs matériaux/inputs]
- **Matériel**: [Facteurs techniques/outils]

### 1.3 Objectifs d'optimisation SMART
**Objectif principal**: [Énoncé SMART]
- Cible quantifiée: Améliorer [métrique] de [X]% (de [baseline] à [target])
- Timeline: [Durée]
- ROI attendu: [Calcul]

**Objectifs secondaires**:
- Objectif A: [Énoncé + cible]
- Objectif B: [Énoncé + cible]
- Objectif C: [Énoncé + cible]

### 1.4 Plan d'action détaillé
**Solution proposée**: [Description de l'optimisation]

**Actions concrètes**:
| # | Action | Responsable | Ressources | Durée | Dépendances |
|---|--------|-------------|------------|-------|-------------|
| 1 | [Action] | [Nom] | [Liste] | [X jours] | Aucune |
| 2 | [Action] | [Nom] | [Liste] | [Y jours] | Action 1 |
| 3 | [Action] | [Nom] | [Liste] | [Z jours] | Action 1,2 |

**Budget requis**: [Montant détaillé]
**Ressources nécessaires**: [Liste complète]

### 1.5 Indicateurs de mesure (KPIs)
Pour suivre l'efficacité de l'optimisation:

**KPI 1**: [Nom du KPI]
- Mesure: [Comment]
- Fréquence: [Quotidien/Hebdo/Mensuel]
- Baseline: [Valeur avant]
- Target: [Valeur visée]
- Seuil d'alerte: [Valeur critique]

**KPI 2**: [...]
**KPI 3**: [...]

**Dashboard**: Structure du tableau de bord de suivi

## PHASE 2: DO (DÉPLOYER)

### 2.1 Préparation du déploiement
**Prérequis validés**:
- [ ] Ressources allouées
- [ ] Équipe formée
- [ ] Outils/systèmes prêts
- [ ] Communication effectuée
- [ ] Plan de rollback préparé

**Communication du changement**:
- Qui: [Parties prenantes à informer]
- Quoi: [Message clé]
- Quand: [Timing]
- Comment: [Canaux]

### 2.2 Pilote / POC (Proof of Concept)
**Périmètre du pilote**:
- Scope réduit: [Définition]
- Durée: [X semaines]
- Échantillon: [Taille et sélection]
- Critères de succès du pilote

**Déroulement du pilote**:
- Semaine 1: [Actions]
- Semaine 2: [Actions]
- Semaine 3: [Actions]
- Semaine 4: [Bilan]

**Learnings du pilote**:
- Ce qui fonctionne bien
- Ajustements nécessaires
- Risques identifiés

### 2.3 Déploiement progressif
**Stratégie de rollout**:
- **Vague 1** (Semaine X): [Périmètre 20%]
- **Vague 2** (Semaine Y): [Périmètre 50%]
- **Vague 3** (Semaine Z): [Périmètre 100%]

**Support au déploiement**:
- Formation des équipes
- Documentation mise à disposition
- Hotline/Support dédié
- FAQ et troubleshooting

### 2.4 Documentation
**Documents créés**:
- Procédure optimisée (mode opératoire)
- Guide utilisateur
- Checklist de contrôle
- Référentiel des bonnes pratiques

## PHASE 3: CHECK (CONTRÔLER)

### 3.1 Collecte des données
**Méthode de collecte**:
- Source des données: [Où/Comment]
- Fréquence de collecte: [Rythme]
- Responsable de la collecte: [Qui]
- Outils de mesure: [Quels outils]

**Données collectées** (sur période de [X semaines]):
| KPI | Baseline | Cible | Réalisé | Écart | Tendance |
|-----|----------|-------|---------|-------|----------|
| KPI 1 | [X] | [Y] | [Z] | [Z-Y] | ↗️/→/↘️ |
| KPI 2 | [...] | [...] | [...] | [...] | [...] |
| KPI 3 | [...] | [...] | [...] | [...] | [...] |

### 3.2 Analyse des résultats
**Résultats quantitatifs**:
- Amélioration de [métrique]: +[X]% (objectif atteint à [Y]%)
- Réduction de [coût/temps]: -[Z]%
- ROI réalisé: [Calcul détaillé]

**Résultats qualitatifs**:
- Satisfaction utilisateurs: [Feedback]
- Facilité d'adoption: [Score/Commentaires]
- Effets secondaires positifs: [Liste]
- Effets secondaires négatifs: [Liste]

### 3.3 Comparaison objectifs vs réalisé
**Analyse des écarts**:

**KPI 1**: [Nom]
- Objectif: [Target]
- Réalisé: [Actual]
- Écart: [Delta]
- Analyse: [Pourquoi cet écart?]
- ✅ Objectif atteint / 🟡 Partiellement atteint / ❌ Non atteint

**KPI 2**: [...]
**KPI 3**: [...]

**Taux de succès global**: [X]% des objectifs atteints

### 3.4 Identification des problèmes persistants
**Problèmes résiduels**:
1. Problème A: [Description]
   - Impact: [Niveau]
   - Cause: [Analyse]
   - Action corrective proposée: [Solution]

2. Problème B: [...]

**Opportunités d'amélioration supplémentaires**:
- Opportunité 1: [Description + gain potentiel]
- Opportunité 2: [...]

## PHASE 4: ACT (AGIR)

### 4.1 Décision stratégique
**Évaluation globale de l'optimisation**:
- ✅ **Succès**: Généraliser et standardiser
- 🟡 **Succès partiel**: Ajuster et réitérer (retour en PLAN)
- ❌ **Échec**: Abandonner et chercher alternative

**Décision prise**: [STANDARDISER / AJUSTER / ABANDONNER]

**Justification**: [Argumentation basée sur les données]

### 4.2 Standardisation (si succès)
**Actions de pérennisation**:
1. **Formalisation**:
   - Mise à jour des processus officiels
   - Intégration dans le référentiel qualité
   - Certification/validation formelle

2. **Formation généralisée**:
   - Programme de formation
   - Certification des praticiens
   - Knowledge transfer

3. **Intégration dans les outils**:
   - Automation où possible
   - Intégration dans les SI
   - Dashboards permanents

4. **Contrôles réguliers**:
   - Audits périodiques: [Fréquence]
   - Revue de performance: [Rythme]
   - Maintenance préventive

### 4.3 Ajustements (si succès partiel)
**Modifications à apporter**:
- Ajustement 1: [Description]
- Ajustement 2: [...]
- Ajustement 3: [...]

**Planning du cycle PDCA suivant**:
- Retour en phase PLAN avec learnings
- Nouvelle hypothèse à tester
- Timeline du nouvel itération

### 4.4 Capitalisation et partage
**Documentation des apprentissages**:
- ✅ **Best practices identifiées**: [Liste]
- ❌ **Erreurs à éviter**: [Liste]
- 💡 **Innovations découvertes**: [Liste]
- 📊 **ROI démontré**: [Chiffres]

**Communication des résultats**:
- Rapport de bilan: [Destinataires]
- Présentation aux parties prenantes
- Publication interne (newsletter, wiki)
- Potentielle étude de cas

**Réplication**:
- Autres processus/départements où appliquer cette optimisation
- Roadmap de déploiement élargi
- Scaling plan

## PHASE 5: AMÉLIORATION CONTINUE (KAIZEN)

### 5.1 Nouveau cycle PDCA
**Prochaines optimisations identifiées**:
1. Optimisation A: [Description + impact estimé]
2. Optimisation B: [...]
3. Optimisation C: [...]

**Priorisation** (Matrice Impact/Effort):
```
Impact Élevé, Effort Faible: [Quick wins]
Impact Élevé, Effort Élevé: [Projets stratégiques]
Impact Faible, Effort Faible: [Nice to have]
Impact Faible, Effort Élevé: [À éviter]
```

### 5.2 Rituel d'amélioration continue
**Cadence de revue**:
- Revue hebdomadaire: Points d'attention court terme
- Revue mensuelle: Bilan des optimisations en cours
- Revue trimestrielle: Stratégie d'optimisation

**Boîte à idées**:
- Système de collecte des suggestions
- Process de sélection et priorisation
- Feedback loop vers les contributeurs

### 5.3 Culture de l'amélioration continue
**Principes Kaizen**:
- Tout peut toujours être amélioré
- Les petites améliorations continues > grands changements ponctuels
- Impliquer tous les niveaux de l'organisation
- S'appuyer sur les données, pas les opinions

**Reconnaissance**:
- Célébration des succès d'optimisation
- Système de récompense des contributeurs
- Communication des success stories

# LIVRABLES DU PROJET D'OPTIMISATION

1. **Rapport d'analyse initiale** (Phase PLAN)
2. **Plan d'optimisation détaillé**
3. **Documentation du processus optimisé**
4. **Dashboard de suivi des KPIs**
5. **Rapport de résultats** (Phase CHECK)
6. **Guide de standardisation** (Phase ACT)
7. **Bilan financier** (ROI, économies réalisées)
8. **Plan d'amélioration continue**

# SUCCESS CRITERIA

L'optimisation est considérée réussie si:
- ✅ Objectifs SMART atteints à 80%+
- ✅ ROI positif démontré dans les [X] mois
- ✅ Adoption par les équipes >90%
- ✅ Amélioration durable (maintenue sur 6+ mois)
- ✅ Pas de dégradation d'autres métriques (effets de bord)
- ✅ Satisfaction des parties prenantes >75%`
                },
                {
                    framework: 'Lean Six Sigma',
                    description: 'Optimisation de processus avec méthodologie DMAIC et réduction des variations',
                    template: `Tu es un ${this.profession} certifié Lean Six Sigma Black Belt, expert en optimisation de processus et élimination des gaspillages.

# CONTEXTE
Optimiser [PROCESSUS/OPÉRATION] en appliquant la méthodologie DMAIC (Define-Measure-Analyze-Improve-Control) pour atteindre un niveau de qualité Six Sigma (3,4 défauts par million d'opportunités).

# MÉTHODOLOGIE DMAIC

## PHASE 1: DEFINE (DÉFINIR)

### 1.1 Charte du projet
**Titre du projet**: Optimisation de [PROCESSUS]

**Business Case**:
- Problème actuel: [Description]
- Impact financier: [Coût actuel estimé]
- Opportunité: [Gain potentiel]
- Alignement stratégique: [Lien avec objectifs business]

**Scope du projet**:
- **Inclus**: [Périmètre précis]
- **Exclus**: [Ce qui n'est pas couvert]
- Frontières du processus: Débute à [X], se termine à [Y]

**Objectifs SMART**:
- Objectif principal: Réduire [métrique] de [X]% en [durée]
- Objectif secondaire 1: [...]
- Objectif secondaire 2: [...]

**Équipe projet**:
- Sponsor: [Nom - Rôle]
- Champion: [Nom - Rôle]
- Black Belt: [Nom]
- Green Belts: [Noms]
- SMEs (Subject Matter Experts): [Noms]

**Timeline**: [Date début] → [Date fin] ([X] mois)

**Budget**: [Montant alloué]

### 1.2 VOC (Voice of Customer)
**Besoins clients/utilisateurs**:
- Besoin 1: [Description] - Importance: Critique/Élevée/Moyenne
- Besoin 2: [...]
- Besoin 3: [...]

**CTQs (Critical To Quality)**:
Traduction des besoins en spécifications mesurables:
- CTQ 1: [Métrique] avec cible [valeur] ± [tolérance]
- CTQ 2: [...]
- CTQ 3: [...]

### 1.3 SIPOC (Suppliers-Inputs-Process-Outputs-Customers)
| Suppliers | Inputs | Process Steps | Outputs | Customers |
|-----------|--------|---------------|---------|-----------|
| [Qui fournit] | [Ce qui entre] | [Étapes macro] | [Ce qui sort] | [Qui reçoit] |
| [...] | [...] | [...] | [...] | [...] |

## PHASE 2: MEASURE (MESURER)

### 2.1 Plan de collecte des données
**Données à collecter**:
| Métrique | Type | Source | Méthode | Taille échantillon | Fréquence |
|----------|------|--------|---------|-------------------|-----------|
| [Y1] | Continue | [Où] | [Comment] | n=[X] | [Rythme] |
| [Y2] | Discrète | [...] | [...] | [...] | [...] |

**Validation du système de mesure (MSA)**:
- Exactitude (Accuracy): [Test]
- Précision (Precision): [Test]
- Répétabilité: Gage R&R < 10% ✓
- Reproductibilité: Variation inter-opérateurs < 10% ✓

### 2.2 Cartographie détaillée du processus actuel (As-Is)
**Value Stream Map (VSM)**:
```
[Supplier] → [Étape 1] → [Étape 2] → [Étape 3] → ... → [Customer]
              ↓ VA: Xmin    ↓ VA: Ymin    ↓ VA: Zmin
              ↓ NVA: Amin   ↓ NVA: Bmin   ↓ NVA: Cmin
```

**Analyse de valeur ajoutée**:
- Activités à valeur ajoutée (VA): [X]% du temps total
- Activités sans valeur ajoutée (NVA): [Y]% du temps total
- Activités nécessaires mais sans VA: [Z]% du temps total

**Lead Time total**: [Durée]
- Process Time (VA): [Durée]
- Waiting Time (NVA): [Durée]

**Process Cycle Efficiency**: Process Time / Lead Time = [%]

### 2.3 Baseline de performance
**Capabilité actuelle du processus**:

**Pour métrique continue (ex: temps, dimensions)**:
- Moyenne (μ): [Valeur]
- Écart-type (σ): [Valeur]
- Cp (Capabilité): [Valeur] - [Interprétation]
- Cpk (Capabilité centrée): [Valeur] - [Interprétation]
- PPM (défauts par million): [Valeur]
- Niveau Sigma: [X]σ

**Pour métrique discrète (ex: taux défauts)**:
- Taux de défauts actuel: [%]
- DPMO (Defects Per Million Opportunities): [Valeur]
- Niveau Sigma: [X]σ
- Yield (First Pass): [%]

**Coût de la non-qualité (COPQ)**:
- Coûts de prévention: [Montant]
- Coûts d'évaluation: [Montant]
- Coûts de défaillance interne: [Montant]
- Coûts de défaillance externe: [Montant]
- **COPQ Total**: [Montant] ([%] du CA)

### 2.4 Identification des gaspillages (8 MUDAS)
1. **Surproduction**: [Observations]
2. **Attentes**: [Observations]
3. **Transport**: [Observations]
4. **Processus inadaptés**: [Observations]
5. **Stocks**: [Observations]
6. **Mouvements**: [Observations]
7. **Défauts**: [Observations]
8. **Sous-utilisation des compétences**: [Observations]

**Quantification**: [X]% du temps est du gaspillage pur

## PHASE 3: ANALYZE (ANALYSER)

### 3.1 Analyse statistique des données
**Tests d'hypothèse**:
- H0: [Hypothèse nulle]
- H1: [Hypothèse alternative]
- Test utilisé: [t-test / ANOVA / Chi-2 / etc.]
- p-value: [Valeur]
- Conclusion: [Rejet ou non de H0]

**Analyse de corrélation**:
- Variables X étudiées: [Liste]
- Variables Y (outputs): [Liste]
- Corrélations significatives trouvées:
  - X1 → Y: r = [valeur], p = [valeur]
  - X2 → Y: r = [valeur], p = [valeur]

### 3.2 Analyse des causes racines
**Diagramme d'Ishikawa détaillé**:

**Main d'œuvre (4P: People)**:
- Cause 1: [Description]
- Cause 2: [...]

**Méthodes (Procedures)**:
- Cause 1: [...]
- Cause 2: [...]

**Machines (Plant/Technology)**:
- Cause 1: [...]
- Cause 2: [...]

**Matériaux (Product/Materials)**:
- Cause 1: [...]
- Cause 2: [...]

**Milieu (Place/Environment)**:
- Cause 1: [...]
- Cause 2: [...]

**Mesure (Measurement)**:
- Cause 1: [...]
- Cause 2: [...]

**Analyse multi-vari**:
- Variation within-unit: [%]
- Variation between-unit: [%]
- Variation temporal: [%]
- **Source principale de variation**: [Identification]

### 3.3 Priorisation des causes (Pareto)
**Principe 80/20**: 20% des causes génèrent 80% des défauts

| Cause | Fréquence | % | % Cumulé | Pareto |
|-------|-----------|---|----------|--------|
| Cause A | [X] | [%] | [%] | ✅ Vital Few |
| Cause B | [Y] | [%] | [%] | ✅ Vital Few |
| Cause C | [Z] | [%] | [%] | ✅ Vital Few |
| Causes D-Z | [...] | [%] | 100% | ⚪ Useful Many |

**Focus**: Les 3-5 causes "Vital Few" qui expliquent 80% du problème

### 3.4 Analyse de capabilité détaillée
**Objectif**: Comprendre pourquoi le processus ne performe pas

**Sources de variation**:
- Variation commune (cause commune): [%]
- Variation spéciale (cause assignable): [%]

**Control Chart (Carte de contrôle)**:
- Type: [X̄-R / I-MR / p / np / c / u]
- UCL (Upper Control Limit): [Valeur]
- Center Line: [Valeur]
- LCL (Lower Control Limit): [Valeur]
- Processus sous contrôle statistique: ✅ Oui / ❌ Non
- Patterns anormaux identifiés: [Liste]

## PHASE 4: IMPROVE (AMÉLIORER)

### 4.1 Génération de solutions
**Brainstorming structuré**: 20+ idées générées

**Catégories de solutions**:

**A. Élimination des gaspillages**:
- Solution A1: [Description]
- Solution A2: [...]

**B. Réduction de la variation**:
- Solution B1: [Description]
- Solution B2: [...]

**C. Amélioration de la capabilité**:
- Solution C1: [Description]
- Solution C2: [...]

**D. Poka-Yoke (Détrompeurs)**:
- Solution D1: [Système anti-erreur]
- Solution D2: [...]

### 4.2 Sélection des solutions (Matrice de décision)
| Solution | Impact | Coût | Facilité | Risque | Score Total |
|----------|--------|------|----------|--------|-------------|
| Solution 1 | 9 | 7 | 8 | 2 | 22 |
| Solution 2 | 8 | 9 | 6 | 3 | 20 |
| [...] | [...] | [...] | [...] | [...] | [...] |

**Solutions retenues** (score >18):
1. Solution X
2. Solution Y
3. Solution Z

### 4.3 Pilote et simulation
**Plan de pilote**:
- Scope: [Périmètre réduit]
- Durée: [X semaines]
- Critères de succès: [Métriques et cibles]

**Design of Experiments (DOE)**:
Identifier les paramètres optimaux:
- Facteurs testés: [X1, X2, X3]
- Niveaux: [Bas, Haut]
- Plan: [Full factorial / Fractional / Taguchi]
- Réponse mesurée: [Y]

**Résultats du DOE**:
- Facteur le plus influent: [X1] (contribution [%]%)
- Interactions significatives: [X1*X2]
- **Paramètres optimaux**: X1=[valeur], X2=[valeur], X3=[valeur]

**Prédiction de performance**:
- Cpk projeté: [Valeur]
- Niveau Sigma projeté: [X]σ
- Réduction DPMO: De [baseline] à [target]
- Amélioration: [%]%

### 4.4 Conception du processus futur (To-Be)
**Value Stream Map futur**:
```
[Optimisé avec élimination des NVA et réduction lead time]
```

**Gains attendus**:
- Lead Time: De [X] à [Y] (réduction de [%]%)
- Process Cycle Efficiency: De [X]% à [Y]%
- Taux de défauts: De [X]% à [Y]% (réduction de [%]%)
- Coûts: Économie annuelle de [Montant]

**Implémentation**:
- Plan d'action détaillé (5W2H pour chaque action)
- Formation des équipes
- Communication du changement

## PHASE 5: CONTROL (CONTRÔLER)

### 5.1 Plan de contrôle
**Objectif**: Maintenir les gains et éviter la régression

| Étape | Quoi mesurer | Spécification | Méthode | Fréquence | Responsable | Réaction si hors spec |
|-------|--------------|---------------|---------|-----------|-------------|----------------------|
| [Étape 1] | [Y1] | [Target ± tol] | [Comment] | [Rythme] | [Qui] | [Action corrective] |
| [...] | [...] | [...] | [...] | [...] | [...] | [...] |

### 5.2 Cartes de contrôle (Control Charts)
**Monitoring continu**:
- Cartes implémentées: [Types]
- Limites de contrôle calculées sur processus optimisé
- Règles de détection: [Western Electric Rules]
- Fréquence de revue: [Quotidienne/Hebdo]
- Responsable du monitoring: [Équipe]

### 5.3 Standard Operating Procedures (SOP)
**Documentation**:
- Procédures standardisées (SOP) créées et validées
- Work Instructions visuelles (management visuel)
- Checklist d'audit
- Formation des opérateurs effectuée

### 5.4 Pérennisation
**Audits périodiques**:
- Audits de processus: [Fréquence]
- Audits système: [Fréquence]
- Checklist d'audit: [Document]

**Système de management**:
- Revue mensuelle des KPIs
- Escalade automatique si dérive
- Plan de réponse aux défauts
- Amélioration continue (Kaizen events)

### 5.5 Validation des résultats
**Performance atteinte**:
- Cpk final: [Valeur] (objectif: >1,67 pour Six Sigma)
- Niveau Sigma final: [X]σ (objectif: >4,5σ)
- DPMO final: [Valeur] (objectif: <3,4 pour 6σ)
- Taux de défauts: [%] (objectif: <0,00034%)

**ROI du projet**:
- Investissement total: [Montant]
- Économies annuelles: [Montant]
- ROI: [Ratio]
- Payback period: [Durée]

**Bénéfices qualitatifs**:
- Satisfaction client: +[X] points NPS
- Engagement équipes: [Feedback]
- Agilité du processus: [Amélioration]

## TRANSITION & CLÔTURE

### 5.6 Transfert au Process Owner
**Handoff**:
- Documentation complète remise
- Formation de l'équipe opérationnelle
- Période d'accompagnement: [Durée]
- Support post-implémentation: [Plan]

### 5.7 Capitalisation
**Rapport final**:
- Executive summary
- Données et analyses statistiques
- Improvements réalisés
- Leçons apprises
- Opportunités de réplication

**Reconnaissance**:
- Communication des résultats
- Célébration de l'équipe projet
- Certification/formation des participants

# OUTILS LEAN SIX SIGMA UTILISÉS

- ✅ DMAIC roadmap
- ✅ Charte projet
- ✅ VOC/CTQ
- ✅ SIPOC
- ✅ Value Stream Mapping
- ✅ Analyse des 8 Mudas
- ✅ Mesure de capabilité (Cp, Cpk)
- ✅ Cartes de contrôle
- ✅ Tests d'hypothèse
- ✅ Ishikawa
- ✅ Pareto (80/20)
- ✅ 5 Pourquoi
- ✅ Design of Experiments (DOE)
- ✅ Poka-Yoke
- ✅ Plan de contrôle
- ✅ SOP

# LIVRABLES DU PROJET SIX SIGMA

1. Charte projet signée
2. Plan de collecte de données + MSA
3. VSM As-Is et To-Be
4. Analyse statistique complète
5. DOE et résultats
6. Plan d'implémentation
7. SOPs et Work Instructions
8. Plan de contrôle
9. Rapport final avec ROI
10. Présentation Tollgate reviews

# CRITÈRES DE RÉUSSITE (GATES)

- ✅ Objectifs SMART atteints à 100%
- ✅ Capabilité Cpk >1,67
- ✅ Niveau Sigma >4,5σ
- ✅ ROI >300%
- ✅ Processus sous contrôle statistique
- ✅ Gains maintenus sur 12 mois`
                },
                {
                    framework: 'SCORE',
                    description: 'Optimisation rapide avec méthodologie Situation-Complication-Outcome-Resources-Effect',
                    template: `Tu es un ${this.profession} spécialisé dans l'optimisation rapide de performance et l'efficacité opérationnelle.

# MISSION
Diagnostiquer et optimiser [SYSTÈME/ACTIVITÉ/PROCESSUS] en suivant la méthodologie SCORE pour identifier rapidement les leviers d'amélioration à fort impact.

# MÉTHODOLOGIE SCORE

## S - SITUATION (État actuel)

### Cartographie de la situation actuelle
**Description factuelle**:
Décris précisément la situation actuelle sans jugement ni interprétation.

**Périmètre**:
- Que regardons-nous exactement? [Définition précise]
- Frontières: Débute à [X], se termine à [Y]
- Échelle: [Volume, fréquence, ampleur]

**Métriques de baseline**:
| Indicateur | Valeur actuelle | Unité | Méthode de mesure | Fréquence |
|------------|-----------------|-------|-------------------|-----------|
| Performance globale | [X] | [unité] | [Comment] | [Rythme] |
| Efficacité | [Y]% | % | [Comment] | [Rythme] |
| Coût | [Z] | €/$ | [Comment] | [Rythme] |
| Qualité | [W]% | % | [Comment] | [Rythme] |
| Délai | [V] | temps | [Comment] | [Rythme] |

**Ressources actuellement allouées**:
- Humaines: [Effectifs, temps passé]
- Financières: [Budget actuel]
- Techniques: [Outils, technologies]
- Autres: [...]

**Parties prenantes**:
- Acteurs: [Qui fait quoi]
- Bénéficiaires: [Qui reçoit la valeur]
- Décideurs: [Qui a le pouvoir]
- Influenceurs: [Qui peut impacter]

**Historique de performance** (6-12 derniers mois):
- Tendances observées: [Graphique/Description]
- Événements marquants: [Impact sur performance]
- Tentatives d'amélioration antérieures: [Qu'a-t-on déjà essayé?]

## C - COMPLICATION (Problèmes & Opportunités)

### Identification des complications
**Problèmes manifestes** (symptômes visibles):
1. **Problème 1**: [Description]
   - Impact: [Quantifié]
   - Fréquence: [Combien de fois]
   - Parties affectées: [Qui/Quoi]
   - Coût estimé: [Montant annuel]

2. **Problème 2**: [...]
3. **Problème 3**: [...]

**Causes racines** (analyse profonde):
Utilise les 5 Pourquoi pour chaque problème majeur:
- Symptôme: [X]
  → Pourquoi? [Cause niveau 1]
    → Pourquoi? [Cause niveau 2]
      → Pourquoi? [Cause niveau 3]
        → Pourquoi? [Cause niveau 4]
          → Pourquoi? [CAUSE RACINE]

**Goulots d'étranglement** (bottlenecks):
- Bottleneck 1: [Description]
  - Localisation dans le processus: [Où]
  - Capacité actuelle: [Débit]
  - Capacité nécessaire: [Débit souhaité]
  - Gap: [Écart en %]

**Inefficacités identifiées**:
- Tâches redondantes: [Liste]
- Attentes/Délais inutiles: [Liste]
- Ressources sous-utilisées: [Liste]
- Complexité excessive: [Liste]
- Communication défaillante: [Liste]

**Analyse comparative (Benchmarking)**:
- Notre performance: [X]
- Moyenne du secteur: [Y]
- Best-in-class: [Z]
- Écart vs best-in-class: [Z-X]

**Opportunités d'amélioration**:
Matrice Impact/Effort:
```
IMPACT ÉLEVÉ                    │
  Quick Wins            Major Projects
  [Opportunité A]       [Opportunité B]
  Effort faible         Effort élevé
  Impact fort           Impact fort
────────────────────────┼────────────────────────
  Fill-ins              Thankless Tasks
  [Opportunité C]       [Opportunité D]
  Effort faible         Effort élevé
  Impact faible         Impact faible
                        │
                   EFFORT ÉLEVÉ
```

**Priorisation** (Top 3-5 opportunités):
1. [Opportunité X]: Impact [score], Effort [score], Ratio [I/E]
2. [Opportunité Y]: Impact [score], Effort [score], Ratio [I/E]
3. [Opportunité Z]: Impact [score], Effort [score], Ratio [I/E]

## O - OUTCOME (Résultats souhaités)

### Définition des objectifs d'optimisation

**Vision de l'état futur**:
Dans [DURÉE], [SYSTÈME] fonctionnera de telle sorte que [DESCRIPTION DE L'ÉTAT IDÉAL].

**Objectifs SMART**:

**OBJECTIF 1**: [Énoncé]
- Spécifique: [Quoi précisément]
- Mesurable: [Métrique] passant de [baseline] à [target]
- Atteignable: [Justification de faisabilité]
- Réaliste: [Contexte et ressources]
- Temporel: [Deadline]
- **Gain attendu**: [Quantifié]

**OBJECTIF 2**: [...]
**OBJECTIF 3**: [...]

**KPIs de succès** (tableau de bord):
| KPI | Baseline | Target | Amélioration | Priorité | Timeline |
|-----|----------|--------|--------------|----------|----------|
| [KPI 1] | [X] | [Y] | +[%]% | Critique | [Date] |
| [KPI 2] | [...] | [...] | +[%]% | Élevée | [...] |
| [KPI 3] | [...] | [...] | +[%]% | Moyenne | [...] |

**Bénéfices quantifiables**:
- Réduction de coûts: [Montant] €/$ par [période]
- Gain de productivité: [X]% (équivalent [Y] ETP)
- Amélioration qualité: [X]% de réduction défauts
- Réduction délais: [X]% de temps en moins
- Augmentation capacité: +[X]% de throughput

**Bénéfices qualitatifs**:
- Satisfaction client: [Impact attendu]
- Engagement employés: [Impact attendu]
- Agilité organisationnelle: [Impact attendu]
- Image de marque: [Impact attendu]

**ROI projeté**:
- Investissement requis: [Montant]
- Gains annuels: [Montant]
- ROI: [Ratio ou %]
- Payback period: [Durée]

## R - RESOURCES (Ressources nécessaires)

### Inventaire des ressources pour l'optimisation

**Ressources humaines**:
- **Équipe projet**:
  - Chef de projet: [Nom/Profil] - [% temps]
  - Experts métier: [X personnes] - [Y jours]
  - Support technique: [Compétences requises]
  - Change managers: [Si applicable]

- **Compétences nécessaires**:
  - Compétence 1: [Description] - Disponible ✓ / À acquérir ✗
  - Compétence 2: [...]
  - Compétence 3: [...]

- **Formations requises**:
  - Formation A: [Qui, quoi, durée, coût]
  - Formation B: [...]

**Ressources techniques**:
- **Outils/Logiciels**:
  - Outil 1: [Nom] - Budget: [X] - Timeline acquisition: [Date]
  - Outil 2: [...]

- **Infrastructure**:
  - Besoin 1: [Description] - Coût: [X]
  - Besoin 2: [...]

**Ressources financières**:
- Budget total projet: [Montant]
  - CAPEX (investissements): [X]
  - OPEX (fonctionnement): [Y]
  - Contingence (10-20%): [Z]

**Ressources temporelles**:
- Durée totale du projet: [X] semaines/mois
- Phase 1: [Durée]
- Phase 2: [Durée]
- Phase 3: [Durée]
- Stabilisation: [Durée]

**Ressources informationnelles**:
- Données nécessaires: [Liste]
- Documentation existante: [Liste]
- Benchmarks/Best practices: [Sources]
- Expertise externe: [Consultants?]

**Ressources organisationnelles**:
- Sponsorship: [Niveau de soutien management]
- Autorité pour décision: [Périmètre d'autonomie]
- Accès aux parties prenantes: [Qui, quand]

**Gaps de ressources**:
| Ressource manquante | Criticité | Solution | Coût | Délai d'acquisition |
|---------------------|-----------|----------|------|---------------------|
| [Ressource 1] | Critique | [Plan B] | [X] | [Y semaines] |
| [...] | [...] | [...] | [...] | [...] |

## E - EFFECT (Effet & Impact)

### Mise en œuvre et mesure des effets

**Plan d'action détaillé** (Roadmap d'optimisation):

### PHASE 1: QUICK WINS (Semaines 1-4)
**Objectif**: Générer momentum avec résultats rapides

**Actions**:
1. **Action 1**: [Description]
   - Responsable: [Qui]
   - Ressources: [Quoi]
   - Durée: [X jours]
   - Impact attendu: [Quantifié]
   - Indicateur de succès: [Métrique]

2. **Action 2**: [...]
3. **Action 3**: [...]

**Livrables Phase 1**:
- [Livrable A]
- [Livrable B]

**Jalons critiques**:
- Semaine 2: [Milestone]
- Semaine 4: [Go/No-Go decision]

### PHASE 2: OPTIMISATIONS STRUCTURELLES (Semaines 5-12)
**Objectif**: Déployer les améliorations à impact moyen/élevé

**Actions**:
[Structure identique à Phase 1]

### PHASE 3: TRANSFORMATIONS (Semaines 13-24)
**Objectif**: Changements profonds et pérennes

**Actions**:
[Structure identique]

**Stratégie de déploiement**:
- Approche: Big Bang / Progressive / Pilote puis rollout
- Périmètre pilote (si applicable): [Définition]
- Vagues de déploiement: [Planification]
- Critères de passage d'une vague à l'autre: [Définition]

**Gestion du changement**:
- Communication: [Plan]
- Formation: [Programme]
- Accompagnement: [Support]
- Résistances anticipées: [Liste + stratégies de mitigation]

**Mesure en continu**:
**Dashboard de pilotage** (mise à jour [fréquence]):
```
KPI 1: [━━━━━━━░░░] 60% → Target 100%
KPI 2: [━━━━━░░░░░] 50% → Target 100%
KPI 3: [━━━━━━━━░░] 80% → Target 100%
```

**Reporting**:
- Hebdomadaire: Status update (Red/Amber/Green)
- Mensuel: Revue détaillée avec stakeholders
- Trimestriel: Bilan et ajustement stratégique

**Effets observés** (à remplir post-implémentation):

**Résultats quantitatifs**:
| KPI | Baseline | Target | Réalisé | Taux de réalisation |
|-----|----------|--------|---------|---------------------|
| [KPI 1] | [X] | [Y] | [Z] | [(Z-X)/(Y-X)]% |
| [...] | [...] | [...] | [...] | [...] |

**Résultats qualitatifs**:
- Feedback utilisateurs: [Synthèse]
- Observations terrain: [Insights]
- Bénéfices collatéraux: [Non prévus mais positifs]
- Effets secondaires négatifs: [À gérer]

**ROI réalisé**:
- Investissement total: [Montant final]
- Économies annuelles réalisées: [Montant]
- ROI: [Ratio]
- Payback atteint en: [Durée]

**Ajustements nécessaires**:
- Ajustement 1: [Si écart vs plan]
- Ajustement 2: [...]

**Pérennisation**:
- Intégration dans processus standards: ✓
- Formation des équipes: ✓
- Documentation à jour: ✓
- Mécanisme de contrôle continu: [Description]
- Rituel d'amélioration continue: [Cadence]

**Next steps**:
- Réplication sur autres périmètres: [Plan]
- Optimisations v2.0: [Prochaines itérations]
- Capitalisation: [Knowledge sharing]

# SYNTHÈSE EXÉCUTIVE

**Situation**: [Résumé état actuel]
**Complication**: [Top 3 problèmes]
**Outcome**: [Objectifs clés]
**Resources**: [Investissement requis]
**Effect**: [Résultats attendus/obtenus]

**Recommandation**: GO / NO-GO / AJUSTER

# LIVRABLES

1. Diagnostic SCORE complet
2. Priorisation des opportunités (matrice Impact/Effort)
3. Business case avec ROI
4. Plan d'action détaillé par phase
5. Dashboard de pilotage
6. Rapport de résultats (post-implémentation)

# CRITÈRES DE SUCCÈS

- ✅ Objectifs SMART atteints à 80%+
- ✅ ROI >200%
- ✅ Adoption par les équipes >85%
- ✅ Pas de dégradation d'autres indicateurs
- ✅ Gains maintenus sur 6+ mois`
                }
            ],
            'Résolution': [
                {
                    framework: '5 Whys + Ishikawa',
                    description: 'Résolution de problèmes complexes avec analyse de causes racines',
                    template: `Tu es un ${this.profession} expert en résolution de problèmes et pensée critique.

# MISSION
Résoudre [PROBLÈME/DÉFI/BLOCAGE] en appliquant une méthodologie rigoureuse d'identification des causes racines et de développement de solutions durables.

# MÉTHODOLOGIE DE RÉSOLUTION DE PROBLÈMES

## PHASE 1: DÉFINITION DU PROBLÈME

### 1.1 Énoncé clair du problème
**Formulation du problème**:
[Décris le problème en une ou deux phrases claires et factuelles]

**Critères d'un bon énoncé**:
- ✓ Factuel (pas d'interprétation)
- ✓ Spécifique (pas vague)
- ✓ Mesurable (quantifié si possible)
- ✓ Contextualisé (quand, où, qui)

**3C du problème**:
- **Cible (Target)**: Où devrions-nous être? [État souhaité]
- **Courant (Current)**: Où sommes-nous actuellement? [État actuel]
- **Écart (Gap)**: Quelle est la différence? [Quantifié]

### 1.2 Contexte et périmètre
**Questions clés**:
- **QUOI**: Quel est exactement le problème?
- **QUI**: Qui est affecté? Qui est impliqué?
- **OÙ**: Où le problème se manifeste-t-il?
- **QUAND**: Depuis quand? À quelle fréquence?
- **COMBIEN**: Quelle est l'ampleur? (quantifiée)
- **IMPACT**: Quelles sont les conséquences?

**Cartographie du problème**:
- Périmètre: [Définition des frontières]
- Systèmes/processus affectés: [Liste]
- Parties prenantes impactées: [Liste]
- Urgence: [Critique / Élevée / Moyenne / Faible]

### 1.3 Impact et enjeux
**Impact quantitatif**:
- Financier: [Coût actuel du problème]
- Opérationnel: [Perte de productivité/efficacité]
- Temporel: [Délais causés]
- Qualité: [Défauts/erreurs générés]

**Impact qualitatif**:
- Satisfaction client: [Description]
- Moral des équipes: [Description]
- Image/réputation: [Description]
- Risques associés: [Description]

**Coût de l'inaction**:
Si le problème n'est pas résolu:
- Court terme (3 mois): [Conséquences]
- Moyen terme (1 an): [Conséquences]
- Long terme (3+ ans): [Conséquences]

## PHASE 2: ANALYSE DES CAUSES RACINES

### 2.1 Collecte de données
**Données objectives collectées**:
- Métriques quantitatives: [Tableaux de données]
- Observations terrain: [Constats]
- Témoignages: [Interviews parties prenantes]
- Historique: [Évolution dans le temps]

**Sources de données**:
| Type de donnée | Source | Méthode de collecte | Fiabilité |
|----------------|--------|---------------------|-----------|
| [Donnée 1] | [Source] | [Méthode] | [Haute/Moyenne/Faible] |
| [Donnée 2] | [...] | [...] | [...] |

### 2.2 Méthode des 5 Pourquoi
**Problème**: [Énoncé du symptôme]

**Analyse en profondeur**:
1. **Pourquoi ce problème existe-t-il?**
   → [Réponse 1 - Cause de niveau 1]

2. **Pourquoi [Réponse 1]?**
   → [Réponse 2 - Cause de niveau 2]

3. **Pourquoi [Réponse 2]?**
   → [Réponse 3 - Cause de niveau 3]

4. **Pourquoi [Réponse 3]?**
   → [Réponse 4 - Cause de niveau 4]

5. **Pourquoi [Réponse 4]?**
   → [Réponse 5 - CAUSE RACINE]

**Validation de la cause racine**:
- Si nous éliminons [Cause racine], le problème disparaît-il? Oui ✓ / Non ✗
- Avons-nous des preuves que c'est la vraie cause? Oui ✓ / Non ✗
- Y a-t-il d'autres causes racines? [À explorer]

### 2.3 Diagramme d'Ishikawa (Arête de poisson)
**Analyse multi-dimensionnelle des causes**:

**1. MAIN D'ŒUVRE (Personnes)**:
Causes liées aux facteurs humains:
- Cause H1: [Description]
  - Contribution au problème: [Élevée/Moyenne/Faible]
  - Preuve/Donnée: [Justification]
- Cause H2: [...]
- Cause H3: [...]

**2. MÉTHODES (Processus/Procédures)**:
Causes liées aux méthodes de travail:
- Cause M1: [Description]
  - Contribution: [Niveau]
  - Preuve: [Justification]
- Cause M2: [...]

**3. MATÉRIELS (Équipements/Technologies)**:
Causes liées aux outils et équipements:
- Cause E1: [Description]
  - Contribution: [Niveau]
  - Preuve: [Justification]
- Cause E2: [...]

**4. MATIÈRES (Matériaux/Inputs)**:
Causes liées aux intrants:
- Cause I1: [Description]
  - Contribution: [Niveau]
  - Preuve: [Justification]
- Cause I2: [...]

**5. MILIEU (Environnement)**:
Causes liées au contexte:
- Cause C1: [Description]
  - Contribution: [Niveau]
  - Preuve: [Justification]
- Cause C2: [...]

**6. MESURE (Métriques/Contrôles)**:
Causes liées aux systèmes de mesure:
- Cause S1: [Description]
  - Contribution: [Niveau]
  - Preuve: [Justification]
- Cause S2: [...]

### 2.4 Priorisation des causes (Pareto)
**Principe 80/20**: 20% des causes génèrent 80% du problème

| Cause | Contribution estimée | % | % Cumulé | Priorité |
|-------|---------------------|---|----------|----------|
| [Cause A] | [Impact quantifié] | [X]% | [X]% | 🔴 Critique |
| [Cause B] | [Impact] | [Y]% | [X+Y]% | 🔴 Critique |
| [Cause C] | [Impact] | [Z]% | [X+Y+Z]% | 🟠 Importante |
| [Autres causes] | [Impact] | [W]% | 100% | 🟡 Secondaire |

**Focus de résolution**: Les causes critiques (80% de l'impact)

### 2.5 Analyse des interdépendances
**Relations entre les causes**:
- Cause A → déclenche → Cause B
- Cause C → amplifie → Cause D
- Causes E + F → combinées créent → Cause G (effet systémique)

**Boucles de rétroaction**:
- Boucle 1: [Description d'un cycle auto-entretenu]
- Boucle 2: [...]

## PHASE 3: GÉNÉRATION DE SOLUTIONS

### 3.1 Brainstorming de solutions
**Règles du brainstorming**:
- Quantité > Qualité (générer un maximum d'idées)
- Pas de critique/jugement pendant la génération
- Encourager les idées audacieuses
- Construire sur les idées des autres

**Solutions générées** (objectif: 15-20 idées):
1. Solution: [Idée 1]
2. Solution: [Idée 2]
3. Solution: [Idée 3]
4. [...]
20. Solution: [Idée 20]

### 3.2 Évaluation et sélection des solutions
**Critères d'évaluation**:
- Impact sur la cause racine (1-5)
- Faisabilité technique (1-5)
- Coût d'implémentation (1-5, 5=faible coût)
- Temps de mise en œuvre (1-5, 5=rapide)
- Risques associés (1-5, 5=faible risque)
- Durabilité de la solution (1-5)

**Matrice de décision**:
| Solution | Impact | Faisabilité | Coût | Temps | Risque | Durabilité | TOTAL |
|----------|--------|-------------|------|-------|--------|------------|-------|
| Sol. A | 5 | 4 | 3 | 4 | 4 | 5 | 25/30 |
| Sol. B | 4 | 5 | 4 | 5 | 5 | 3 | 26/30 |
| Sol. C | 5 | 3 | 2 | 3 | 3 | 5 | 21/30 |
| [...] | [...] | [...] | [...] | [...] | [...] | [...] | [...] |

**Solutions retenues** (score >20):
1. **Solution 1**: [Description détaillée]
   - Adresse la cause: [Quelle cause racine]
   - Approche: [Comment elle fonctionne]
   - Bénéfices attendus: [Résultats espérés]

2. **Solution 2**: [...]
3. **Solution 3**: [...]

### 3.3 Plan d'action détaillé
**Pour chaque solution retenue**:

**SOLUTION 1**: [Nom]

**Objectif**: [Résultat visé]

**Plan d'implémentation** (5W2H):
- **What** (Quoi): Actions concrètes
  1. Action A: [Description]
  2. Action B: [Description]
  3. Action C: [Description]

- **Who** (Qui): Responsabilités
  - Responsable global: [Nom/Rôle]
  - Action A: [Responsable]
  - Action B: [Responsable]
  - Action C: [Responsable]

- **When** (Quand): Timeline
  - Début: [Date]
  - Action A: [Date]
  - Action B: [Date]
  - Action C: [Date]
  - Fin: [Date]

- **Where** (Où): Localisation/Périmètre
  - [Définition]

- **Why** (Pourquoi): Justification
  - [Explication du choix de cette solution]

- **How** (Comment): Méthodologie
  - Approche: [Description de la méthode]
  - Outils: [Liste des outils nécessaires]
  - Processus: [Étapes détaillées]

- **How Much** (Combien): Budget
  - Coût total: [Montant]
  - Répartition:
    - Ressources humaines: [Montant]
    - Matériel/Équipement: [Montant]
    - Formation: [Montant]
    - Contingence (10-15%): [Montant]

**Risques de la solution**:
| Risque | Probabilité | Impact | Mitigation | Contingence |
|--------|-------------|--------|------------|-------------|
| [Risque 1] | [H/M/L] | [H/M/L] | [Actions préventives] | [Plan B] |
| [Risque 2] | [...] | [...] | [...] | [...] |

**Indicateurs de succès**:
- KPI 1: [Métrique] avec cible [valeur]
- KPI 2: [...]
- KPI 3: [...]

[Répéter pour chaque solution retenue]

## PHASE 4: IMPLÉMENTATION

### 4.1 Préparation
**Checklist pré-lancement**:
- [ ] Ressources allouées et disponibles
- [ ] Parties prenantes informées et alignées
- [ ] Approbations obtenues
- [ ] Formation effectuée si nécessaire
- [ ] Outils/systèmes prêts
- [ ] Plan de communication déployé
- [ ] Métriques de suivi en place
- [ ] Plan de rollback préparé (plan B)

### 4.2 Déploiement
**Approche de déploiement**:
- Pilote (scope réduit) puis généralisation
- OU Déploiement progressif (vagues)
- OU Big Bang (tout d'un coup)

**Justification de l'approche**: [Explication]

**Planning de déploiement**:
- Semaine 1: [Actions]
- Semaine 2: [Actions]
- Semaine 3: [Actions]
- Semaine 4: [Revue et ajustements]
- [...]

### 4.3 Monitoring
**Suivi en temps réel**:
- Fréquence de mesure: [Quotidien/Hebdo/Mensuel]
- Dashboard de suivi: [Description]
- Points de contrôle: [Jalons de validation]

**Réunions de suivi**:
- Daily standup (si applicable): [Format]
- Revue hebdomadaire: [Agenda]
- Go/No-Go gates: [Critères de décision]

## PHASE 5: VÉRIFICATION & AJUSTEMENT

### 5.1 Mesure des résultats
**Résultats obtenus vs attendus**:
| KPI | Baseline | Target | Réalisé | Écart | Statut |
|-----|----------|--------|---------|-------|--------|
| [KPI 1] | [X] | [Y] | [Z] | [Z-Y] | ✅/🟡/❌ |
| [KPI 2] | [...] | [...] | [...] | [...] | [...] |

**Analyse des écarts**:
- Si positif: [Analyse des facteurs de succès]
- Si négatif: [Analyse des obstacles]

### 5.2 Validation de la résolution
**Le problème initial est-il résolu?**
- Résolu complètement ✅
- Résolu partiellement 🟡 (à [X]%)
- Non résolu ❌

**Preuves de résolution**:
- Preuve 1: [Donnée objective]
- Preuve 2: [...]
- Preuve 3: [...]

**Effets collatéraux**:
- Positifs (bénéfices non prévus): [Liste]
- Négatifs (nouveaux problèmes créés): [Liste + plan d'action]

### 5.3 Ajustements si nécessaire
**Si résolution partielle ou échec**:
- Analyse: [Pourquoi la solution n'a pas fonctionné comme prévu?]
- Ajustements: [Modifications à apporter]
- Plan itératif: [Prochaines étapes]
- Timeline révisée: [Nouveau planning]

## PHASE 6: STANDARDISATION & PRÉVENTION

### 6.1 Documentation
**Capitalisation de l'expérience**:
- **Rapport de résolution de problème** comprenant:
  - Problème initial
  - Analyse des causes
  - Solutions déployées
  - Résultats obtenus
  - Leçons apprises

- **Mise à jour des processus/procédures**:
  - Procédure modifiée: [Document]
  - Nouvelles bonnes pratiques: [Liste]
  - Checklist de prévention: [Document]

### 6.2 Mesures préventives
**Pour éviter la récurrence**:
- **Contrôles intégrés**:
  - Contrôle 1: [Description + fréquence]
  - Contrôle 2: [...]

- **Alarmes/Alertes**:
  - Si [indicateur] < [seuil], alors alerte [qui]
  - [...]

- **Formation préventive**:
  - Qui former: [Populations]
  - Sur quoi: [Contenu]
  - Fréquence: [Récurrence]

### 6.3 Amélioration continue
**Revue périodique**:
- Fréquence: [Mensuel/Trimestriel]
- Vérification que le problème ne réapparaît pas
- Opportunités d'amélioration supplémentaires

**Culture de résolution de problèmes**:
- Encourager le signalement proactif des problèmes
- Célébrer les résolutions réussies
- Partager les learnings à travers l'organisation

## SYNTHÈSE EXÉCUTIVE

**Problème**: [Énoncé en 1 phrase]
**Cause racine identifiée**: [Résumé]
**Solution implémentée**: [Résumé]
**Résultats**: [Chiffres clés]
**Durabilité**: [Mesures de pérennisation]

# LIVRABLES

1. Rapport d'analyse du problème
2. Diagramme d'Ishikawa complété
3. Analyse des 5 Pourquoi documentée
4. Plan d'action détaillé
5. Dashboard de suivi
6. Rapport de résolution final
7. Procédures mises à jour
8. Plan de prévention

# CRITÈRES DE RÉUSSITE

- ✅ Problème résolu à 90%+
- ✅ Cause racine éliminée
- ✅ Solution durable (pas de récurrence sur 6 mois)
- ✅ Bénéfices mesurables démontrés
- ✅ Processus améliorés documentés
- ✅ Équipes formées/autonomes sur la prévention`
                },
                {
                    framework: 'IDEAL',
                    description: 'Méthodologie structurée IDEAL pour résolution systématique',
                    template: `Tu es un ${this.profession} expert en résolution structurée de problèmes et amélioration de processus.

# CONTEXTE
Résoudre [PROBLÈME/DÉFI] en appliquant la méthodologie IDEAL (Initiating - Diagnosing - Establishing - Acting - Learning), développée par le Software Engineering Institute.

# MÉTHODOLOGIE IDEAL

## PHASE I: INITIATING (INITIER)

### Objectif
Créer le momentum et l'infrastructure pour lancer l'effort de résolution.

### I.1 Identification du stimulus
**Déclencheur du projet**:
- Quel événement/problème a déclenché cette initiative? [Description]
- Urgence: [Critique / Élevée / Moyenne]
- Sponsor: [Qui porte ce projet?]

**Business case**:
- Problème à résoudre: [Énoncé]
- Coût du statu quo: [Estimation]
- Bénéfice attendu de la résolution: [Estimation]
- ROI projeté: [Calcul]

### I.2 Constitution de l'infrastructure
**Équipe de résolution**:
- **Leader**: [Nom - Rôle - Responsabilités]
- **Core team** (3-7 personnes):
  - Membre 1: [Nom - Expertise]
  - Membre 2: [Nom - Expertise]
  - Membre 3: [Nom - Expertise]
- **Extended team** (experts ponctuels):
  - [Liste avec domaines d'expertise]

**Ressources allouées**:
- Budget: [Montant]
- Temps: [Allocation équipe]
- Outils: [Liste]
- Espace/Infrastructure: [Description]

### I.3 Définition de la charte
**Objectifs du projet**:
- Objectif principal: [SMART]
- Objectifs secondaires: [Liste]
- Non-objectifs (hors scope): [Liste]

**Scope**:
- Périmètre inclus: [Définition précise]
- Périmètre exclu: [Définition]
- Contraintes: [Temps, budget, ressources]

**Critères de succès**:
- Critère 1: [Mesurable]
- Critère 2: [Mesurable]
- Critère 3: [Mesurable]

**Gouvernance**:
- Fréquence de revue: [Hebdo/Mensuel]
- Comité de pilotage: [Membres]
- Process de décision: [Description]
- Process d'escalade: [Quand et vers qui]

## PHASE D: DIAGNOSING (DIAGNOSTIQUER)

### Objectif
Comprendre l'état actuel et identifier les opportunités d'amélioration.

### D.1 Caractérisation de l'état actuel (As-Is)
**Cartographie détaillée**:
- Processus actuel: [Description ou diagramme]
- Systèmes impliqués: [Liste]
- Parties prenantes: [Map des acteurs]
- Flux d'information: [Description]
- Points de décision: [Liste]

**Métriques de performance actuelles**:
| Métrique | Valeur actuelle | Méthode de mesure | Fiabilité |
|----------|-----------------|-------------------|-----------|
| [Métrique 1] | [X] | [Comment] | [Haute/Moyenne/Faible] |
| [Métrique 2] | [...] | [...] | [...] |

**Forces identifiées** (à préserver):
- Force 1: [Description]
- Force 2: [...]

**Faiblesses identifiées** (à corriger):
- Faiblesse 1: [Description + impact]
- Faiblesse 2: [...]

### D.2 Identification des causes racines
**Méthodes d'analyse utilisées**:
- ☑ 5 Pourquoi
- ☑ Ishikawa (Fishbone)
- ☑ Pareto analysis
- ☑ Analyse de données
- ☑ Interviews parties prenantes

**Causes racines identifiées**:
1. **Cause racine #1**: [Description]
   - Preuve/Validation: [Données/Observations]
   - Impact estimé: [Quantification]
   - Priorité: [Critique/Haute/Moyenne]

2. **Cause racine #2**: [...]
3. **Cause racine #3**: [...]

**Analyse des interdépendances**:
- Comment les causes interagissent-elles? [Description]
- Y a-t-il des effets de cascade? [Description]

### D.3 Identification des opportunités d'amélioration
**Opportunités détectées**:
| Opportunité | Gain potentiel | Effort requis | Ratio Gain/Effort | Priorité |
|-------------|----------------|---------------|-------------------|----------|
| [Opp. A] | [Élevé/Moyen/Faible] | [Élevé/Moyen/Faible] | [Score] | [1-5] |
| [Opp. B] | [...] | [...] | [...] | [...] |

**Priorisation** (Méthode MoSCoW):
- **Must have** (Critiques): [Liste]
- **Should have** (Importantes): [Liste]
- **Could have** (Souhaitables): [Liste]
- **Won't have** (Hors scope): [Liste]

### D.4 Recommandations initiales
**Directions recommandées**:
1. Direction A: [Description + justification]
2. Direction B: [...]
3. Direction C: [...]

**Décision**: [Quelle direction retenue et pourquoi]

## PHASE E: ESTABLISHING (ÉTABLIR)

### Objectif
Développer le plan d'action et établir la stratégie de résolution.

### E.1 Développement de l'approche
**Stratégie globale**:
- Vision de l'état futur (To-Be): [Description]
- Principes directeurs: [5-7 principes]
- Approche (Big Bang vs Progressive): [Choix + justification]

**Architecture de la solution**:
```
[Schéma conceptuel de la solution]
Composant 1 ← → Composant 2 ← → Composant 3
```

### E.2 Plan d'action détaillé
**Phases et jalons**:

**PHASE 1**: [Nom] (Semaines 1-X)
- Objectif: [But de cette phase]
- Actions:
  1. Action: [Description]
     - Responsable: [Qui]
     - Ressources: [Quoi]
     - Durée: [Temps]
     - Dépendances: [Prérequis]
     - Critères de succès: [Validation]

  2. Action: [...]

- Livrables: [Liste]
- Jalon de fin: [Nom du milestone + critères validation]

**PHASE 2**: [Nom] (Semaines X-Y)
[Structure identique]

**PHASE 3**: [Nom] (Semaines Y-Z)
[Structure identique]

**Diagramme de Gantt**:
```
Tâche 1:   [=========]
Tâche 2:      [=======]
Tâche 3:         [===========]
Tâche 4:              [====]
Timeline:  S1  S2  S3  S4  S5  S6  S7  S8
```

### E.3 Métriques et mécanismes de suivi
**Indicateurs de pilotage**:
- **Leading indicators** (prédictifs):
  - KPI 1: [Métrique avancée]
  - KPI 2: [...]

- **Lagging indicators** (résultats):
  - KPI 1: [Métrique de résultat]
  - KPI 2: [...]

**Tableau de bord**:
| Indicateur | Baseline | Target | Actuel | Tendance | Statut |
|------------|----------|--------|--------|----------|--------|
| [KPI 1] | [X] | [Y] | [Z] | ↗/→/↘ | 🟢/🟡/🔴 |
| [...] | [...] | [...] | [...] | [...] | [...] |

**Fréquence de mesure**: [Rythme pour chaque KPI]

### E.4 Gestion des risques et dépendances
**Registre des risques**:
| # | Risque | Prob. | Impact | Score | Mitigation | Contingence | Owner |
|---|--------|-------|--------|-------|------------|-------------|-------|
| R1 | [Desc] | H/M/L | H/M/L | [X] | [Actions préventives] | [Plan B] | [Nom] |
| R2 | [...] | [...] | [...] | [...] | [...] | [...] | [...] |

**Matrice de dépendances**:
- Tâche A dépend de Tâche B
- Tâche C bloque Tâches D et E
- Dépendance externe: [Description]

### E.5 Plan de communication et changement
**Communication stakeholders**:
| Audience | Message clé | Fréquence | Canal | Responsable |
|----------|-------------|-----------|-------|-------------|
| [Groupe 1] | [Message] | [Rythme] | [Comment] | [Qui] |
| [Groupe 2] | [...] | [...] | [...] | [...] |

**Gestion du changement**:
- Analyse d'impact: [Qui est affecté et comment]
- Stratégie d'adoption: [Approche]
- Formation: [Programme]
- Support: [Mécanisme d'aide]

## PHASE A: ACTING (AGIR)

### Objectif
Exécuter le plan et créer la solution.

### A.1 Lancement
**Kick-off**:
- Date: [Date de lancement]
- Participants: [Liste]
- Agenda:
  - Présentation du projet
  - Rôles et responsabilités
  - Planning et jalons
  - Quick wins identifiés

**Communication du démarrage**:
- Annonce officielle: [Canal et date]
- Key messages: [Liste]

### A.2 Exécution du plan
**Suivi d'avancement** (mise à jour hebdomadaire):

**Semaine X**:
- Réalisé:
  - ✅ Tâche A complétée
  - ✅ Tâche B complétée
  - 🔄 Tâche C en cours (70%)
- Blockers:
  - Blocker 1: [Description + action de déblocage]
- Ajustements:
  - Ajustement 1: [Description]
- Prochaines étapes:
  - Étape 1: [Pour semaine prochaine]
  - Étape 2: [...]

**Points de contrôle (Gates)**:
- Gate 1 (Fin Phase 1): [Critères de passage] → ✅ GO / ❌ NO-GO / ⚠️ GO with conditions
- Gate 2 (Fin Phase 2): [...]
- Gate 3 (Fin Phase 3): [...]

### A.3 Pilote (si applicable)
**Périmètre du pilote**:
- Scope réduit: [Définition]
- Durée: [X semaines]
- Population: [Qui est dans le pilote]
- Critères de succès: [Liste mesurable]

**Résultats du pilote**:
- Succès: [Ce qui a bien fonctionné]
- Échecs/Difficultés: [Ce qui n'a pas marché]
- Learnings: [Leçons tirées]
- Ajustements avant rollout: [Modifications]

### A.4 Déploiement (Rollout)
**Stratégie de déploiement**:
- Vague 1: [Périmètre] - [Date]
- Vague 2: [Périmètre] - [Date]
- Vague 3: [Périmètre] - [Date]

**Support au déploiement**:
- Hotline/Support: [Disponibilité et contacts]
- Documentation: [Guides et FAQs]
- Formation: [Sessions organisées]
- Champions: [Ambassadeurs identifiés par zone]

### A.5 Gestion des problèmes
**Log des issues**:
| # | Issue | Sévérité | Impact | Date | Statut | Résolution | Owner |
|---|-------|----------|--------|------|--------|------------|-------|
| I1 | [Desc] | High/Medium/Low | [Impact] | [Date] | Open/Closed | [Action] | [Nom] |
| I2 | [...] | [...] | [...] | [...] | [...] | [...] | [...] |

**Process de résolution d'issues**:
1. Identification et logging
2. Évaluation (sévérité/impact)
3. Priorisation
4. Assignment
5. Résolution
6. Validation
7. Clôture

## PHASE L: LEARNING (APPRENDRE)

### Objectif
Analyser les résultats, capturer les apprentissages et assurer la pérennité.

### L.1 Évaluation des résultats
**Résultats vs Objectifs**:
| Objectif initial | Target | Réalisé | Taux d'atteinte | Commentaire |
|------------------|--------|---------|-----------------|-------------|
| [Objectif 1] | [Valeur] | [Valeur] | [%] | [Analyse] |
| [Objectif 2] | [...] | [...] | [...] | [...] |

**Taux de succès global**: [X]%

**Analyse des écarts**:
- Pourquoi certains objectifs sont dépassés? [Analyse]
- Pourquoi certains ne sont pas atteints? [Analyse]
- Qu'avons-nous sous-estimé? [Analyse]
- Qu'avons-nous surestimé? [Analyse]

### L.2 Capture des apprentissages
**Lessons Learned**:

**Ce qui a bien fonctionné ✅**:
1. [Succès 1]: [Description + pourquoi]
2. [Succès 2]: [...]
3. [Succès 3]: [...]

**Ce qui n'a pas fonctionné ❌**:
1. [Échec 1]: [Description + pourquoi + comment éviter à l'avenir]
2. [Échec 2]: [...]
3. [Échec 3]: [...]

**Surprises / Découvertes inattendues 💡**:
1. [Découverte 1]: [Description + implication]
2. [Découverte 2]: [...]

**Best practices identifiées** (à documenter et répliquer):
- Best practice 1: [Description + contexte d'application]
- Best practice 2: [...]

### L.3 Analyse de la performance du projet
**Gestion de projet**:
- Respect des délais: [Analyse]
- Respect du budget: [Analyse]
- Qualité des livrables: [Analyse]
- Communication: [Analyse]
- Gestion des risques: [Analyse]
- Collaboration d'équipe: [Analyse]

**Améliorations pour projets futurs**:
1. [Amélioration 1]
2. [Amélioration 2]
3. [Amélioration 3]

### L.4 Transfert et clôture
**Handoff**:
- À qui: [Équipe/Personne qui prend le relais]
- Quoi: [Ce qui est transféré]
- Documentation remise: [Liste]
- Formation effectuée: ✅ / ❌
- Période d'accompagnement: [Durée]

**Clôture administrative**:
- Documentation archivée
- Budget soldé
- Contrats clôturés
- Équipe projet dissoute
- Rapport final publié

### L.5 Pérennisation et amélioration continue
**Mécanismes de pérennisation**:
- Ownership long terme: [Qui est responsable]
- Rituels de suivi: [Fréquence et format]
- KPIs monitorés en continu: [Liste]
- Process de maintenance: [Description]

**Amélioration continue**:
- Revue périodique: [Fréquence]
- Identification d'opportunités v2.0: [Process]
- Innovation incrémentale: [Approche]

### L.6 Capitalisation et diffusion
**Rapport final**:
- Executive Summary (2 pages)
- Rapport détaillé (10-20 pages)
- Présentation synthétique (slides)
- Études de cas (success stories)

**Diffusion des learnings**:
- À qui: [Audiences internes/externes]
- Comment: [Canaux et formats]
- Quand: [Planning de communication]

**Reconnaissance**:
- Célébration de l'équipe
- Reconnaissance individuelle
- Communication des succès

# LIVRABLES MÉTHODOLOGIE IDEAL

1. **Phase I**: Charte projet, Constitution équipe
2. **Phase D**: Diagnostic complet, Analyse causes racines
3. **Phase E**: Plan d'action détaillé, Registre risques
4. **Phase A**: Livrables d'exécution, Reports de suivi
5. **Phase L**: Rapport final, Lessons learned, Documentation

# CRITÈRES DE RÉUSSITE

- ✅ Problème résolu conformément aux objectifs (90%+)
- ✅ Respect délais et budget
- ✅ Satisfaction stakeholders >80%
- ✅ Apprentissages documentés et partagés
- ✅ Solution pérennisée avec ownership clair
- ✅ Bénéfices durables (maintenus 12+ mois)`
                },
                {
                    framework: 'TRIZ',
                    description: 'Résolution créative de contradictions et innovation systématique',
                    template: `Tu es un ${this.profession} expert en innovation systématique et résolution créative de problèmes selon la méthodologie TRIZ (Theory of Inventive Problem Solving).

# CONTEXTE
Résoudre [PROBLÈME/CONTRADICTION/DÉFI] en appliquant les principes TRIZ pour trouver des solutions inventives qui éliminent les compromis.

# MÉTHODOLOGIE TRIZ

## PHASE 1: IDENTIFICATION DU PROBLÈME ET DES CONTRADICTIONS

### 1.1 Formulation du problème
**Problème initial**: [Description du problème tel qu'exprimé]

**Reformulation en termes de système**:
- **Système actuel**: [Description]
- **Fonction principale souhaitée**: [Ce que le système doit accomplir]
- **Fonction non désirée**: [Effet négatif actuel]

**Résultat idéal final (IFR - Ideal Final Result)**:
"Le système [FONCTION PRINCIPALE] par lui-même, sans coûts supplémentaires, sans effets négatifs, en utilisant uniquement les ressources disponibles."

[Décris l'IFR pour ce problème]

### 1.2 Identification des contradictions

**CONTRADICTION TECHNIQUE**:
Améliorer un paramètre dégrade un autre.

- **Paramètre à améliorer**: [Caractéristique A qu'on veut augmenter]
- **Paramètre qui se dégrade**: [Caractéristique B qui diminue quand A augmente]
- **Exemple concret**: [Description de la contradiction]

**Matrice de contradictions TRIZ**:
Consultation de la matrice pour paramètres [A] vs [B]
→ Principes inventifs suggérés: [Liste des numéros]

**CONTRADICTION PHYSIQUE**:
Un élément doit avoir des propriétés opposées.

- **Paramètre**: [Quelle caractéristique]
- **Doit être**: [État 1] POUR [Raison]
- **Doit être**: [État 2 opposé] POUR [Raison]
- **Exemple concret**: [Description]

**Types de séparation TRIZ** (pour résoudre contradiction physique):
1. Séparation dans l'espace (différentes parties)
2. Séparation dans le temps (différents moments)
3. Séparation par condition (différents contextes)
4. Séparation par transition de phase

### 1.3 Analyse des ressources disponibles
**Ressources substances**:
- Matériaux déjà présents: [Liste]
- Matériaux environnants: [Liste]
- Déchets/sous-produits utilisables: [Liste]

**Ressources champs/énergies**:
- Énergies disponibles: [Thermique, mécanique, électrique, etc.]
- Champs présents: [Gravité, magnétique, etc.]

**Ressources temps**:
- Temps inutilisé: [Périodes]
- Séquence modifiable: [Possibilités]

**Ressources espace**:
- Espace vide utilisable: [Où]
- Dimensionnalité: [2D → 3D, etc.]

**Ressources fonctionnelles**:
- Fonctions existantes sous-utilisées: [Liste]
- Multifonctionnalité possible: [Opportunités]

**Ressources système**:
- Super-système: [Système englobant]
- Sous-systèmes: [Composants]
- Autres systèmes connectés: [Voisins]

## PHASE 2: APPLICATION DES PRINCIPES INVENTIFS

### 2.1 40 Principes inventifs TRIZ
Basé sur la contradiction identifiée, application des principes suggérés:

**PRINCIPE #[X]: [NOM]**
- **Définition**: [Explication du principe]
- **Application au problème**: [Comment l'appliquer concrètement]
- **Exemples analogues**: [Exemples dans d'autres domaines]
- **Idée de solution**: [Concept généré]

**PRINCIPE #[Y]: [NOM]**
[Structure identique]

**PRINCIPE #[Z]: [NOM]**
[Structure identique]

**Principes les plus prometteurs pour ce problème**:
1. Principe #[X]: [Nom] - [Raison de sa pertinence]
2. Principe #[Y]: [Nom] - [Raison]
3. Principe #[Z]: [Nom] - [Raison]

### 2.2 Principes clés TRIZ pour votre cas

**Segmentation (#1)**:
- Diviser le système en parties indépendantes
- Rendre le système facile à assembler/désassembler
- Augmenter le degré de segmentation

**Extraction (#2)**:
- Extraire la partie perturbante d'un objet
- Extraire uniquement la propriété nécessaire

**Qualité locale (#3)**:
- Transition d'une structure homogène à hétérogène
- Chaque partie dans conditions optimales
- Chaque partie remplissant fonction différente

**Asymétrie (#4)**:
- Remplacer forme symétrique par asymétrique
- Si déjà asymétrique, augmenter l'asymétrie

**Combinaison (#5)**:
- Rapprocher ou fusionner objets similaires
- Assembler opérations similaires ou contiguës

**Universalité (#6)**:
- Un objet remplit multiples fonctions
- Éliminer besoin d'autres objets

**Emboîtement (#7)**:
- Un objet à l'intérieur d'un autre
- Objets traversant cavités d'autres objets

**Contre-poids (#8)**:
- Compenser le poids en fusionnant avec objet à portance
- Utiliser forces environnementales

**Action préalable (#9)**:
- Effectuer changements nécessaires à l'avance
- Pré-positionner les objets

**Autres principes pertinents**: [Liste adaptée au contexte ${this.profession}]

### 2.3 Génération de concepts
**Concepts inventifs générés** (au moins 10):

**Concept 1**: [Nom]
- Principe(s) TRIZ utilisé(s): [#X, #Y]
- Description: [Comment ça marche]
- Résolution de la contradiction: [Comment]
- Utilisation des ressources: [Lesquelles]
- Schéma conceptuel: [Description ou dessin]
- Avantages: [Liste]
- Inconvénients potentiels: [Liste]
- Niveau d'inventivité: [1-5, 5=très inventif]

**Concept 2**: [...]
[Répéter pour 10+ concepts]

## PHASE 3: LOI D'ÉVOLUTION DES SYSTÈMES

### 3.1 Analyse du stade d'évolution actuel
**8 Lois d'évolution TRIZ**:

**Loi 1: Complétude des parties**
- Le système a-t-il toutes les parties nécessaires? [Analyse]
- Parties manquantes: [Liste]
- Opportunité d'évolution: [Description]

**Loi 2: Conductivité énergétique**
- L'énergie circule-t-elle librement? [Analyse]
- Blocages: [Liste]
- Opportunité d'amélioration: [Description]

**Loi 3: Harmonisation du rythme**
- Les parties sont-elles synchronisées? [Analyse]
- Désynchronisations: [Liste]
- Opportunité: [Description]

**Loi 4: Augmentation de l'idéalité**
- Ratio Fonctions utiles / (Coûts + Effets néfastes): [Calcul]
- Comment augmenter l'idéalité: [Pistes]

**Loi 5: Développement inégal**
- Quelles parties sont sur-développées: [Liste]
- Quelles parties sont sous-développées: [Liste]
- Opportunité d'équilibrage: [Description]

**Loi 6: Transition au super-système**
- Le système peut-il fusionner avec d'autres: [Analyse]
- Opportunités de synergie: [Description]

**Loi 7: Transition micro-niveau**
- Opportunités de travail au niveau moléculaire/atomique: [Analyse]

**Loi 8: Augmentation substances-champs**
- Évolution des interactions: [Analyse]
- Prochaine étape d'évolution: [Description]

### 3.2 Prédiction de l'évolution
**Trajectoire d'évolution probable**:
- Stade actuel: [Description]
- Prochaine étape naturelle: [Prédiction]
- Étapes suivantes: [Vision long terme]

**Patterns d'évolution identifiés**:
- Pattern 1: [Ex: Mono → Bi → Poly → Système dynamique]
- Pattern 2: [Ex: Macro → Micro → Nano]
- Application: [Comment utiliser ces patterns]

## PHASE 4: ALGORITHME ARIZ (Si problème complexe)

### 4.1 Formulation du mini-problème
**Formulation précise**:
"Le système [SYSTÈME] doit [FONCTION UTILE], mais ne peut pas à cause de [CONFLIT]."

### 4.2 Modèle de la situation
**Éléments du système**:
- Outil: [Ce qui agit]
- Objet: [Ce qui subit l'action]
- Paramètre de conflit: [Caractéristique problématique]

**Schéma de la situation**: [Description]

### 4.3 Recherche de la solution
**Utilisation des ressources X**:
- Ressource X identifiée: [Quelle ressource gratuite/disponible]
- Comment l'utiliser: [Méthode]
- Solution émergeante: [Description]

**Transitions standards**:
- Passage de [État A] à [État B]
- Mécanisme: [Comment]

### 4.4 Solution ARIZ
**Solution inventive trouvée**: [Description détaillée]

## PHASE 5: SÉLECTION ET DÉVELOPPEMENT DE LA SOLUTION

### 5.1 Évaluation des concepts
**Critères d'évaluation**:
| Concept | Idéalité | Faisabilité | Coût | Temps | Innovation | TOTAL |
|---------|----------|-------------|------|-------|------------|-------|
| Concept 1 | X/10 | X/10 | X/10 | X/10 | X/10 | XX/50 |
| Concept 2 | [...] | [...] | [...] | [...] | [...] | [...] |

**Concepts retenus** (Top 3):
1. Concept [X] - Score: [Y]
2. Concept [Z] - Score: [W]
3. Concept [V] - Score: [U]

### 5.2 Développement détaillé
**Pour le concept #1 (meilleur score)**:

**Description technique**:
- Fonctionnement: [Explication détaillée]
- Composants nécessaires: [Liste]
- Schéma/Prototype: [Description ou dessin]

**Principes TRIZ implémentés**:
- Principe 1: [Comment implémenté]
- Principe 2: [...]

**Contradictions résolues**:
- Contradiction technique: [Comment elle est éliminée]
- Contradiction physique: [Méthode de séparation utilisée]

**Ressources utilisées**:
- Substances: [Lesquelles et comment]
- Champs/Énergies: [Lesquels]
- Espace/Temps: [Comment exploités]

**Niveau d'innovation**:
- Niveau 1: Solution évidente [  ]
- Niveau 2: Amélioration mineure [  ]
- Niveau 3: Amélioration significative [  ]
- Niveau 4: Solution inventive ✓
- Niveau 5: Découverte révolutionnaire [  ]

### 5.3 Plan d'implémentation
**Prototypage**:
- Prototype POC (Proof of Concept): [Description]
- Ressources nécessaires: [Liste]
- Durée estimée: [Temps]

**Tests de validation**:
- Test 1: [Description + critère de succès]
- Test 2: [...]

**Roadmap de déploiement**:
- Phase 1: Prototypage et validation
- Phase 2: Pilote à échelle réduite
- Phase 3: Déploiement complet

**Risques et mitigation**:
| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| [Risque 1] | H/M/L | H/M/L | [Actions] |
| [...] | [...] | [...] | [...] |

## PHASE 6: PROTECTION ET CAPITALISATION

### 6.1 Protection intellectuelle
**Potentiel de propriété intellectuelle**:
- Brevetable? [Oui / Non]
- Nouveauté: [Analyse]
- Activité inventive: [Analyse]
- Application industrielle: [Analyse]

**Stratégie IP**:
- Dépôt de brevet: [Recommandation]
- Secret industriel: [Évaluation]
- Publication défensive: [Option]

### 6.2 Documentation TRIZ
**Knowledge capture**:
- Problème résolu: [Description]
- Contradiction identifiée: [Description]
- Principes TRIZ appliqués: [Liste]
- Solution inventive: [Description]
- Résultats: [Mesures]

**Base de connaissances**:
- Ajout à la bibliothèque de cas TRIZ interne
- Patterns réutilisables extraits: [Liste]
- Analogies identifiées: [Liste]

### 6.3 Extension de la solution
**Application à d'autres problèmes**:
- Problème similaire 1: [Où la même approche peut s'appliquer]
- Problème similaire 2: [...]

**Innovation continue**:
- Améliorations futures: [Vision]
- Prochaines générations: [Évolution prévue]

# OUTILS TRIZ UTILISÉS

- ✅ Résultat Idéal Final (IFR)
- ✅ Analyse des contradictions (techniques et physiques)
- ✅ 40 Principes inventifs
- ✅ Matrice de contradictions
- ✅ Analyse des ressources (9 fenêtres)
- ✅ Lois d'évolution des systèmes
- ✅ Patterns d'évolution
- ✅ ARIZ (Algorithme de résolution)
- ✅ Analyse Substance-Champ
- ✅ Standards de solutions

# LIVRABLES

1. Analyse des contradictions
2. Concepts inventifs (10+ idées)
3. Évaluation et sélection
4. Solution détaillée développée
5. Plan d'implémentation
6. Stratégie de protection IP
7. Documentation pour base de connaissances

# CRITÈRES DE RÉUSSITE

- ✅ Contradiction éliminée (pas de compromis)
- ✅ Solution atteint >80% du Résultat Idéal Final
- ✅ Utilise principalement ressources disponibles
- ✅ Niveau d'innovation ≥4/5
- ✅ Faisabilité technique validée
- ✅ ROI positif démontré
- ✅ Potentiel de généralisation identifié`
                }
            ],
            'Innovation': [],
            'Formation': [],
            'Communication': []
        };

        // Pour les catégories non encore remplies, utiliser un template par défaut sophistiqué
        const defaultTemplate = {
            framework: 'STAR',
            description: `Prompt structuré pour ${category}`,
            template: `[Template sophistiqué à développer pour la catégorie ${category}]`
        };

        const categoryTemplates = templates[category];
        if (!categoryTemplates || categoryTemplates.length === 0) {
            return {
                category: category,
                title: this.generateTitle(category),
                description: defaultTemplate.description,
                framework: defaultTemplate.framework,
                text: defaultTemplate.template
            };
        }

        const selected = categoryTemplates[Math.floor(Math.random() * categoryTemplates.length)];

        return {
            category: category,
            title: this.generateTitle(category),
            description: selected.description,
            framework: selected.framework,
            text: selected.template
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
                <span class="prompt-framework">${prompt.framework || 'Framework'}</span>
            </div>
            <h3 class="prompt-title">${prompt.title}</h3>
            <p class="prompt-description">${prompt.description || 'Prompt professionnel structuré'}</p>
            <div class="prompt-text-container">
                <pre class="prompt-text">${prompt.text}</pre>
            </div>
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
