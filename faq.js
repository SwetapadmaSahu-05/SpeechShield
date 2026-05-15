/* ============================
   FAQ PAGE JAVASCRIPT
   ============================ */

// ---- FAQ Data ----
const faqData = [
    {
        category: "General",
        icon: "🛡️",
        iconClass: "blue",
        id: "general",
        items: [
            {
                q: "What is SpeechShield?",
                a: "SpeechShield is an AI-powered hate speech detection platform that analyzes text in real time to identify harmful or offensive content. It helps individuals and organizations maintain safe, inclusive digital environments."
            },
            {
                q: "Is SpeechShield free to use?",
                a: "SpeechShield is currently available as a free tool for educational and research purposes. Future plans include premium tiers with advanced analytics and API access for developers."
            },
            {
                q: "What languages does SpeechShield support?",
                a: "At present, SpeechShield is optimized for English-language content. We are actively working on multilingual support and expect to roll out additional languages in upcoming releases."
            },
            {
                q: "Do I need an account to use SpeechShield?",
                a: "No. You can start analyzing text immediately without creating an account. However, an account will be required for accessing history, saved results, and API functionality in future updates."
            }
        ]
    },
    {
        category: "How It Works",
        icon: "⚙️",
        iconClass: "green",
        id: "how-it-works",
        items: [
            {
                q: "How does SpeechShield detect hate speech?",
                a: "SpeechShield uses a natural language processing (NLP) pipeline. Your text is first cleaned and tokenized, then passed to a machine learning model trained on diverse datasets. The model classifies the content and returns a confidence-scored result in under a second."
            },
            {
                q: "What types of hate speech can it detect?",
                a: "The model is trained to identify hate speech targeting individuals or groups based on race, gender, religion, nationality, disability, and sexual orientation, among other protected characteristics."
            },
            {
                q: "How accurate is the detection?",
                a: "SpeechShield achieves an accuracy rate of approximately 99.2% on our benchmark test sets. However, no AI model is perfect — context, sarcasm, and evolving language patterns can occasionally lead to false positives or negatives. Always apply human judgment alongside AI outputs."
            },
            {
                q: "What is a confidence score?",
                a: "The confidence score (0–100%) reflects how certain the model is about its classification. A score of 95% or above is considered highly confident. Scores below 70% should be treated with more scrutiny."
            }
        ]
    },
    {
        category: "Privacy & Data",
        icon: "🔒",
        iconClass: "lilac",
        id: "privacy",
        items: [
            {
                q: "Is the text I submit stored or logged?",
                a: "No. Text submitted for analysis is processed in memory and is not stored on our servers. We are committed to your privacy and do not retain user-submitted content after the session ends."
            },
            {
                q: "Do you share data with third parties?",
                a: "We do not sell or share user content with any third parties. Aggregate, anonymized statistics may be used internally to improve our models, but no personally identifiable information is ever processed."
            },
            {
                q: "Is SpeechShield GDPR compliant?",
                a: "We are designed with privacy in mind and aim for GDPR compliance. Since we don't store user-submitted text or require personal registration, data retention risks are minimal by design."
            }
        ]
    },
    {
        category: "Technical",
        icon: "💡",
        iconClass: "steel",
        id: "technical",
        items: [
            {
                q: "What technology powers SpeechShield?",
                a: "The backend is built with Python and Flask. The AI model leverages NLP techniques including tokenization, TF-IDF, and classification algorithms. The frontend uses HTML, CSS, JavaScript, and Three.js for interactive animations."
            },
            {
                q: "Is there an API available?",
                a: "An API is planned for a future release. It will allow developers to integrate SpeechShield's detection capabilities directly into their applications, platforms, and content moderation pipelines."
            },
            {
                q: "What is the maximum text length I can analyze?",
                a: "Currently, the analysis input is capped at 1,000 characters per submission to ensure optimal performance. Batch processing support for longer documents is on our development roadmap."
            },
            {
                q: "Can I use SpeechShield programmatically / automate it?",
                a: "Automated scripting against the current public interface is not officially supported. Please wait for the API release, which will offer rate-limited, documented programmatic access."
            }
        ]
    }
];

// ---- Build FAQ HTML ----
function buildFAQ(data) {
    const container = document.getElementById('faqContainer');
    container.innerHTML = '';

    data.forEach((cat, catIdx) => {
        const block = document.createElement('div');
        block.className = 'faq-category-block';
        block.dataset.category = cat.id;
        block.dataset.delay = catIdx + 1;

        const heading = `
            <h3 class="category-heading">
                <span class="cat-icon ${cat.iconClass}">${cat.icon}</span>
                ${cat.category}
            </h3>`;

        const items = cat.items.map((item, i) => `
            <div class="faq-item" id="faq-${cat.id}-${i}">
                <button class="faq-question" aria-expanded="false" aria-controls="ans-${cat.id}-${i}">
                    <span class="faq-q-text">${item.q}</span>
                    <span class="faq-chevron" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M2 4.5L7 9.5L12 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </span>
                </button>
                <div class="faq-answer" id="ans-${cat.id}-${i}" role="region">
                    <div class="faq-answer-inner">${item.a}</div>
                </div>
            </div>`).join('');

        block.innerHTML = heading + items;
        container.appendChild(block);
    });

    attachAccordionListeners();
}

// ---- Accordion Logic ----
function attachAccordionListeners() {
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const answer = item.querySelector('.faq-answer');
            const inner = item.querySelector('.faq-answer-inner');
            const isOpen = item.classList.contains('open');

            // Close all others in same category block
            const block = item.closest('.faq-category-block');
            block.querySelectorAll('.faq-item.open').forEach(openItem => {
                if (openItem !== item) {
                    openItem.classList.remove('open');
                    openItem.querySelector('.faq-answer').style.maxHeight = null;
                    openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });

            if (isOpen) {
                item.classList.remove('open');
                answer.style.maxHeight = null;
                btn.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('open');
                answer.style.maxHeight = inner.scrollHeight + 'px';
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

// ---- Search ----
function handleSearch(query) {
    const q = query.toLowerCase().trim();
    const noResults = document.getElementById('noResults');
    let anyVisible = false;

    document.querySelectorAll('.faq-item').forEach(item => {
        const qText = item.querySelector('.faq-q-text').textContent.toLowerCase();
        const aText = item.querySelector('.faq-answer-inner').textContent.toLowerCase();
        const matches = !q || qText.includes(q) || aText.includes(q);
        item.style.display = matches ? '' : 'none';
        if (matches) anyVisible = true;

        // Auto-open if search match found in answer
        if (q && aText.includes(q) && !qText.includes(q)) {
            const answer = item.querySelector('.faq-answer');
            const inner = item.querySelector('.faq-answer-inner');
            item.classList.add('open');
            answer.style.maxHeight = inner.scrollHeight + 'px';
        }
    });

    document.querySelectorAll('.faq-category-block').forEach(block => {
        const visible = [...block.querySelectorAll('.faq-item')].some(i => i.style.display !== 'none');
        block.style.display = visible ? '' : 'none';
    });

    noResults.style.display = anyVisible ? 'none' : 'block';
}

// ---- Category Filter ----
function filterCategory(catId) {
    document.querySelectorAll('.faq-category-block').forEach(block => {
        block.style.display = (catId === 'all' || block.dataset.category === catId) ? '' : 'none';
    });
    // Reset item visibility in case search was active
    document.querySelectorAll('.faq-item').forEach(item => item.style.display = '');
    document.getElementById('noResults').style.display = 'none';
    document.getElementById('faqSearch').value = '';
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    buildFAQ(faqData);

    // Search
    const searchInput = document.getElementById('faqSearch');
    searchInput.addEventListener('input', e => handleSearch(e.target.value));

    // Category buttons
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterCategory(btn.dataset.cat);
        });
    });

    // Animated count-up for stats
    function countUp(el, target, duration = 1600) {
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= target) {
                el.textContent = target + (el.dataset.suffix || '');
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(start) + (el.dataset.suffix || '');
            }
        }, 16);
    }

    // Trigger stats when in view
    const statsObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.faq-stat-num[data-count]').forEach(el => {
                    countUp(el, parseInt(el.dataset.count));
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const statsEl = document.querySelector('.faq-stats');
    if (statsEl) statsObserver.observe(statsEl);

    // Scroll-reveal for FAQ blocks
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.faq-category-block').forEach(block => {
        block.style.opacity = '0';
        block.style.transform = 'translateY(32px)';
        block.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(block);
    });
});
