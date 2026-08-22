const data = {
    "n8n": [
        {
            "title": "Daily Discussion | August 22, 2026",
            "url": "https://www.reddit.com/r/soccer/comments/1vv14as/daily_discussion_august_22_2026/",
            "subreddit": "soccer",
            "score": 22,
            "comments": 343,
            "engagement": 365
        },
        {
            "title": "How do you advertise your projects? And here what I tried so far.",
            "url": "https://www.reddit.com/r/SaaS/comments/1vv2jyy/how_do_you_advertise_your_projects_and_here_what/",
            "subreddit": "SaaS",
            "score": 12,
            "comments": 15,
            "engagement": 27
        },
        {
            "title": "Meta restricted my WhatsApp API number three days before a demo. Here's what I did instead of panicking.",
            "url": "https://www.reddit.com/r/n8n/comments/1vv7yzx/meta_restricted_my_whatsapp_api_number_three_days/",
            "subreddit": "n8n",
            "score": 3,
            "comments": 8,
            "engagement": 11
        },
        {
            "title": "How can GTM engineering help with an AI voice agents startup",
            "url": "https://www.reddit.com/r/gtmengineering/comments/1vuvkc3/how_can_gtm_engineering_help_with_an_ai_voice/",
            "subreddit": "gtmengineering",
            "score": 2,
            "comments": 4,
            "engagement": 6
        },
        {
            "title": "Whats the best way to learn n8n automations?",
            "url": "https://www.reddit.com/r/AiAutomations/comments/1vv7uh9/whats_the_best_way_to_learn_n8n_automations/",
            "subreddit": "AiAutomations",
            "score": 1,
            "comments": 4,
            "engagement": 5
        }
    ],
    "automacao": [
        {
            "title": "Fiz uma plataforma de automação por conta própria e agora minha empresa quer usar, devo entregar o código?",
            "url": "https://www.reddit.com/r/conselhodecarreira/comments/1vulz67/fiz_uma_plataforma_de_automa%C3%A7%C3%A3o_por_conta_pr%C3%B3pria/",
            "subreddit": "conselhodecarreira",
            "score": 6,
            "comments": 40,
            "engagement": 46
        },
        {
            "title": "Desistindo da área de TI/Engenharia de dados/MLOps/Analista depois de 4 anos",
            "url": "https://www.reddit.com/r/empreendedorismo/comments/1vufkle/desistindo_da_%C3%A1rea_de_tiengenharia_de/",
            "subreddit": "empreendedorismo",
            "score": 17,
            "comments": 25,
            "engagement": 42
        },
        {
            "title": "Fiz uma plataforma de automação por conta própria e agora minha empresa quer usar, devo entregar o código?",
            "url": "https://www.reddit.com/r/empreendedorismo/comments/1vulz67/fiz_uma_plataforma_de_automa%C3%A7%C3%A3o_por_conta_pr%C3%B3pria/",
            "subreddit": "empreendedorismo",
            "score": 1,
            "comments": 40,
            "engagement": 41
        },
        {
            "title": "Fiz uma plataforma de automação por conta própria e agora minha empresa quer usar, devo entregar o código?",
            "url": "https://www.reddit.com/r/PythonBrasil/comments/1vulk4q/fiz_uma_plataforma_de_automa%C3%A7%C3%A3o_por_conta_pr%C3%B3pria/",
            "subreddit": "PythonBrasil",
            "score": 10,
            "comments": 14,
            "engagement": 24
        },
        {
            "title": "Fiz um jogo sobre abrir 500.000 caixas, o que vocês gostariam de encontrar dentro delas?",
            "url": "https://www.reddit.com/r/jogatina/comments/1vueaqx/fiz_um_jogo_sobre_abrir_500000_caixas_o_que_voc%C3%AAs/",
            "subreddit": "jogatina",
            "score": 20,
            "comments": 3,
            "engagement": 23
        }
    ]
};

const createCard = (post, index) => {
    return `
        <div class="post-card" style="animation: fadeInSlideUp 0.5s ease-out ${index * 0.1}s forwards; opacity: 0;">
            <div class="post-rank">#${index + 1}</div>
            <div class="post-header">
                <h3 class="post-title">${post.title}</h3>
            </div>
            
            <div class="post-meta">
                <span class="badge badge-subreddit">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                    r/${post.subreddit}
                </span>
                
                <div class="stat">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                    ${post.score}
                </div>
                
                <div class="stat">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                    ${post.comments}
                </div>

                <div class="stat stat-engage">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                    ${post.engagement} Engajamento
                </div>
            </div>

            <div class="post-footer">
                <a href="${post.url}" target="_blank" rel="noopener noreferrer" class="read-btn">
                    Ver no Reddit
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
            </div>
        </div>
    `;
};

// Render posts
const renderPosts = () => {
    const n8nGrid = document.getElementById('n8n-grid');
    const automacaoGrid = document.getElementById('automacao-grid');
    
    n8nGrid.innerHTML = data.n8n.map((post, index) => createCard(post, index)).join('');
    automacaoGrid.innerHTML = data.automacao.map((post, index) => createCard(post, index)).join('');
};

// Handle Tabs
const initTabs = () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked
            btn.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });
};

// Glassmorphism hover effect (mouse tracking)
const initHoverEffect = () => {
    const grids = document.querySelectorAll('.posts-grid');
    
    grids.forEach(grid => {
        grid.addEventListener('mousemove', e => {
            for (const card of grid.getElementsByClassName('post-card')) {
                const rect = card.getBoundingClientRect(),
                      x = e.clientX - rect.left,
                      y = e.clientY - rect.top;

                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);
            }
        });
    });
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderPosts();
    initTabs();
    
    // Slight delay to allow DOM to render cards before attaching listeners
    setTimeout(initHoverEffect, 100);
});
