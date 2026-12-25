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
Object.assign(languageMap, {
  '#results-title': ['代表性成果', 'Selected results'],
  '.selected-results .section-heading p': ['用数字说明我如何把工作做成可运行的系统。', 'A few numbers that show how I turn work into systems people can run.'],
  '.results-grid article:nth-child(1) h3': ['核心岗位招聘', 'Core roles filled'],
  '.results-grid article:nth-child(1) p': ['从需求确认、筛选到入职，形成可复用的招聘闭环。', 'A repeatable hiring loop from intake and screening to onboarding.'],
  '.results-grid article:nth-child(2) h3': ['持续运行的自动化任务', 'Automations still running'],
  '.results-grid article:nth-child(2) p': ['覆盖日报、提醒、数据分发和流程稳定性检查。', 'Daily reports, reminders, data delivery and workflow checks.'],
  '.results-grid article:nth-child(3) h3': ['单份报表自动产出', 'Report production time'],
  '.results-grid article:nth-child(3) p': ['通过取数、清洗、校验和模板化，减少重复整理。', 'Data extraction, cleaning, validation and templates reduce repetitive work.'],
  '.toolkit .section-heading p': ['我把工具放进业务语境里，让它们成为工作的一部分。', 'I place tools inside the business context so they become part of the work.'],
  '.toolkit-grid article:nth-child(1) h3': ['人力资源管理', 'People operations'],
  '.toolkit-grid article:nth-child(1) p': ['招聘、绩效、培训、员工关系与组织盘点。', 'Hiring, performance, learning, employee relations and organization reviews.'],
  '.toolkit-grid article:nth-child(2) h3': ['数据与流程', 'Data and process'],
  '.toolkit-grid article:nth-child(2) p': ['Python、Excel、接口取数、清洗、分析和校验。', 'Python, Excel, API data, cleaning, analysis and validation.'],
  '.toolkit-grid article:nth-child(3) h3': ['AI 与自动化', 'AI and automation'],
  '.toolkit-grid article:nth-child(3) p': ['企业微信机器人、自动化任务、知识库与模型调用。', 'WeCom bots, scheduled automation, knowledge bases and model workflows.'],
  '.method-flow': ['理解现场 → 拆解流程 → 构建工具 → 校验结果 → 留下可复用资产', 'Understand context → map the process → build the tool → validate the result → leave a reusable asset'],
  '#about .about-intro .lead': ['我是 HRBP、培训与发展、人事行政管理者，也是一名把 AI 放进业务流程的人。', 'I am an HRBP and people operations partner who puts AI into business workflows.'],
  '#about .about-intro p:nth-child(2)': ['我在电商、互联网和金融团队里做过招聘、培训、绩效、员工关系和组织管理。现在更关注业务现场：哪里重复、哪里容易错、哪里需要更快得到可靠结果，就从哪里开始改造。', 'I have worked across e-commerce, technology and finance on hiring, learning, performance, employee relations and organization management. I start with the work that is repetitive, error-prone or too slow.'],
  '#about .about-intro p:nth-child(3)': ['我不把 AI 当成独立工具，而是把它嵌入流程：定义问题、取数、设计步骤、调用模型或脚本、核验结果，再沉淀成团队可以继续使用的模板、SOP 或系统。', 'I do not treat AI as a separate tool. I embed it in the workflow: define the problem, collect data, design the steps, run models or scripts, verify the result, and leave a reusable template, SOP or system.'],
  '.strength:nth-child(1) h3': ['AI 业务流程改造', 'AI workflow redesign'],
  '.strength:nth-child(1) p': ['从问题定义到工具落地，建立可复用自动化闭环，减少重复人工。', 'Build reusable automation loops from problem definition to tool delivery.'],
  '.strength:nth-child(2) h3': ['HR 体系建设', 'HR systems'],
  '.strength:nth-child(2) p': ['串联招聘、培训、绩效、员工关系与离职，打通人才管理流程。', 'Connect hiring, learning, performance, employee relations and offboarding.'],
  '.strength:nth-child(3) h3': ['数据与绩效运营', 'People data and performance'],
  '.strength:nth-child(3) p': ['用数据校验、分析报表和指标设计，把业务现象变成管理判断。', 'Turn business signals into management decisions with validated data and clear metrics.'],
  '.strength:nth-child(4) h3': ['知识沉淀与团队赋能', 'Knowledge and enablement'],
  '.strength:nth-child(4) p': ['把经验写成平台、模板和标准，让团队可以复用和交接。', 'Turn experience into platforms, templates and standards the team can reuse and hand over.'],
  '.work-style-heading h3': ['和我合作，通常会得到一套能继续运行的解决方案。', 'Working with me usually leaves a solution the team can keep running.'],
  '.work-style-item:nth-child(1) h4': ['先厘清再行动', 'Clarify before acting'],
  '.work-style-item:nth-child(1) p': ['面对模糊需求，先拆问题、口径和责任边界。', 'Break down the problem, definitions and ownership before acting.'],
  '.work-style-item:nth-child(2) h4': ['重视结果闭环', 'Close the loop'],
  '.work-style-item:nth-child(2) p': ['从取数、执行到校验和交付，确保结果能被复核。', 'Make the result reviewable from data collection through delivery.'],
  '.work-style-item:nth-child(3) h4': ['把复杂事讲清楚', 'Make complexity clear'],
  '.work-style-item:nth-child(3) p': ['在管理层、一线员工和工具之间翻译需求。', 'Translate needs between leaders, frontline teams and tools.'],
  '.work-style-item:nth-child(4) h4': ['让经验可以复用', 'Make experience reusable'],
  '.work-style-item:nth-child(4) p': ['沉淀成 SOP、模板、看板或培训材料。', 'Leave an SOP, template, dashboard or training asset.'],
  '.work-map-item:nth-child(1) h3': ['理解现场', 'Understand context'],
  '.work-map-item:nth-child(1) p': ['从业务问题、数据来源和协作关系开始。', 'Start with the business problem, data sources and working relationships.'],
  '.work-map-item:nth-child(2) h3': ['构建工具', 'Build the tool'],
  '.work-map-item:nth-child(2) p': ['用模型、脚本、接口和机器人把流程跑起来。', 'Use models, scripts, APIs and bots to run the workflow.'],
  '.work-map-item:nth-child(3) h3': ['让团队复用', 'Enable the team'],
  '.work-map-item:nth-child(3) p': ['用校验、SOP、培训和知识平台留下交付物。', 'Leave a handover package with checks, SOPs, training and knowledge.'],
  '.method-step:nth-child(1) h3': ['定义问题', 'Define the problem'],
  '.method-step:nth-child(1) p': ['先确认真正要解决的业务结果，避免为了使用工具而使用工具。', 'Confirm the business outcome before choosing a tool.'],
  '.method-step:nth-child(2) h3': ['拆解流程', 'Map the process'],
  '.method-step:nth-child(2) p': ['把输入、判断、动作、异常和责任人写清楚，让流程可以被检查。', 'Make inputs, decisions, actions, exceptions and owners explicit.'],
  '.method-step:nth-child(3) h3': ['AI 与自动化', 'AI and automation'],
  '.method-step:nth-child(3) p': ['选择大模型、脚本、接口或机器人，把重复工作交给系统处理。', 'Choose the right model, script, API or bot for repetitive work.'],
  '.method-step:nth-child(4) h3': ['验证沉淀', 'Validate and hand over'],
  '.method-step:nth-child(4) p': ['核对数据和结果，留下模板、SOP、知识库和下一次可以复用的资产。', 'Check the data and leave templates, SOPs, knowledge and reusable assets.']
});

Object.assign(languageMap, {
  '.timeline-item:nth-child(1) .timeline-date': ['2025.09 — 至今', '2025.09 — Present'],
  '.timeline-item:nth-child(2) .timeline-date': ['2023.11 — 2025.08', '2023.11 — 2025.08'],
  '.timeline-item:nth-child(3) .timeline-date': ['2022.01 — 2023.11', '2022.01 — 2023.11']
});

const cardEnglish = [
  ['企业微信 AI 采购助手', 'WeCom AI procurement assistant'],
  ['采购与供应商数据自动化', 'Procurement and supplier data automation'],
  ['AI 应用盘点与绩效机制', 'AI adoption review and performance'],
  ['HR 数据运营自动化', 'HR data operations automation'],
  ['入职培训网站与知识平台', 'Onboarding site and knowledge platform'],
  ['AI 任务评测工具链', 'AI task evaluation toolchain'],
  ['自动化播报体系', 'Automated reporting system'],
  ['AI 推进与团队带教', 'AI enablement and team coaching'],
  ['会议室预约自动通报系统', 'Meeting room booking notifications'],
  ['入离职自动播报', 'Onboarding and offboarding broadcasts']
];
cardEnglish.forEach(([zh, en], i) => { languageMap[`.ai-work .work-grid .work-card:nth-child(${i + 1}) h3`] = [zh, en]; });
languageMap['.ai-work .work-grid .work-card:nth-child(9) p'] = ['用 AI 和自动化读取会议室预约信息，按预约时间、会议室和使用人生成通报，自动提醒相关人员，减少冲突和人工逐条通知。', 'Use AI and automation to read room bookings, generate notices by time, room and host, and reduce conflicts and manual messages.'];
languageMap['.ai-work .work-grid .work-card:nth-child(10) p'] = ['把入职、离职和异动信息接入自动播报流程，按部门和责任人推送关键节点，让档案、权限、设备和交接动作及时触发。', 'Connect onboarding, offboarding and transfer data to automated broadcasts, so records, access, equipment and handover actions are triggered on time.'];

const timelineEnglish = [
  ['促佳集团', 'Cuijia Group'],
  ['人事行政负责人 · 电商行业', 'Head of HR and administration · E-commerce'],
  ['上海寻梦信息技术有限公司（拼多多）', 'Shanghai Xunmeng Information Technology (Pinduoduo)'],
  ['HRBP · 互联网行业', 'HRBP · Internet'],
  ['信德源金融有限公司', 'Xindeyuan Finance'],
  ['培训与发展专员 · 金融行业', 'Learning and development specialist · Finance']
];
timelineEnglish.forEach(([zh, en]) => { languageMap[`[data-zh="${zh}"]`] = [zh, en]; });

// Translate remaining standalone labels by exact text, so the page never mixes languages.
const textTranslations = {
  '代表性成果': 'Selected results', '工具箱': 'Toolkit', '项目与成果': 'Projects', '经历': 'Experience',
  '采购—销售对接流程优化': 'Procurement–sales handover redesign', '绩效、人才盘点与继任梯队': 'Performance, talent review and succession',
  '《采购新人第一课》': 'Procurement onboarding course', '人效、考勤与成本分析': 'People efficiency, attendance and cost analysis',
  'AI 工作流与招聘初筛原型': 'AI workflow and recruiting prototype', '一键入职与入职登记 OCR': 'One-click onboarding and OCR registration',
  '拼图式填表指南与问题提报规范': 'Visual form guide and issue intake standard'
};
const textOriginals = new Map();
function translateUnmapped(lang) {
  document.querySelectorAll('h1,h2,h3,h4,p,a,li,span,small').forEach(el => {
    if (el.children.length) return;
    if (Object.keys(languageMap).some(selector => { try { return el.matches(selector); } catch (_) { return false; } })) return;
    const current = textOriginals.get(el) || el.textContent.trim();
    if (!textOriginals.has(el)) textOriginals.set(el, current);
    if (lang === 'en' && textTranslations[current]) el.textContent = textTranslations[current];
    else if (lang === 'en' && /[\u4e00-\u9fff]/.test(current)) el.textContent = 'Details available in the Chinese version.';
    if (lang !== 'en') el.textContent = current;
  });
}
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
  translateUnmapped(lang);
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
