// Coaching Assessment — Cartographie des compétences produit
class CoachingAssessment {
    constructor() {
        this.coachee = {};
        this.ratings = {};
        this.categories = [
            {
                id: 'product-management',
                name: 'Product Management',
                icon: '🎯',
                skills: [
                    { id: 'vision', label: 'Vision produit', description: 'Capacité à définir et communiquer une vision produit claire et inspirante' },
                    { id: 'roadmap', label: 'Roadmap & Priorisation', description: 'Construction de roadmap, frameworks de priorisation (RICE, MoSCoW, Impact/Effort)' },
                    { id: 'stakeholders', label: 'Gestion des stakeholders', description: 'Alignement, négociation et communication avec les parties prenantes' },
                    { id: 'product-strategy', label: 'Stratégie produit', description: 'Positionnement, différenciation, go-to-market' },
                    { id: 'backlog', label: 'Gestion du backlog', description: 'Organisation, refinement, priorisation continue du backlog' }
                ]
            },
            {
                id: 'discovery',
                name: 'Discovery',
                icon: '🔍',
                skills: [
                    { id: 'user-research', label: 'Recherche utilisateur', description: 'Interviews, observations terrain, personas, jobs-to-be-done' },
                    { id: 'problem-framing', label: 'Cadrage de problème', description: 'Problem statement, hypothèses, distinction problème vs solution' },
                    { id: 'ideation', label: 'Idéation & Exploration', description: 'Design thinking, brainstorming structuré, opportunity solution tree' },
                    { id: 'prototyping', label: 'Prototypage & Tests', description: 'Prototypes rapides, tests utilisateurs, itération' },
                    { id: 'validation', label: 'Validation d\'hypothèses', description: 'Expérimentation, fake door tests, MVPs, lean startup' }
                ]
            },
            {
                id: 'delivery',
                name: 'Delivery',
                icon: '🚀',
                skills: [
                    { id: 'agile', label: 'Méthodologies agiles', description: 'Scrum, Kanban, rituels, adaptation des méthodes au contexte' },
                    { id: 'sprint-mgmt', label: 'Gestion de sprint', description: 'Planning, daily, review, retro — facilitation et efficacité' },
                    { id: 'collab-tech', label: 'Collaboration technique', description: 'Travail avec les devs, compréhension technique, arbitrages' },
                    { id: 'shipping', label: 'Capacité à livrer', description: 'Rythme de livraison, gestion du scope, feature flags, releases' },
                    { id: 'quality', label: 'Qualité & Dette technique', description: 'Gestion de la qualité, arbitrage feature vs dette, monitoring' }
                ]
            },
            {
                id: 'business',
                name: 'Enjeux Business',
                icon: '💼',
                skills: [
                    { id: 'business-model', label: 'Business model', description: 'Compréhension du modèle économique, revenue streams, pricing' },
                    { id: 'metrics-business', label: 'Metrics business', description: 'ARR, MRR, churn, LTV, CAC, unit economics' },
                    { id: 'market', label: 'Connaissance marché', description: 'Veille concurrentielle, tendances, positionnement' },
                    { id: 'roi', label: 'ROI & Impact business', description: 'Mesure de la valeur créée, business case, P&L produit' },
                    { id: 'growth', label: 'Growth & Acquisition', description: 'Funnels, activation, rétention, viralité, product-led growth' }
                ]
            },
            {
                id: 'documentation',
                name: 'Documentation',
                icon: '📝',
                skills: [
                    { id: 'user-stories', label: 'User stories & Specs', description: 'Rédaction de user stories, critères d\'acceptation, specs fonctionnelles' },
                    { id: 'prd', label: 'PRD / Brief produit', description: 'Product Requirements Document, one-pagers, briefs structurés' },
                    { id: 'process-doc', label: 'Documentation de process', description: 'Playbooks, guidelines, rituels documentés' },
                    { id: 'decision-log', label: 'Decision log & ADR', description: 'Traçabilité des décisions, Architecture Decision Records' },
                    { id: 'knowledge-sharing', label: 'Partage de connaissance', description: 'Wiki, onboarding docs, documentation technique accessible' }
                ]
            },
            {
                id: 'okr-goals',
                name: 'OKR & Objectifs',
                icon: '📊',
                skills: [
                    { id: 'okr-definition', label: 'Définition d\'OKR', description: 'Formulation d\'Objectives et Key Results pertinents et mesurables' },
                    { id: 'okr-alignment', label: 'Alignement stratégique', description: 'Cascade des OKR, lien avec la stratégie d\'entreprise' },
                    { id: 'okr-tracking', label: 'Suivi & Revue', description: 'Check-ins réguliers, scoring, ajustements mid-quarter' },
                    { id: 'goal-setting', label: 'Définition d\'objectifs', description: 'SMART goals, north star metric, outcome vs output' },
                    { id: 'impact-measurement', label: 'Mesure d\'impact', description: 'Attribution, causalité vs corrélation, post-mortems de features' }
                ]
            },
            {
                id: 'data-analytics',
                name: 'Data & Analytics',
                icon: '📈',
                skills: [
                    { id: 'product-metrics', label: 'Metrics produit', description: 'DAU/MAU, rétention, engagement, funnels de conversion' },
                    { id: 'analytics-tools', label: 'Outils analytics', description: 'Amplitude, Mixpanel, GA, SQL, dashboards' },
                    { id: 'ab-testing', label: 'A/B Testing', description: 'Design d\'expériences, significance statistique, interprétation' },
                    { id: 'data-driven', label: 'Culture data-driven', description: 'Prise de décision basée sur les données, data storytelling' },
                    { id: 'qualitative', label: 'Données qualitatives', description: 'NPS, CSAT, feedback loops, support insights' }
                ]
            },
            {
                id: 'leadership',
                name: 'Leadership & Influence',
                icon: '👥',
                skills: [
                    { id: 'influence', label: 'Influence sans autorité', description: 'Persuasion, négociation, construction de consensus' },
                    { id: 'communication', label: 'Communication', description: 'Présentations, storytelling, communication écrite et orale' },
                    { id: 'team-collab', label: 'Collaboration d\'équipe', description: 'Travail cross-fonctionnel, facilitation, résolution de conflits' },
                    { id: 'mentoring', label: 'Mentorat & Coaching', description: 'Accompagnement de juniors, feedback constructif, délégation' },
                    { id: 'continuous-learning', label: 'Apprentissage continu', description: 'Veille, communautés, formation continue, curiosité intellectuelle' }
                ]
            }
        ];
        this.levels = [
            { value: 0, label: 'Non évalué', color: '#666' },
            { value: 1, label: 'Débutant', color: '#ef4444', description: 'Peu ou pas d\'expérience, besoin de formation' },
            { value: 2, label: 'Notions', color: '#f97316', description: 'Connaît les bases, applique avec accompagnement' },
            { value: 3, label: 'Intermédiaire', color: '#eab308', description: 'Autonome sur les fondamentaux, en progression' },
            { value: 4, label: 'Avancé', color: '#22c55e', description: 'Maîtrise solide, capable de former les autres' },
            { value: 5, label: 'Expert', color: '#1ab394', description: 'Excellence, référent sur le sujet, innove' }
        ];
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('start-assessment-btn').addEventListener('click', () => this.startAssessment());
        document.getElementById('generate-report-btn').addEventListener('click', () => this.generateReport());
        document.getElementById('back-to-assessment').addEventListener('click', () => this.showSection('assessment-section'));
        document.getElementById('copy-report-btn').addEventListener('click', () => this.copyReport());
        document.getElementById('new-assessment-btn').addEventListener('click', () => this.resetAll());

        // Enter key on coachee form
        document.querySelectorAll('#coachee-section input, #coachee-section select').forEach(el => {
            el.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.startAssessment();
            });
        });
    }

    startAssessment() {
        const name = document.getElementById('coachee-name').value.trim();
        const role = document.getElementById('coachee-role').value.trim();

        if (!name || !role) {
            if (!name) this.flashError('coachee-name');
            if (!role) this.flashError('coachee-role');
            return;
        }

        this.coachee = {
            name,
            role,
            experience: document.getElementById('coachee-experience').value,
            company: document.getElementById('coachee-company').value.trim(),
            goal: document.getElementById('coachee-goal').value.trim()
        };

        document.getElementById('badge-name').textContent = name;
        document.getElementById('badge-role').textContent = role;

        this.buildAssessmentForm();
        this.showSection('assessment-section');
    }

    flashError(elementId) {
        const el = document.getElementById(elementId);
        el.style.borderColor = '#ef4444';
        el.focus();
        setTimeout(() => { el.style.borderColor = ''; }, 2000);
    }

    buildAssessmentForm() {
        const container = document.getElementById('categories-container');
        container.innerHTML = '';

        this.categories.forEach((category, catIndex) => {
            const catEl = document.createElement('div');
            catEl.className = 'assessment-category';
            catEl.innerHTML = `
                <div class="category-header" data-category="${category.id}">
                    <span class="category-icon">${category.icon}</span>
                    <h3>${category.name}</h3>
                    <span class="category-score" id="cat-score-${category.id}">— / 5</span>
                    <span class="category-toggle">▼</span>
                </div>
                <div class="category-body" id="cat-body-${category.id}">
                    ${category.skills.map(skill => this.buildSkillRow(category.id, skill)).join('')}
                    <div class="category-notes">
                        <label for="notes-${category.id}">Notes / Observations</label>
                        <textarea id="notes-${category.id}" rows="2" placeholder="Observations, contexte, exemples concrets..."></textarea>
                    </div>
                </div>
            `;
            container.appendChild(catEl);

            // Toggle category
            catEl.querySelector('.category-header').addEventListener('click', () => {
                const body = document.getElementById(`cat-body-${category.id}`);
                body.classList.toggle('collapsed');
                catEl.querySelector('.category-toggle').textContent = body.classList.contains('collapsed') ? '▶' : '▼';
            });

            // Open first category by default
            if (catIndex > 0) {
                document.getElementById(`cat-body-${category.id}`).classList.add('collapsed');
                catEl.querySelector('.category-toggle').textContent = '▶';
            }
        });

        this.updateProgress();
    }

    buildSkillRow(categoryId, skill) {
        const key = `${categoryId}__${skill.id}`;
        return `
            <div class="skill-row" id="row-${key}">
                <div class="skill-info">
                    <span class="skill-label">${skill.label}</span>
                    <span class="skill-description">${skill.description}</span>
                </div>
                <div class="skill-rating" id="rating-${key}">
                    ${this.levels.slice(1).map(level => `
                        <button class="rating-btn" data-key="${key}" data-value="${level.value}" title="${level.label}: ${level.description}" style="--level-color: ${level.color}">
                            ${level.value}
                        </button>
                    `).join('')}
                    <span class="rating-label" id="label-${key}">Non évalué</span>
                </div>
            </div>
        `;
    }

    setupRatingListeners() {
        // Already handled via event delegation below
    }

    handleRatingClick(e) {
        const btn = e.target.closest('.rating-btn');
        if (!btn) return;

        const key = btn.dataset.key;
        const value = parseInt(btn.dataset.value);

        // Toggle: if same value clicked, unset
        if (this.ratings[key] === value) {
            delete this.ratings[key];
            this.updateRatingUI(key, 0);
        } else {
            this.ratings[key] = value;
            this.updateRatingUI(key, value);
        }

        this.updateCategoryScore(key.split('__')[0]);
        this.updateProgress();
    }

    updateRatingUI(key, value) {
        const container = document.getElementById(`rating-${key}`);
        if (!container) return;

        container.querySelectorAll('.rating-btn').forEach(btn => {
            const btnValue = parseInt(btn.dataset.value);
            btn.classList.toggle('active', btnValue === value);
            btn.classList.toggle('below-active', btnValue < value && value > 0);
        });

        const level = this.levels.find(l => l.value === value);
        const label = document.getElementById(`label-${key}`);
        if (label) {
            label.textContent = level ? level.label : 'Non évalué';
            label.style.color = level ? level.color : '#666';
        }
    }

    updateCategoryScore(categoryId) {
        const category = this.categories.find(c => c.id === categoryId);
        if (!category) return;

        const scores = category.skills
            .map(s => this.ratings[`${categoryId}__${s.id}`])
            .filter(v => v !== undefined);

        const scoreEl = document.getElementById(`cat-score-${categoryId}`);
        if (scores.length === 0) {
            scoreEl.textContent = '— / 5';
            scoreEl.style.color = '';
            return;
        }

        const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        const rounded = Math.round(avg * 10) / 10;
        scoreEl.textContent = `${rounded} / 5`;

        const level = this.levels.find(l => l.value === Math.round(avg));
        if (level) scoreEl.style.color = level.color;
    }

    updateProgress() {
        const totalSkills = this.categories.reduce((sum, c) => sum + c.skills.length, 0);
        const rated = Object.keys(this.ratings).length;
        const pct = totalSkills > 0 ? (rated / totalSkills) * 100 : 0;

        document.getElementById('progress-bar').style.width = `${pct}%`;
        document.getElementById('progress-text').textContent = `${rated} / ${totalSkills} compétences évaluées`;
    }

    generateReport() {
        const rated = Object.keys(this.ratings).length;
        if (rated === 0) {
            alert('Veuillez évaluer au moins quelques compétences avant de générer le bilan.');
            return;
        }

        document.getElementById('result-badge-name').textContent = this.coachee.name;
        document.getElementById('result-badge-role').textContent = this.coachee.role;

        this.drawRadarChart();
        this.buildScoresList();
        this.buildSummary();
        this.buildRecommendations();
        this.showSection('results-section');
    }

    getCategoryAverages() {
        return this.categories.map(category => {
            const scores = category.skills
                .map(s => this.ratings[`${category.id}__${s.id}`])
                .filter(v => v !== undefined);

            const avg = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
            return {
                category,
                average: Math.round(avg * 10) / 10,
                count: scores.length,
                total: category.skills.length
            };
        });
    }

    drawRadarChart() {
        const canvas = document.getElementById('radar-chart');
        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;

        canvas.width = 500 * dpr;
        canvas.height = 500 * dpr;
        canvas.style.width = '500px';
        canvas.style.height = '500px';
        ctx.scale(dpr, dpr);

        const centerX = 250;
        const centerY = 250;
        const maxRadius = 180;
        const averages = this.getCategoryAverages();
        const n = averages.length;

        ctx.clearRect(0, 0, 500, 500);

        // Draw grid circles
        for (let level = 1; level <= 5; level++) {
            const r = (level / 5) * maxRadius;
            ctx.beginPath();
            ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(26, 179, 148, 0.15)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Level label
            ctx.fillStyle = 'rgba(184, 212, 212, 0.5)';
            ctx.font = '11px Segoe UI';
            ctx.textAlign = 'center';
            ctx.fillText(level.toString(), centerX, centerY - r + 14);
        }

        // Draw axes
        const angleStep = (Math.PI * 2) / n;
        averages.forEach((item, i) => {
            const angle = -Math.PI / 2 + i * angleStep;
            const x = centerX + Math.cos(angle) * maxRadius;
            const y = centerY + Math.sin(angle) * maxRadius;

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(x, y);
            ctx.strokeStyle = 'rgba(26, 179, 148, 0.2)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Labels
            const labelR = maxRadius + 30;
            const lx = centerX + Math.cos(angle) * labelR;
            const ly = centerY + Math.sin(angle) * labelR;

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 12px Segoe UI';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            const name = item.category.name;
            if (name.length > 15) {
                const words = name.split(' ');
                const mid = Math.ceil(words.length / 2);
                ctx.fillText(words.slice(0, mid).join(' '), lx, ly - 8);
                ctx.fillText(words.slice(mid).join(' '), lx, ly + 8);
            } else {
                ctx.fillText(name, lx, ly);
            }
        });

        // Draw data polygon
        ctx.beginPath();
        averages.forEach((item, i) => {
            const angle = -Math.PI / 2 + i * angleStep;
            const r = (item.average / 5) * maxRadius;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(26, 179, 148, 0.2)';
        ctx.fill();
        ctx.strokeStyle = '#1ab394';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Draw data points
        averages.forEach((item, i) => {
            const angle = -Math.PI / 2 + i * angleStep;
            const r = (item.average / 5) * maxRadius;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;

            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#1ab394';
            ctx.fill();
            ctx.strokeStyle = '#0a4f4f';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Score labels on points
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 11px Segoe UI';
            ctx.textAlign = 'center';
            ctx.fillText(item.average.toString(), x, y - 12);
        });
    }

    buildScoresList() {
        const container = document.getElementById('scores-list');
        const averages = this.getCategoryAverages();

        container.innerHTML = averages.map(item => {
            const pct = (item.average / 5) * 100;
            const level = this.levels.find(l => l.value === Math.round(item.average));
            const color = level ? level.color : '#666';

            return `
                <div class="score-row">
                    <div class="score-header">
                        <span class="score-icon">${item.category.icon}</span>
                        <span class="score-name">${item.category.name}</span>
                        <span class="score-value" style="color: ${color}">${item.average} / 5</span>
                    </div>
                    <div class="score-bar-bg">
                        <div class="score-bar-fill" style="width: ${pct}%; background: ${color}"></div>
                    </div>
                    <span class="score-detail">${item.count} / ${item.total} évalué${item.count > 1 ? 's' : ''} ${level ? '· ' + level.label : ''}</span>
                </div>
            `;
        }).join('');
    }

    buildSummary() {
        const averages = this.getCategoryAverages().filter(a => a.count > 0);
        const sorted = [...averages].sort((a, b) => b.average - a.average);

        const strengthsList = document.getElementById('strengths-list');
        const improvementsList = document.getElementById('improvements-list');

        const strengths = sorted.filter(a => a.average >= 3.5).slice(0, 4);
        const improvements = sorted.filter(a => a.average < 3.5).sort((a, b) => a.average - b.average).slice(0, 4);

        if (strengths.length === 0 && sorted.length > 0) {
            strengths.push(sorted[0]);
        }
        if (improvements.length === 0 && sorted.length > 1) {
            improvements.push(sorted[sorted.length - 1]);
        }

        strengthsList.innerHTML = strengths.map(s =>
            `<li><strong>${s.category.icon} ${s.category.name}</strong> — ${s.average}/5 ${this.getLevelComment(s.average, 'strength')}</li>`
        ).join('');

        improvementsList.innerHTML = improvements.map(s =>
            `<li><strong>${s.category.icon} ${s.category.name}</strong> — ${s.average}/5 ${this.getLevelComment(s.average, 'improvement')}</li>`
        ).join('');
    }

    getLevelComment(avg, type) {
        if (type === 'strength') {
            if (avg >= 4.5) return '— Niveau expert, peut mentorer';
            if (avg >= 4) return '— Solide maîtrise';
            if (avg >= 3.5) return '— Bonne base à consolider';
            return '— Point relativement fort';
        }
        if (avg <= 1.5) return '— Priorité haute, formation nécessaire';
        if (avg <= 2.5) return '— Axe de travail important';
        if (avg <= 3) return '— À renforcer progressivement';
        return '— Marge de progression identifiée';
    }

    buildRecommendations() {
        const container = document.getElementById('recommendations-list');
        const averages = this.getCategoryAverages().filter(a => a.count > 0);
        const weakest = [...averages].sort((a, b) => a.average - b.average).slice(0, 3);

        const recommendations = weakest.map(item => {
            const recs = this.getRecommendationsFor(item.category.id, item.average);
            return `
                <div class="recommendation-card">
                    <h4>${item.category.icon} ${item.category.name} <span class="rec-score">(${item.average}/5)</span></h4>
                    <ul>
                        ${recs.map(r => `<li>${r}</li>`).join('')}
                    </ul>
                </div>
            `;
        });

        container.innerHTML = recommendations.join('');
    }

    getRecommendationsFor(categoryId, avg) {
        const recMap = {
            'product-management': [
                'Lire "Inspired" de Marty Cagan pour les fondamentaux de la vision produit',
                'Pratiquer le framework RICE sur 5 features de votre backlog actuel',
                'Mettre en place un stakeholder mapping et un rituel de sync hebdo',
                'Rédiger et pitcher une vision produit à 6 mois'
            ],
            'discovery': [
                'Réaliser 5 interviews utilisateurs cette semaine avec un guide structuré',
                'Construire un Opportunity Solution Tree sur votre problématique principale',
                'Pratiquer le "Problem Statement Canvas" sur un cas concret',
                'Lancer un prototype rapide (Figma) et le tester avec 3 utilisateurs'
            ],
            'delivery': [
                'Auditer vos rituels agiles actuels et identifier les points de friction',
                'Mettre en place un "Definition of Done" partagée avec l\'équipe',
                'Suivre le cycle time et le throughput pendant 2 sprints',
                'Organiser un pairing session avec un développeur senior'
            ],
            'business': [
                'Construire un tableau de unit economics de votre produit',
                'Analyser 3 concurrents avec un framework structuré (canvas)',
                'Calculer le ROI de vos 3 dernières features livrées',
                'Présenter un business case chiffré pour votre prochaine initiative'
            ],
            'documentation': [
                'Écrire un PRD template et l\'utiliser sur votre prochain projet',
                'Documenter 3 décisions produit récentes en ADR (Architecture Decision Record)',
                'Créer un template de user story avec critères d\'acceptation',
                'Mettre en place un wiki produit pour l\'équipe'
            ],
            'okr-goals': [
                'Lire "Measure What Matters" de John Doerr',
                'Rédiger 1 Objective et 3 Key Results pour le prochain trimestre',
                'Mettre en place un check-in OKR bi-mensuel',
                'Distinguer output metrics vs outcome metrics sur vos projets en cours'
            ],
            'data-analytics': [
                'Définir les 5 metrics clés de votre produit (north star + health metrics)',
                'Créer un dashboard de suivi avec vos outils existants',
                'Analyser un funnel de conversion et identifier les points de drop',
                'Planifier un A/B test sur une feature existante'
            ],
            'leadership': [
                'Préparer et livrer une product review à votre leadership',
                'Pratiquer la communication non-violente dans vos prochains désaccords',
                'Proposer un mentoring croisé avec un PM d\'une autre équipe',
                'Lire "Radical Candor" de Kim Scott pour le feedback'
            ]
        };

        const recs = recMap[categoryId] || [];
        if (avg <= 2) return recs.slice(0, 3);
        if (avg <= 3) return recs.slice(1, 3);
        return recs.slice(2, 4);
    }

    async copyReport() {
        const report = this.buildTextReport();

        try {
            await navigator.clipboard.writeText(report);
            const btn = document.getElementById('copy-report-btn');
            btn.textContent = '✓ Bilan copié !';
            btn.classList.add('copied');
            setTimeout(() => {
                btn.textContent = '📋 Copier le bilan';
                btn.classList.remove('copied');
            }, 2500);
        } catch (err) {
            console.error('Copy error:', err);
        }
    }

    buildTextReport() {
        const averages = this.getCategoryAverages();
        const date = new Date().toLocaleDateString('fr-FR');
        const globalAvg = averages.filter(a => a.count > 0).reduce((sum, a) => sum + a.average, 0) /
            Math.max(averages.filter(a => a.count > 0).length, 1);

        let report = `BILAN COACHING — ÉVALUATION INITIALE\n`;
        report += `${'='.repeat(50)}\n\n`;
        report += `Date : ${date}\n`;
        report += `Coaché : ${this.coachee.name}\n`;
        report += `Rôle : ${this.coachee.role}\n`;
        if (this.coachee.experience) report += `Expérience : ${this.coachee.experience}\n`;
        if (this.coachee.company) report += `Contexte : ${this.coachee.company}\n`;
        if (this.coachee.goal) report += `Objectif coaching : ${this.coachee.goal}\n`;
        report += `\nScore global : ${Math.round(globalAvg * 10) / 10} / 5\n`;
        report += `\n${'─'.repeat(50)}\n`;
        report += `SCORES PAR DOMAINE\n`;
        report += `${'─'.repeat(50)}\n\n`;

        averages.forEach(item => {
            const bar = '█'.repeat(Math.round(item.average)) + '░'.repeat(5 - Math.round(item.average));
            report += `${item.category.icon} ${item.category.name.padEnd(22)} ${bar} ${item.average}/5\n`;

            // Detail per skill
            item.category.skills.forEach(skill => {
                const val = this.ratings[`${item.category.id}__${skill.id}`];
                if (val !== undefined) {
                    const level = this.levels.find(l => l.value === val);
                    report += `   └ ${skill.label.padEnd(28)} ${val}/5 (${level ? level.label : ''})\n`;
                }
            });

            const notes = document.getElementById(`notes-${item.category.id}`);
            if (notes && notes.value.trim()) {
                report += `   📌 Notes: ${notes.value.trim()}\n`;
            }
            report += '\n';
        });

        // Strengths & improvements
        const sorted = [...averages].filter(a => a.count > 0).sort((a, b) => b.average - a.average);
        report += `${'─'.repeat(50)}\n`;
        report += `POINTS FORTS\n`;
        report += `${'─'.repeat(50)}\n`;
        sorted.filter(a => a.average >= 3.5).slice(0, 3).forEach(s => {
            report += `  ✅ ${s.category.name} (${s.average}/5)\n`;
        });

        report += `\n${'─'.repeat(50)}\n`;
        report += `AXES DE PROGRESSION\n`;
        report += `${'─'.repeat(50)}\n`;
        sorted.filter(a => a.average < 3.5).sort((a, b) => a.average - b.average).slice(0, 3).forEach(s => {
            report += `  🔶 ${s.category.name} (${s.average}/5)\n`;
        });

        report += `\n${'─'.repeat(50)}\n`;
        report += `Généré par Coaching Assessment Tool\n`;

        return report;
    }

    resetAll() {
        this.coachee = {};
        this.ratings = {};
        document.getElementById('coachee-name').value = '';
        document.getElementById('coachee-role').value = '';
        document.getElementById('coachee-experience').value = '';
        document.getElementById('coachee-company').value = '';
        document.getElementById('coachee-goal').value = '';
        this.showSection('coachee-section');
    }

    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(sectionId).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const app = new CoachingAssessment();

    // Event delegation for rating buttons
    document.addEventListener('click', (e) => app.handleRatingClick(e));
});
