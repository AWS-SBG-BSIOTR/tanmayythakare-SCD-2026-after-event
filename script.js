(function () {
  var html = document.documentElement;
  var toggleBtn = document.getElementById('theme-toggle');
  var themeIcon = document.getElementById('theme-icon');
  var themeLabel = document.getElementById('theme-label');
  var metaTheme = document.getElementById('meta-theme-color');
  var emailBtn = document.getElementById('email-copy-btn');
  var emailStatus = document.getElementById('email-status');

  var moonPath = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';
  var sunPath =
    '<circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';

  function applyTheme(theme) {
    var isDark = theme === 'dark';
    html.classList.toggle('dark', isDark);
    html.classList.toggle('light', !isDark);
    if (themeIcon) themeIcon.innerHTML = isDark ? sunPath : moonPath;
    if (themeLabel) themeLabel.textContent = isDark ? 'Light' : 'Dark';
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(isDark));
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#09090b' : '#ffffff');
  }

  applyTheme(html.classList.contains('dark') ? 'dark' : 'light');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var next = html.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('scd26-theme', next);
      } catch (e) {}
    });
  }

  if (emailBtn && emailStatus) {
    var email = emailBtn.getAttribute('data-email') || 'awssbgbsiotr@gmail.com';
    var copyTimer = null;

    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {}
      document.body.removeChild(ta);
    }

    emailBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(function () {
          fallbackCopy(email);
        });
      } else {
        fallbackCopy(email);
      }

      emailStatus.innerHTML = '<span>Copied</span>';
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        emailStatus.innerHTML =
          '<span>' + email + '</span><span class="arrow-glide" aria-hidden="true">&#8599;</span>';
      }, 1600);
    });
  }
})();
