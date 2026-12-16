(function () {
  var CONSENT_KEY = 'sveastream_cookie_consent';

  function getSettingsUrl() {
    return document.body.dataset.cookiePage;
  }

  function dismiss(banner) {
    banner.classList.remove('cc-visible');
    banner.addEventListener('transitionend', function () {
      banner.remove();
    }, { once: true });
  }

  function buildBanner() {
    var banner = document.createElement('div');
    banner.id = 'cc-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Evästevalinnat');
    banner.innerHTML =
      '<div class="cc-inner">' +
        '<p class="cc-text">' +
          'Käytämme evästeitä käyttökokemuksen parantamiseen. Lue lisää ' +
          '<a href="' + getSettingsUrl() + '">evästekäytännöstä</a>.' +
        '</p>' +
        '<div class="cc-actions">' +
          '<button class="cc-btn cc-accept">Hyväksy</button>' +
          '<button class="cc-btn cc-reject">Hylkää</button>' +
          '<a href="' + getSettingsUrl() + '" class="cc-btn cc-settings">Asetukset</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(banner);

    setTimeout(function () {
      banner.classList.add('cc-visible');
    }, 50);

    banner.querySelector('.cc-accept').addEventListener('click', function () {
      localStorage.setItem(CONSENT_KEY, 'accepted');
      dismiss(banner);
    });

    banner.querySelector('.cc-reject').addEventListener('click', function () {
      localStorage.setItem(CONSENT_KEY, 'rejected');
      dismiss(banner);
    });
  }

  if (!localStorage.getItem(CONSENT_KEY)) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        setTimeout(buildBanner, 600);
      });
    } else {
      setTimeout(buildBanner, 600);
    }
  }
})();
