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
  '.site-nav a:nth-child(1)': ['����˭', 'About me'],
  '.site-nav a:nth-child(2)': ['AI �����ֳ�', 'AI in practice'],
  '.site-nav a:nth-child(3)': ['��Ŀ��ɹ�', 'Projects'],
  '.site-nav a:nth-child(4)': ['����', 'Experience'],
  '.site-nav a:nth-child(5)': ['���ؼ���', 'Download CV'],
  '.site-nav a:nth-child(6)': ['��ϵ', 'Contact'],
  '.hero .kicker': ['������Դ���� �� AIϵͳ �� ҵ����Ӫ', 'HR management �� AI systems �� business operations'],
  '.hero h1': ['�Ѹ��ӹ�����\n����Ŷ��ܼ���ʹ�õ�ϵͳ��', 'I turn complex work\ninto systems teams can keep using.'],
  '.hero-lede': ['���Ǹ���骡��Ҵ��˺�ҵ���ֳ����������ظ������ҡ����׳����Ĺ����������ɿ��ö����ܵ�ͨ�����ó�ȥ��ϵͳ��', 'I am Gao Xiangnan. I turn repetitive, messy and error-prone work into systems that people can understand, run and hand over.'],
  '.hero-proof span:last-child': ['�����⽲������ѽ����������', 'Make the problem clear. Leave a result behind.'],
  '.button-primary': ['���ҵ� AI �����ֳ�', 'See my AI work'],
  '.button-quiet': ['��ϵ�� �J', 'Get in touch �J'],
  '.note-top span:first-child': ['�ҵĹ�����ʽ', 'MY APPROACH'],
  '.note-chip': ['һ���� + AI = �ɸ��õ�ϵͳ', 'ONE PERSON + AI = A REUSABLE SYSTEM'],
  '.hero-note p': ['���������⣬�������ݡ����̺͹��ߣ������Ŷӿ��Լ���ʹ�õı�׼��', 'Clarify the problem, connect people, process and tools, then leave a standard the team can reuse.'],
  '.metric-strip div:nth-child(1) span': ['����̬���Զ�������', 'ongoing automations'],
  '.metric-strip div:nth-child(2) span': ['�ݱ�׼�������ձ�����', 'standard work reports'],
  '.metric-strip div:nth-child(3) span': ['���ݱ����Զ�����', 'time to produce a report'],
  '.metric-strip div:nth-child(4) span': ['�׼�Ч���ƶ����̽����ɹ�', 'performance and process deliverables'],
  '#about .section-heading h2': ['����˭', 'About me'],
  '#ai-work .section-heading h2': ['AI �����ֳ�', 'AI in practice'],
  '#ai-work .section-heading p': ['�ӷ������⣬���������ߣ������ŶӼ���ʹ�á�', 'From finding the problem to building a tool the team can keep using.'],
  '.method .section-heading h2': ['�ҵĹ�������', 'How I work'],
  '.method .section-heading p': ['�������ֳ����ٹ������ߣ���������ܽ��ӵĳɹ���', 'Understand the context, build the tool, leave a handover-ready result.'],
  '#experience .section-heading h2': ['����', 'Experience'],
  '#experience .section-heading p': ['���˲ŷ�չ������֯��ҵ��ϵͳ��', 'From talent development to people and business systems.'],
  '#delivery .section-heading h2': ['��Ŀ��ɹ�', 'Projects'],
  '#delivery .section-heading p': ['����ʵ�������ɿ��Խ��ӡ����Լ���ʹ�õĳɹ���', 'Turning real problems into results people can hand over and keep using.'],
  '#delivery .section-link': ['������������', 'Download full CV'],
  '#contact .kicker': ['��������', 'LET\'S TALK'],
  '#contact h2': ['���������Ѱ��һ��\n�ܰ������䵽ϵͳ�����', 'If you need someone\nwho can turn problems into systems'],
  '.contact-info p': ['������Դ���� �� AI ���̸��� �� ҵ��������Ӫ', 'HR management �� AI workflow design �� business data operations']
};
Object.assign(languageMap, {
  '#results-title': ['�����Գɹ�', 'Selected results'],
  '.selected-results .section-heading p': ['������˵������ΰѹ������ɿ����е�ϵͳ��', 'A few numbers that show how I turn work into systems people can run.'],
  '.results-grid article:nth-child(1) h3': ['���ĸ�λ��Ƹ', 'Core roles filled'],
  '.results-grid article:nth-child(1) p': ['������ȷ�ϡ�ɸѡ����ְ���γɿɸ��õ���Ƹ�ջ���', 'A repeatable hiring loop from intake and screening to onboarding.'],
  '.results-grid article:nth-child(2) h3': ['�������е��Զ�������', 'Automations still running'],
  '.results-grid article:nth-child(2) p': ['�����ձ������ѡ����ݷַ��������ȶ��Լ�顣', 'Daily reports, reminders, data delivery and workflow checks.'],
  '.results-grid article:nth-child(3) h3': ['���ݱ����Զ�����', 'Report production time'],
  '.results-grid article:nth-child(3) p': ['ͨ��ȡ������ϴ��У���ģ�廯�������ظ�������', 'Data extraction, cleaning, validation and templates reduce repetitive work.'],
  '.toolkit .section-heading p': ['�Ұѹ��߷Ž�ҵ���ﾳ������ǳ�Ϊ������һ���֡�', 'I place tools inside the business context so they become part of the work.'],
  '.toolkit-grid article:nth-child(1) h3': ['������Դ����', 'People operations'],
  '.toolkit-grid article:nth-child(1) p': ['��Ƹ����Ч����ѵ��Ա����ϵ����֯�̵㡣', 'Hiring, performance, learning, employee relations and organization reviews.'],
  '.toolkit-grid article:nth-child(2) h3': ['����������', 'Data and process'],
  '.toolkit-grid article:nth-child(2) p': ['Python��Excel���ӿ�ȡ������ϴ��������У�顣', 'Python, Excel, API data, cleaning, analysis and validation.'],
  '.toolkit-grid article:nth-child(3) h3': ['AI ���Զ���', 'AI and automation'],
  '.toolkit-grid article:nth-child(3) p': ['��ҵ΢�Ż����ˡ��Զ�������֪ʶ����ģ�͵��á�', 'WeCom bots, scheduled automation, knowledge bases and model workflows.'],
  '.method-flow': ['�����ֳ� �� ������� �� �������� �� У���� �� ���¿ɸ����ʲ�', 'Understand context �� map the process �� build the tool �� validate the result �� leave a reusable asset']
});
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
    languageButton.textContent = lang === 'en' ? '��' : 'EN';
    languageButton.setAttribute('aria-pressed', String(lang === 'en'));
    languageButton.setAttribute('aria-label', lang === 'en' ? '�л�������' : 'Switch to English');
  }
  try { localStorage.setItem('portfolio-language', lang); } catch (_) {}
}
if (languageButton) {
  languageButton.addEventListener('click', () => setLanguage(document.body.classList.contains('lang-en') ? 'zh' : 'en'));
  let saved = 'zh';
  try { saved = localStorage.getItem('portfolio-language') || 'zh'; } catch (_) {}
  setLanguage(saved);
}

