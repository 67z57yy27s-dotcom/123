const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

const sectionLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
const sections = sectionLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
if ('IntersectionObserver' in window && sectionLinks.length && sections.length) {
  const linkById = new Map(sectionLinks.map(link => [link.getAttribute('href').slice(1), link]));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(link => link.classList.remove('active'));
      linkById.get(entry.target.id)?.classList.add('active');
    });
  }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}


// Bilingual presentation for the portfolio's primary navigation and content landmarks.
const languageButton = document.querySelector('.lang-toggle');
const languageMap = {
  '.site-nav a:nth-child(1)': ['我是谁', 'About me'],
  '.site-nav a:nth-child(2)': ['AI 工作现场', 'AI in practice'],
  '.site-nav a:nth-child(3)': ['项目与成果', 'Projects'],
  '.site-nav a:nth-child(4)': ['经历', 'Experience'],
  '.site-nav a:nth-child(5)': ['下载简历', 'Download CV'],
  '.site-nav a:nth-child(6)': ['联系', 'Contact'],
  '.hero .kicker': ['人力资源管理 · AI系统 · 业务运营', 'HR management · AI systems · business operations'],
  '.hero h1': ['把复杂工作，\n变成团队能继续使用的系统。', 'I turn complex work\ninto systems teams can keep using.'],
  '.hero-lede': ['我是高向楠。我从人和业务现场出发，把重复、混乱、容易出错的工作，整理成看得懂、跑得通、交得出去的系统。', 'I am Gao Xiangnan. I turn repetitive, messy and error-prone work into systems that people can understand, run and hand over.'],
  '.hero-proof span:last-child': ['把问题讲清楚，把结果留下来。', 'Make the problem clear. Leave a result behind.'],
  '.button-primary': ['看我的 AI 工作现场', 'See my AI work'],
  '.button-quiet': ['联系我 ↗', 'Get in touch ↗'],
  '.note-top span:first-child': ['我的工作方式', 'MY APPROACH'],
  '.note-chip': ['一个人 + AI = 可复用的系统', 'ONE PERSON + AI = A REUSABLE SYSTEM'],
  '.hero-note p': ['先厘清问题，串联数据、流程和工具，沉淀团队可以继续使用的标准。', 'Clarify the problem, connect people, process and tools, then leave a standard the team can reuse.'],
  '.metric-strip div:nth-child(1) span': ['条常态化自动化任务', 'ongoing automations'],
  '.metric-strip div:nth-child(2) span': ['份标准化工作日报沉淀', 'standard work reports'],
  '.metric-strip div:nth-child(3) span': ['单份报表自动产出', 'time to produce a report'],
  '.metric-strip div:nth-child(4) span': ['套绩效、制度流程交付成果', 'performance and process deliverables'],
  '#about .section-heading h2': ['我是谁', 'About me'],
  '#ai-work .section-heading h2': ['AI 工作现场', 'AI in practice'],
  '#ai-work .section-heading p': ['从发现问题，到做出工具，再让团队继续使用。', 'From finding the problem to building a tool the team can keep using.'],
  '.method .section-heading h2': ['我的工作方法', 'How I work'],
  '.method .section-heading p': ['先理解现场，再构建工具，最后留下能交接的成果。', 'Understand the context, build the tool, leave a handover-ready result.'],
  '#experience .section-heading h2': ['经历', 'Experience'],
  '#experience .section-heading p': ['从人才发展，到组织与业务系统。', 'From talent development to people and business systems.'],
  '#delivery .section-heading h2': ['项目与成果', 'Projects'],
  '#delivery .section-heading p': ['把真实问题做成可以交接、可以继续使用的成果。', 'Turning real problems into results people can hand over and keep using.'],
  '#delivery .section-link': ['下载完整简历', 'Download full CV'],
  '#contact .kicker': ['和我聊聊', 'LET\'S TALK'],
  '#contact h2': ['如果你正在寻找一个\n能把问题落到系统里的人', 'If you need someone\nwho can turn problems into systems'],
  '.contact-info p': ['人力资源管理 · AI 流程改造 · 业务数据运营', 'HR management · AI workflow design · business data operations']
};
const originalText = new Map();
function setLanguage(lang) {
  document.body.classList.toggle('lang-en', lang === 'en');
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  Object.entries(languageMap).forEach(([selector, values]) => {
    document.querySelectorAll(selector).forEach(el => {
      if (!originalText.has(el)) originalText.set(el, values[0]);
      el.textContent = lang === 'en' ? values[1] : values[0];
      if (values[1].includes('\n')) el.innerHTML = (lang === 'en' ? values[1] : values[0]).replace('\n', '<br>');
    });
  });
  if (languageButton) {
    languageButton.textContent = lang === 'en' ? '中' : 'EN';
    languageButton.setAttribute('aria-pressed', String(lang === 'en'));
    languageButton.setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
  }
  try { localStorage.setItem('portfolio-language', lang); } catch (_) {}
}
if (languageButton) {
  languageButton.addEventListener('click', () => setLanguage(document.body.classList.contains('lang-en') ? 'zh' : 'en'));
  let saved = 'zh';
  try { saved = localStorage.getItem('portfolio-language') || 'zh'; } catch (_) {}
  setLanguage(saved);
}

