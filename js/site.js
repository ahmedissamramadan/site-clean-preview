/* Clean build: mobile menu, theme toggle, contact form links.
   No storage, no network calls, no third-party scripts. */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initTheme();
  initContactForm();
});

function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuToggle || !mobileMenu) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.classList.toggle('open', !isOpen);
  });
}

function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  apply(stored === 'light' ? 'light' : 'dark');

  if (!toggle) return;
  toggle.addEventListener('click', () => {
    apply(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
  });

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      /* storage can be blocked; the page still works */
    }
    if (!toggle) return;
    const darkIcon = toggle.querySelector('.theme-icon-dark');
    const lightIcon = toggle.querySelector('.theme-icon-light');
    if (darkIcon && lightIcon) {
      darkIcon.style.display = theme === 'dark' ? 'none' : 'block';
      lightIcon.style.display = theme === 'dark' ? 'block' : 'none';
    }
  }
}

/* The form builds a WhatsApp or email message on the visitor's own device.
   Nothing is sent to a server and nothing is stored. */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const wa = document.getElementById('send-wa');
  const mail = document.getElementById('send-mail');
  const phone = '201008547934';
  const email = 'ahmedissam.work@gmail.com';
  const isArabic = document.documentElement.lang === 'ar';

  function values() {
    const get = (name) => (form.elements[name] ? form.elements[name].value.trim() : '');
    return {
      name: get('name'),
      business: get('business'),
      problem: get('problem'),
    };
  }

  function text() {
    const v = values();
    if (isArabic) {
      return [
        'أهلاً أحمد،',
        v.name ? 'أنا ' + v.name + '.' : '',
        v.business ? 'الشغل: ' + v.business + '.' : '',
        v.problem ? 'أكتر حاجة بتاخد وقتنا: ' + v.problem : '',
        'عايز أعرف نظام الرد والمتابعة على واتساب.',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      'Hi Ahmed,',
      v.name ? "I'm " + v.name + '.' : '',
      v.business ? 'The business: ' + v.business + '.' : '',
      v.problem ? 'Our biggest time sink: ' + v.problem : '',
      "I'd like to know more about the WhatsApp reply and follow-up system.",
    ]
      .filter(Boolean)
      .join('\n');
  }

  if (wa) {
    wa.addEventListener('click', () => {
      window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text()), '_blank', 'noopener');
    });
  }

  if (mail) {
    mail.addEventListener('click', () => {
      const subject = isArabic ? 'استفسار عن نظام الرد والمتابعة' : 'Question about the WhatsApp system';
      window.location.href =
        'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text());
    });
  }

  form.addEventListener('submit', (e) => e.preventDefault());
}
