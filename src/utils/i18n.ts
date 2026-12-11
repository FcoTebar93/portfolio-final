import en from '../i18n/en.json';
import es from '../i18n/es.json';

type Language = 'en' | 'es';
type Translations = typeof en;

const translations: Record<Language, Translations> = {
  en,
  es,
};

let currentLang: Language = 'en';

/** Keys like projects.items.agentic-code-reviewer.name must not use naive split('.') */
function translateForLang(lang: Language, key: string): string {
  const root = translations[lang] as Record<string, unknown>;
  const projectField = /^projects\.items\.(.+)\.(name|role|short|long)$/.exec(key);
  if (projectField) {
    const [, id, field] = projectField;
    const projects = root.projects as Record<string, unknown> | undefined;
    const items = projects?.items as Record<string, Record<string, string>> | undefined;
    const str = items?.[id]?.[field];
    return typeof str === 'string' ? str : key;
  }
  const keys = key.split('.');
  let value: unknown = root;
  for (const k of keys) {
    value = (value as Record<string, unknown>)?.[k];
    if (value === undefined) return key;
  }
  return typeof value === 'string' ? value : key;
}

function refreshProjectModalIfOpen(lang: Language) {
  const modal = document.getElementById('project-modal');
  const projectId = modal?.getAttribute('data-active-project-id');
  if (!modal || !projectId || modal.classList.contains('hidden')) return;

  const tr = (k: string) => translateForLang(lang, k);
  const titleEl = document.getElementById('project-modal-title');
  const roleEl = document.getElementById('project-modal-role');
  const shortEl = document.getElementById('project-modal-short');
  const longEl = document.getElementById('project-modal-long');
  const base = `projects.items.${projectId}.`;
  if (titleEl) titleEl.textContent = tr(`${base}name`);
  if (roleEl) roleEl.textContent = tr(`${base}role`);
  if (shortEl) shortEl.textContent = tr(`${base}short`);
  if (longEl) longEl.textContent = tr(`${base}long`);
}

export function setLanguage(lang: Language) {
  currentLang = lang;
  if (typeof window !== 'undefined') {
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    updatePageContent();
  }
}

export function getLanguage(): Language {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('language') as Language;
    if (saved && (saved === 'en' || saved === 'es')) {
      currentLang = saved;
      return saved;
    }
    const browserLang = navigator.language.split('-')[0];
    if (browserLang === 'es') {
      currentLang = 'es';
      return 'es';
    }
  }
  return currentLang;
}

export function t(key: string): string {
  return translateForLang(currentLang, key);
}

if (typeof window !== 'undefined') {
  (window as any).t = t;
  (window as any).setLanguage = setLanguage;
  (window as any).getLanguage = getLanguage;
}

function updatePageContent() {
  if (typeof window === 'undefined') return;
  
  const lang = getLanguage();
  const t = (key: string) => translateForLang(lang, key);

  const translationsMap: Record<string, string> = {
    'hero.portfolio': t('hero.portfolio'),
    'hero.subtitle': t('hero.subtitle'),
    'hero.description': t('hero.description'),
    'hero.viewWork': t('hero.viewWork'),
    'hero.contact': t('hero.contact'),
    'hero.cv.openButton': t('hero.cv.openButton'),
    'hero.cv.modalTitle': t('hero.cv.modalTitle'),
    'hero.cv.modalDescription': t('hero.cv.modalDescription'),
    'hero.cv.spanish': t('hero.cv.spanish'),
    'hero.cv.english': t('hero.cv.english'),
    'hero.cv.cancel': t('hero.cv.cancel'),
    'about.title': t('about.title'),
    'about.heading': t('about.heading'),
    'about.paragraph1': t('about.paragraph1'),
    'about.paragraph2': t('about.paragraph2'),
    'experience.title': t('experience.title'),
    'experience.roles.freelance': t('experience.roles.freelance'),
    'experience.roles.softwareDeveloper': t('experience.roles.softwareDeveloper'),
    'experience.roles.chatbotDeveloper': t('experience.roles.chatbotDeveloper'),
    'experience.roles.backendDeveloper': t('experience.roles.backendDeveloper'),
    'experience.locations.freelance': t('experience.locations.freelance'),
    'experience.locations.aunoa': t('experience.locations.aunoa'),
    'experience.locations.mimacom': t('experience.locations.mimacom'),
    'experience.descriptions.freelance': t('experience.descriptions.freelance'),
    'experience.descriptions.softwareDev1': t('experience.descriptions.softwareDev1'),
    'experience.descriptions.softwareDev2': t('experience.descriptions.softwareDev2'),
    'experience.descriptions.softwareDev3': t('experience.descriptions.softwareDev3'),
    'experience.descriptions.chatbotDev1': t('experience.descriptions.chatbotDev1'),
    'experience.descriptions.chatbotDev2': t('experience.descriptions.chatbotDev2'),
    'experience.descriptions.backendDev1': t('experience.descriptions.backendDev1'),
    'experience.descriptions.backendDev2': t('experience.descriptions.backendDev2'),
    'experience.achievements.freelance1': t('experience.achievements.freelance1'),
    // 'experience.achievements.freelance2': t('experience.achievements.freelance2'),
    'experience.achievements.freelance3': t('experience.achievements.freelance3'),
    'experience.achievements.softwareDev1': t('experience.achievements.softwareDev1'),
    'experience.achievements.softwareDev2': t('experience.achievements.softwareDev2'),
    'experience.achievements.softwareDev3': t('experience.achievements.softwareDev3'),
    'experience.achievements.chatbotDev1': t('experience.achievements.chatbotDev1'),
    'experience.achievements.chatbotDev2': t('experience.achievements.chatbotDev2'),
    'experience.achievements.backendDev1': t('experience.achievements.backendDev1'),
    'experience.achievements.backendDev2': t('experience.achievements.backendDev2'),
    'skills.title': t('skills.title'),
    'skills.filters.all': t('skills.filters.all'),
    'skills.filters.frontend': t('skills.filters.frontend'),
    'skills.filters.backend': t('skills.filters.backend'),
    'skills.filters.devops': t('skills.filters.devops'),
    'skills.filters.ai': t('skills.filters.ai'),
    'skills.levels.advanced': t('skills.levels.advanced'),
    'skills.levels.intermediate': t('skills.levels.intermediate'),
    'skills.levels.familiar': t('skills.levels.familiar'),
    'contact.title': t('contact.title'),
    'contact.heading': t('contact.heading'),
    'contact.email': t('contact.email'),
    'contact.social': t('contact.social'),
    'contact.form.name': t('contact.form.name'),
    'contact.form.email': t('contact.form.email'),
    'contact.form.subject': t('contact.form.subject'),
    'contact.form.message': t('contact.form.message'),
    'contact.form.send': t('contact.form.send'),
    'contact.form.namePlaceholder': t('contact.form.namePlaceholder'),
    'contact.form.emailPlaceholder': t('contact.form.emailPlaceholder'),
    'contact.form.subjectPlaceholder': t('contact.form.subjectPlaceholder'),
    'contact.form.messagePlaceholder': t('contact.form.messagePlaceholder'),
    'footer.copyright': t('footer.copyright'),
    'freelance.title': t('freelance.title'),
    'freelance.subtitle': t('freelance.subtitle'),
    'freelance.disclaimer': t('freelance.disclaimer'),
    'freelance.items.terranima.name': t('freelance.items.terranima.name'),
    'freelance.items.terranima.role': t('freelance.items.terranima.role'),
    'freelance.items.terranima.description': t('freelance.items.terranima.description'),
    'freelance.items.terranima.overview': t('freelance.items.terranima.overview'),
    'freelance.items.terranima.familyTitle': t('freelance.items.terranima.familyTitle'),
    'freelance.items.terranima.proTitle': t('freelance.items.terranima.proTitle'),
    'freelance.items.terranima.family.home': t('freelance.items.terranima.family.home'),
    'freelance.items.terranima.family.animals': t('freelance.items.terranima.family.animals'),
    'freelance.items.terranima.family.appointments': t('freelance.items.terranima.family.appointments'),
    'freelance.items.terranima.family.docs': t('freelance.items.terranima.family.docs'),
    'freelance.items.terranima.family.chats': t('freelance.items.terranima.family.chats'),
    'freelance.items.terranima.pro.cases': t('freelance.items.terranima.pro.cases'),
    'freelance.items.terranima.pro.appointments': t('freelance.items.terranima.pro.appointments'),
    'freelance.items.terranima.pro.docs': t('freelance.items.terranima.pro.docs'),
    'freelance.items.terranima.pro.chats': t('freelance.items.terranima.pro.chats'),
    'freelance.items.terranima.features.roles': t('freelance.items.terranima.features.roles'),
    'freelance.items.terranima.features.assignment': t('freelance.items.terranima.features.assignment'),
    'freelance.items.terranima.features.animals': t('freelance.items.terranima.features.animals'),
    'freelance.items.terranima.features.agenda': t('freelance.items.terranima.features.agenda'),
    'freelance.items.terranima.features.plan': t('freelance.items.terranima.features.plan'),
    'freelance.items.terranima.features.credits': t('freelance.items.terranima.features.credits'),
    'freelance.items.terranima.features.dogCafe': t('freelance.items.terranima.features.dogCafe'),
    'freelance.items.terranima.features.developmentGroups': t('freelance.items.terranima.features.developmentGroups'),
    'freelance.items.terranima.features.docs': t('freelance.items.terranima.features.docs'),
    'freelance.items.terranima.features.chats': t('freelance.items.terranima.features.chats'),
    'freelance.items.terranima.features.emergencies': t('freelance.items.terranima.features.emergencies'),
    'freelance.items.terranima.media.desktop': t('freelance.items.terranima.media.desktop'),
    'freelance.items.terranima.media.mobile': t('freelance.items.terranima.media.mobile'),
    'freelance.ui.cardModalLabel': t('freelance.ui.cardModalLabel'),
    'freelance.ui.modalOverview': t('freelance.ui.modalOverview'),
    'freelance.ui.modalSections': t('freelance.ui.modalSections'),
    'freelance.ui.modalFeatures': t('freelance.ui.modalFeatures'),
    'freelance.ui.modalTechnologies': t('freelance.ui.modalTechnologies'),
    'freelance.ui.modalOpen': t('freelance.ui.modalOpen'),
    'freelance.ui.visitSite': t('freelance.ui.visitSite'),
    'freelance.ui.visitPortal': t('freelance.ui.visitPortal'),
    'freelance.ui.modalBack': t('freelance.ui.modalBack'),
    'freelance.ui.viewDesktop': t('freelance.ui.viewDesktop'),
    'freelance.ui.viewMobile': t('freelance.ui.viewMobile'),
    'freelance.ui.gallery': t('freelance.ui.gallery'),
    'projects.title': t('projects.title'),
    'projects.subtitle': t('projects.subtitle'),
    'projects.items.mentorix.name': t('projects.items.mentorix.name'),
    'projects.items.mentorix.role': t('projects.items.mentorix.role'),
    'projects.items.mentorix.short': t('projects.items.mentorix.short'),
    'projects.items.mentorix.long': t('projects.items.mentorix.long'),
    'projects.items.agentic-code-reviewer.name': t('projects.items.agentic-code-reviewer.name'),
    'projects.items.agentic-code-reviewer.role': t('projects.items.agentic-code-reviewer.role'),
    'projects.items.agentic-code-reviewer.short': t('projects.items.agentic-code-reviewer.short'),
    'projects.items.agentic-code-reviewer.long': t('projects.items.agentic-code-reviewer.long'),
    'projects.items.ftn.name': t('projects.items.ftn.name'),
    'projects.items.ftn.role': t('projects.items.ftn.role'),
    'projects.items.ftn.short': t('projects.items.ftn.short'),
    'projects.items.ftn.long': t('projects.items.ftn.long'),
    'projects.ui.modalDetails': t('projects.ui.modalDetails'),
    'projects.ui.modalTechnologies': t('projects.ui.modalTechnologies'),
    'projects.ui.modalGithub': t('projects.ui.modalGithub'),
    'projects.ui.modalLive': t('projects.ui.modalLive'),
    'projects.ui.modalBack': t('projects.ui.modalBack'),
  };

  const projectModal = document.getElementById('project-modal');
  if (projectModal) {
    projectModal.setAttribute('aria-label', t('projects.ui.cardModalLabel'));
  }

  const freelanceModal = document.getElementById('freelance-modal');
  if (freelanceModal) {
    freelanceModal.setAttribute('aria-label', t('freelance.ui.cardModalLabel'));
  }

  Object.entries(translationsMap).forEach(([key, value]) => {
    const elements = document.querySelectorAll(`[data-i18n="${key}"]`);
    elements.forEach((el) => {
      el.textContent = value;
    });
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) {
      el.placeholder = t(key);
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) el.setAttribute('aria-label', t(key));
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (key && el instanceof HTMLImageElement) el.alt = t(key);
  });

  const typewriter = document.getElementById('typewriter');
  if (typewriter) {
    const roles = translations[lang].typewriter.roles;
    typewriter.setAttribute('data-roles', JSON.stringify(roles));
    if (!typewriter.textContent || typewriter.textContent.length < 5) {
      typewriter.textContent = roles[0];
    }
  }

  const projectCards = document.querySelectorAll<HTMLElement>('[data-project-id]');
  projectCards.forEach((card) => {
    const id = card.getAttribute('data-project-id');
    if (!id) return;

    card.setAttribute('data-name', t(`projects.items.${id}.name`));
    card.setAttribute('data-role', t(`projects.items.${id}.role`));
    card.setAttribute('data-short', t(`projects.items.${id}.short`));
    card.setAttribute('data-long', t(`projects.items.${id}.long`));
  });

  const enWrap = document.getElementById('lang-flag-en');
  const esWrap = document.getElementById('lang-flag-es');
  const langBtn = document.getElementById('language-toggle');
  if (enWrap && esWrap) {
    enWrap.classList.toggle('is-current', lang === 'en');
    esWrap.classList.toggle('is-current', lang === 'es');
  }
  if (langBtn) {
    langBtn.setAttribute(
      'aria-label',
      lang === 'es' ? t('language.toggleAriaToEnglish') : t('language.toggleAriaToSpanish')
    );
  }

  refreshProjectModalIfOpen(lang);

  const mailtoSubject = encodeURIComponent(t('contact.form.mailtoSubject'));
  document.querySelectorAll<HTMLAnchorElement>('[data-portfolio-mailto]').forEach((el) => {
    el.href = `mailto:fcotebar93@gmail.com?subject=${mailtoSubject}`;
  });

  const cvModal = document.getElementById('cv-modal');
  if (cvModal) {
    cvModal.setAttribute('data-missing-message', t('hero.cv.missingFile'));
  }
}

function initPortfolioForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const submitBtn = form?.querySelector('button[type="submit"]') as HTMLButtonElement | null;
  const subjectInput = document.getElementById('subject');
  const formSubject = document.getElementById('form-subject') as HTMLInputElement | null;
  const formFromName = document.getElementById('form-from-name') as HTMLInputElement | null;
  const formSource = document.getElementById('form-source') as HTMLInputElement | null;

  if (!form || !status || !submitBtn || !subjectInput || !formSubject || !formFromName || !formSource) {
    return;
  }

  const showStatus = (text: string, type: 'success' | 'error' | 'info') => {
    status.textContent = text;
    status.classList.remove('hidden');
    if (type === 'success') {
      status.className = 'text-sm text-center text-accent';
    } else if (type === 'error') {
      status.className = 'text-sm text-center text-red-400';
    } else {
      status.className = 'text-sm text-center text-muted';
    }
    if (type === 'success') {
      setTimeout(() => status.classList.add('hidden'), 5000);
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = (document.getElementById('name') as HTMLInputElement).value.trim();
    const email = (document.getElementById('email') as HTMLInputElement).value.trim();
    const subject = (subjectInput as HTMLInputElement).value.trim();
    const message = (document.getElementById('message') as HTMLTextAreaElement).value.trim();

    if (!name || !email || !subject || !message) {
      showStatus(t('contact.form.fillAll'), 'error');
      return;
    }

    formSubject.value = `${t('contact.form.emailSubjectPrefix')} ${subject}`;
    formFromName.value = name;
    formSource.value = t('contact.form.source');

    submitBtn.disabled = true;
    submitBtn.textContent = t('contact.form.sending');
    showStatus(t('contact.form.sending'), 'info');

    try {
      const formData = new FormData(form);
      formData.set('message', `${t('contact.form.source')}\n\n---\n\n${message}`);

      const endpoint = ['https://api.', 'web3forms.com/submit'].join('');
      const response = await fetch(endpoint, { method: 'POST', body: formData });
      const data = await response.json();

      if (data.success) {
        showStatus(t('contact.form.success'), 'success');
        form.reset();
      } else {
        throw new Error(data.message || 'Failed to send');
      }
    } catch (error) {
      console.error('Form error:', error);
      showStatus(t('contact.form.error'), 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t('contact.form.send');
    }
  });
}

if (typeof window !== 'undefined') {
  const lang = getLanguage();
  setLanguage(lang);
  (window as any).updatePageContent = updatePageContent;
  const boot = () => {
    updatePageContent();
    initPortfolioForm();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}