// Professional prompt generation system
class PromptGenerator {
    constructor() {
        this.profession = '';
        this.promptCategories = [
            'Analysis',
            'Creation',
            'Strategy',
            'Optimization',
            'Resolution',
            'Innovation',
            'Training',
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

        // Start generation
        startBtn.addEventListener('click', () => this.startGeneration());
        professionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startGeneration();
        });

        // Profession suggestions
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                professionInput.value = chip.textContent;
                this.startGeneration();
            });
        });

        // Change profession
        changeProfessionBtn.addEventListener('click', () => this.resetProfession());

        // Regenerate prompts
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

        // Generate 6 varied prompts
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
            'Analysis': [
                `As an expert in ${this.profession}, analyze in detail [TOPIC/SITUATION]. Provide a structured assessment including: strengths, weaknesses, opportunities, and risks. Propose actionable recommendations based on industry best practices.`,
                `Conduct an in-depth analysis of [DATA/ISSUE] from the perspective of a ${this.profession}. Identify key trends, important patterns, and critical insights. Present your findings as a structured report with prioritized recommendations.`,
                `As an experienced ${this.profession}, examine [CONTEXT/PROJECT] and perform a complete diagnosis. Assess the current situation, identify gaps, and propose a detailed action plan with measurable KPIs.`
            ],
            'Creation': [
                `As a creative ${this.profession}, design [DELIVERABLE/SOLUTION] for [OBJECTIVE/CLIENT]. The result must be innovative, practical, and aligned with current best practices. Detail your creative approach and justify your choices.`,
                `Develop an original concept for [PRODUCT/SERVICE/CONTENT] from a ${this.profession} perspective. Include: the main concept, key features, unique value proposition, and a step-by-step implementation plan.`,
                `Create a complete [FRAMEWORK/METHOD/SYSTEM] for [SPECIFIC NEED] in the field of ${this.profession}. Ensure it is reproducible, scalable, and easy to implement.`
            ],
            'Strategy': [
                `As a strategic ${this.profession}, develop a strategic plan for [OBJECTIVE]. Include: context analysis, SMART objectives, key strategies, specific tactics, timeline, and success indicators.`,
                `Develop a strategic roadmap for [PROJECT/INITIATIVE] from a ${this.profession} perspective. Identify key phases, critical milestones, necessary resources, and potential risks with their mitigation strategies.`,
                `Design a comprehensive strategy for [CHALLENGE/OPPORTUNITY] as an expert ${this.profession}. Provide a clear vision, measurable objectives, priority initiatives, and a detailed execution plan.`
            ],
            'Optimization': [
                `As a ${this.profession}, optimize [PROCESS/SYSTEM] to maximize [METRIC/RESULT]. Analyze the current state, identify inefficiencies, propose concrete improvements, and estimate the potential impact.`,
                `Conduct an optimization audit of [ACTIVITY/RESOURCE] with the expertise of a ${this.profession}. Identify quick wins, medium-term optimizations, and strategic transformations. Prioritize recommendations based on their ROI.`,
                `Improve the performance of [SPECIFIC DOMAIN] by applying ${this.profession} best practices. Provide an optimization plan with concrete actions, tracking metrics, and industry benchmarks.`
            ],
            'Resolution': [
                `As a ${this.profession} expert in problem-solving, analyze [PROBLEM] and propose viable solutions. Use a structured approach: problem definition, root cause analysis, generation of alternative solutions, and selection of the best option.`,
                `Solve [CHALLENGE/OBSTACLE] by adopting a ${this.profession} methodology. Break down the problem, identify constraints, explore multiple approaches, and recommend the most effective solution with an implementation plan.`,
                `Facing [PROBLEMATIC SITUATION], apply your expertise as a ${this.profession} to develop a complete solution. Include: diagnosis, resolution options, comparative analysis, recommended choice, and deployment plan.`
            ],
            'Innovation': [
                `As an innovative ${this.profession}, imagine how [TECHNOLOGY/TREND] could transform [FIELD/SECTOR]. Propose concrete use cases, evaluate feasibility, and paint a vision of the future.`,
                `Identify 5 innovation opportunities in [SECTOR/FIELD] from a ${this.profession} perspective. For each opportunity, describe: the concept, disruptive potential, expected benefits, and implementation prerequisites.`,
                `Design an innovative solution for [NEED/PROBLEM] by combining your expertise as a ${this.profession} with emerging technologies. Detail the innovation, its differentiation, potential impact, and development roadmap.`
            ],
            'Training': [
                `As a pedagogical ${this.profession}, create a comprehensive training program on [TOPIC]. Structure the content in progressive modules, define learning objectives, propose practical exercises, and evaluation criteria.`,
                `Develop a learning guide to master [SKILL/TOOL] intended for [TARGET AUDIENCE]. Adopt the didactic approach of a ${this.profession}: fundamental concepts, practical applications, common mistakes to avoid, and progressive exercises.`,
                `Design a skill development pathway on [THEME] with a ${this.profession} methodology. Include: prerequisites, detailed curriculum, recommended resources, practical projects, and certification steps.`
            ],
            'Communication': [
                `As a ${this.profession}, write professional communication on [TOPIC] intended for [AUDIENCE]. The message must be clear, persuasive, and adapted to the context. Include: key message, structured arguments, and call-to-action.`,
                `Prepare an impactful presentation on [THEME] from a ${this.profession} perspective. Structure the content to captivate the audience: hook, argued development, data visualization, and memorable conclusion.`,
                `Develop a communication strategy for [PROJECT/INITIATIVE] as an expert ${this.profession}. Define: key messages, appropriate channels, timing, content formats, and success metrics.`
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
            'Analysis': [
                'In-Depth Analysis',
                'Expert Diagnosis',
                'Strategic Assessment',
                'Complete Audit'
            ],
            'Creation': [
                'Creative Design',
                'Innovation Development',
                'Solution Design',
                'Custom Creation'
            ],
            'Strategy': [
                'Strategic Plan',
                'Complete Roadmap',
                'Strategic Vision',
                'Advanced Planning'
            ],
            'Optimization': [
                'Continuous Improvement',
                'Performance Optimization',
                'ROI Maximization',
                'Enhanced Efficiency'
            ],
            'Resolution': [
                'Problem Solution',
                'Challenge Resolution',
                'Situation Breakthrough',
                'Corrective Approach'
            ],
            'Innovation': [
                'Innovation Exploration',
                'Digital Transformation',
                'Creative Disruption',
                'Future Vision'
            ],
            'Training': [
                'Training Program',
                'Learning Path',
                'Skills Guide',
                'Expert Training'
            ],
            'Communication': [
                'Effective Communication',
                'Impactful Message',
                'Professional Presentation',
                'Influence Strategy'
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
                    📋 Copy prompt
                </button>
            </div>
        `;

        // Add copy event listener
        const copyBtn = card.querySelector('.btn-copy');
        copyBtn.addEventListener('click', () => this.copyPrompt(copyBtn));

        return card;
    }

    async copyPrompt(button) {
        const promptText = button.getAttribute('data-prompt');

        try {
            await navigator.clipboard.writeText(promptText);

            const originalText = button.textContent;
            button.textContent = '✓ Copied!';
            button.classList.add('copied');

            setTimeout(() => {
                button.textContent = originalText;
                button.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Copy error:', err);
            button.textContent = '❌ Error';
            setTimeout(() => {
                button.textContent = '📋 Copy prompt';
            }, 2000);
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Application initialization
document.addEventListener('DOMContentLoaded', () => {
    new PromptGenerator();
});
