(() => {
  'use strict';

  const WHATSAPP_PHONE = '919150980544';
  const DEFAULT_MESSAGE = 'Hello! I visited your website and I would like to know more about your services.';
  const SERVICE_MESSAGES = {
    'Capital Markets': 'Hello! I would like to know more about your Capital Markets services.',
    'Banking Operations': 'Hello! I would like to know more about your Banking Operations services.',
    'Data & Reporting': 'Hello! I would like to know more about your Data & Reporting services.',
    'Certifications': 'Hello! I would like to know more about your Certifications and training.',
    'Leadership': 'Hello! I would like to know more about your Leadership experience.'
  };

  const whatsappUrl = (message = DEFAULT_MESSAGE) =>
    `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;

  const setWhatsAppLinks = (scope = document) => {
    scope.querySelectorAll('[data-whatsapp]').forEach(link => {
      const message = link.dataset.whatsappMessage || DEFAULT_MESSAGE;
      link.href = whatsappUrl(message);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  };

  const createFloatingButton = () => {
    if (document.querySelector('.wa-float')) return;
    const button = document.createElement('a');
    button.className = 'wa-float';
    button.href = whatsappUrl();
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
    button.setAttribute('aria-label', 'Chat with us on WhatsApp');
    button.innerHTML = `
      <svg class="wa-float__icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16.02 3.2c-7.07 0-12.8 5.72-12.8 12.78 0 2.25.59 4.44 1.71 6.37L3.1 28.8l6.62-1.74a12.8 12.8 0 0 0 6.3 1.65h.01c7.06 0 12.79-5.73 12.79-12.79S23.08 3.2 16.02 3.2Zm0 23.43h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.93 1.03 1.05-3.83-.25-.4a10.59 10.59 0 1 1 8.93 4.91Zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.04-.29-.11-.5-.16-.71.16-.21.32-.81 1.04-1 1.26-.18.21-.37.24-.69.08-.32-.16-1.32-.49-2.51-1.55-.93-.83-1.56-1.85-1.74-2.17-.18-.32-.02-.49.14-.65.14-.14.32-.37.47-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.25-.61-.51-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.38 4.76.75.32 1.34.51 1.8.65.76.24 1.46.2 2.01.12.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z"/>
      </svg>
      <span class="wa-status" aria-hidden="true"></span>
      <span class="wa-float__tooltip" role="tooltip">Chat with us on WhatsApp</span>`;
    document.body.appendChild(button);
  };

  const addProductButtons = () => {
    document.querySelectorAll('.product-card, [data-product]').forEach(card => {
      if (card.querySelector('[data-whatsapp-product]')) return;
      const product = card.dataset.product || card.querySelector('h2,h3,h4')?.textContent?.trim() || 'this product';
      const link = document.createElement('a');
      link.className = 'wa-service-btn';
      link.dataset.whatsapp = '';
      link.dataset.whatsappProduct = '';
      link.dataset.whatsappMessage = `Hello! I would like to know more about ${product}.`;
      link.textContent = 'Enquire on WhatsApp';
      card.appendChild(link);
    });
  };

  const bindServiceMessage = () => {
    const heading = document.querySelector('#dinfo .dinfo__h');
    const link = document.querySelector('[data-whatsapp-service]');
    if (!heading || !link) return;
    const update = () => {
      const service = heading.textContent.trim();
      if (service) {
        link.dataset.whatsappMessage = SERVICE_MESSAGES[service] || `Hello! I would like to know more about ${service}.`;
        link.href = whatsappUrl(link.dataset.whatsappMessage);
      }
    };
    new MutationObserver(update).observe(heading, { childList: true, characterData: true, subtree: true });
    update();
  };

  const init = () => {
    setWhatsAppLinks();
    createFloatingButton();
    addProductButtons();
    bindServiceMessage();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
