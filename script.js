const siteData = {
    hero: {
        name: 'Ryan Chuang',
        title: '全棧開發者',
        subtitle: '專注於 React 生態系與 Python 後端開發，致力於打造高效、可擴展的 Web 應用。',
        ctaText: '查看作品',
        ctaLink: '#projects'
    },
    about: '我是一位全棧工程師，擅長將複雜的業務需求轉化為簡潔且強健的程式碼。重視技術如何解決真實世界的商業痛點。',
    skills: {
        'Frontend': ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
        'Backend': ['Python', 'Node.js', 'PostgreSQL', 'FastAPI'],
        'Tools': ['Docker', 'AWS', 'Git', 'CI/CD']
    },
    projects: [
        {
            title: '智慧物流管理系統',
            description: '使用 React 與 FastAPI 開發的即時物流追蹤平台，提升配送效率 30%。',
            tags: ['React', 'FastAPI', 'WebSocket'],
            github: '#',
            demo: '#'
        },
        {
            title: 'AI 文本摘要工具',
            description: '整合 GPT-4 API 的內容分析工具，支援多語言長文摘要。',
            tags: ['Python', 'OpenAI', 'Streamlit'],
            github: '#',
            demo: '#'
        },
        {
            title: '個人品牌作品集',
            description: '採用資料驅動架構開發的高效能靜態網站。',
            tags: ['HTML', 'CSS', 'JavaScript'],
            github: '#',
            demo: '#'
        }
    ],
    experience: [
        { company: 'Tech Solutions Inc.', role: '高級開發工程師', period: '2020 - 現在', achievements: ['帶領 5 人團隊重構核心產品', '優化資料庫查詢效能'] },
        { company: 'Creative Web Studio', role: '全棧工程師', period: '2020 - 2022', achievements: ['開發超過 20 個響應式網站', '導入自動化測試流程'] }
    ],
    contact: {
        email: 'ryan.chuang@example.com',
        github: 'github.com/ryanchuang',
        linkedin: 'linkedin.com/in/ryanchuang'
    },
    courses: [
        {
            title: 'Generative AI Practice with Python',
            description: 'Acquired proficiency in prompt engineering for workflow automation and developed Python-based generative AI integrations to enhance data processing efficiency.',
            institution: 'Google Colab',
            period: '2026',
            skillsLearned: ['Prompt Engineering', 'Python Automation', 'Data Integration']
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderExperience();
    renderContact();
    renderCourses();
});

function renderHero() {
    const hero = document.getElementById('hero-content');
    hero.innerHTML = `
        <h1>${siteData.hero.name}</h1>
        <p style="font-size: 1.5rem; color: #64748B; margin: 1rem 0;">${siteData.hero.title}</p>
        <p>${siteData.hero.subtitle}</p>
        <a href="${siteData.hero.ctaLink}" class="cta-button">${siteData.hero.ctaText}</a>
    `;
}

function renderAbout() {
    document.getElementById('about-content').innerHTML = `<p>${siteData.about}</p>`;
}

function renderSkills() {
    const container = document.getElementById('skills-container');
    for (const [category, skills] of Object.entries(siteData.skills)) {
        const div = document.createElement('div');
        div.style.marginBottom = '2rem';
        div.innerHTML = `<h3>${category}</h3>` + skills.map(s => `<span class="tag">${s}</span>`).join('');
        container.appendChild(div);
    }
}

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    siteData.projects.forEach(p => {
        grid.innerHTML += `
            <div class="project-card">
                <h3>${p.title}</h3>
                <p style="font-size: 0.9rem; color: #64748B; margin: 1rem 0;">${p.description}</p>
                <div>${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
                <div style="margin-top: 1rem;">
                    <a href="${p.github}" style="color: #38BDF8; font-size: 0.8rem; text-decoration: none;">GitHub →</a>
                </div>
            </div>
        `;
    });
}

function renderExperience() {
    const timeline = document.getElementById('experience-timeline');
    siteData.experience.forEach(exp => {
        timeline.innerHTML += `
            <div style="margin-bottom: 2rem; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 1rem;">
                <h4 style="color: #38BDF8;">${exp.role} @ ${exp.company}</h4>
                <small>${exp.period}</small>
                <ul style="margin-top: 0.5rem; list-style-position: inside;">
                    ${exp.achievements.map(a => `<li>${a}</li>`).join('')}
                </ul>
            </div>
        `;
    });
}

function renderContact() {
    const contact = siteData.contact;
    document.getElementById('contact-container').innerHTML = `
        <p>Email: <a href="mailto:${contact.email}" style="color: #38BDF8;">${contact.email}</a></p>
        <p>GitHub: <a href="https://${contact.github}" target="_blank" style="color: #38BDF8;">${contact.github}</a></p>
        <p>LinkedIn: <a href="https://${contact.linkedin}" target="_blank" style="color: #38BDF8;">${contact.linkedin}</a></p>
    `;
}

function renderCourses() {
    const container = document.getElementById('courses-container');
    siteData.courses.forEach(course => {
        container.innerHTML += `
            <div class="course-item">
                <h3 class="course-title">${course.title}</h3>
                <span class="course-institution">${course.institution}</span>
                <span class="course-year">${course.period}</span>
                <p class="course-description">${course.description}</p>
                <div style="margin-top: 0.5rem;">
                    ${course.skillsLearned.map(s => `<span class="tag">${s}</span>`).join('')}
                </div>
            </div>
        `;
    });
}
