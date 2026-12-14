/**
 * ReWear Authentication Pages Controller (Login, Sign Up, Admin Entry)
 * Handles theme toggle, password visibility, strength indicator,
 * inline validation, smooth page transitions, and honest demo-only states.
 */
(function (global) {
  'use strict';

  function initThemeControl() {
    var btn = document.getElementById('rwAuthThemeToggle');
    var icon = document.getElementById('rwAuthThemeIcon');
    if (!btn) return;

    function syncIcon() {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (icon) icon.className = isDark ? 'bi bi-sun' : 'bi bi-moon-stars';
    }
    syncIcon();

    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('rewear-theme', next);
      } catch (e) {
        /* ignore */
      }
      syncIcon();
    });
  }

  function populateMediaAndSocials() {
    var data = global.ReWearAuthData;
    if (!data) return;

    var mode = document.body.getAttribute('data-auth-mode') || 'login';
    var m = data.media[mode];
    if (m) {
      var img = document.getElementById('rwAuthMediaImg');
      var tag = document.getElementById('rwAuthTag');
      var cap = document.getElementById('rwAuthCaption');
      if (img) { img.src = m.src; img.alt = m.alt; }
      if (tag) tag.textContent = m.tag;
      if (cap) cap.textContent = m.caption;
    }

    var socialMount = document.getElementById('rwAuthSocials');
    if (socialMount && Array.isArray(data.socialLinks)) {
      socialMount.innerHTML = data.socialLinks.map(function (s) {
        return (
          '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" class="rw-auth-social-icon" aria-label="' + s.name + '">' +
            '<i class="bi ' + s.icon + '" aria-hidden="true"></i>' +
          '</a>'
        );
      }).join('');
    }
  }

  function initPasswordToggles() {
    document.querySelectorAll('.rw-auth-pw-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-target');
        var input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;
        var isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
        var icon = btn.querySelector('i');
        if (icon) icon.className = isHidden ? 'bi bi-eye-slash' : 'bi bi-eye';
      });
    });
  }

  function initPasswordStrength() {
    var pw = document.getElementById('rwSignupPassword');
    var fill = document.getElementById('rwPwStrengthFill');
    var text = document.getElementById('rwPwStrengthText');
    if (!pw || !fill || !text) return;

    pw.addEventListener('input', function () {
      var val = pw.value;
      var score = 0;
      if (val.length >= 8) score++;
      if (/[A-Z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      var widths = ['0%', '28%', '55%', '80%', '100%'];
      var colors = ['transparent', '#b44b4b', '#c98e3b', '#71866A', '#3D4939'];
      var labels = ['Use at least 8 characters.', 'Weak password', 'Fair password', 'Good password', 'Strong password'];
      fill.style.width = widths[score];
      fill.style.backgroundColor = colors[score];
      text.textContent = labels[score];
    });
  }

  function setFieldError(input, errId, isValid) {
    if (input) input.classList.toggle('is-invalid', !isValid);
    var err = errId ? document.getElementById(errId) : null;
    if (err) err.classList.toggle('is-visible', !isValid);
    return isValid;
  }

  function initGoogleButton() {
    var btn = document.getElementById('rwGoogleAuthBtn');
    var status = document.getElementById('rwAuthStatus');
    if (!btn || !status) return;

    btn.addEventListener('click', function () {
      var configured = Boolean(global.ReWearAuthData && global.ReWearAuthData.googleAuthConfigured);
      status.classList.remove('d-none');
      if (!configured) {
        status.classList.add('rw-auth-status--warn');
        status.textContent = 'Google Sign-In is not configured in this frontend demonstration. Connect an OAuth provider to enable it.';
      }
    });
  }

  function initForgotLink() {
    var link = document.getElementById('rwForgotPasswordLink');
    var status = document.getElementById('rwAuthStatus');
    if (!link || !status) return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      status.classList.remove('d-none');
      status.classList.add('rw-auth-status--warn');
      status.textContent = 'Password reset is unavailable in this frontend demonstration without a connected authentication service.';
    });
  }

  function initPageTransitions() {
    var shell = document.getElementById('rwAuthShell');
    if (!shell) return;
    document.querySelectorAll('.rw-auth-switch-link').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (!href) return;
        e.preventDefault();
        shell.classList.add('is-leaving');
        setTimeout(function () {
          window.location.href = href;
        }, 240);
      });
    });
  }

  function initLoginForm() {
    var form = document.getElementById('rwLoginForm');
    if (!form) return;
    var email = document.getElementById('rwLoginEmail');
    var pw = document.getElementById('rwLoginPassword');
    var btn = document.getElementById('rwLoginSubmitBtn');
    var status = document.getElementById('rwAuthStatus');

    function validate() {
      var ok1 = setFieldError(email, 'errLoginEmail', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()));
      var ok2 = setFieldError(pw, 'errLoginPassword', pw.value.trim().length >= 6);
      return ok1 && ok2;
    }

    [email, pw].forEach(function (el) {
      el?.addEventListener('blur', validate);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      var originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.querySelector('span').textContent = 'Checking...';

      setTimeout(function () {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
        if (status) {
          status.classList.remove('d-none', 'rw-auth-status--warn');
          status.textContent =
            'Demonstration sign-in validated for ' + email.value.trim() +
            '. Connect a real authentication backend to sign in (no password was stored).';
        }
      }, 650);
    });
  }

  function initSignupForm() {
    var form = document.getElementById('rwSignupForm');
    if (!form) return;
    var fullName = document.getElementById('rwSignupName');
    var email = document.getElementById('rwSignupEmail');
    var phone = document.getElementById('rwSignupPhone');
    var pw = document.getElementById('rwSignupPassword');
    var confirmPw = document.getElementById('rwSignupConfirm');
    var terms = document.getElementById('rwSignupTerms');
    var btn = document.getElementById('rwSignupSubmitBtn');
    var status = document.getElementById('rwAuthStatus');

    function validate() {
      var v1 = setFieldError(fullName, 'errSignupName', fullName.value.trim().length >= 2);
      var v2 = setFieldError(email, 'errSignupEmail', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()));
      var digits = phone.value.replace(/\D/g, '');
      var v3 = setFieldError(phone, 'errSignupPhone', digits.length >= 10 && digits.length <= 15);
      var v4 = setFieldError(pw, 'errSignupPassword', pw.value.length >= 8);
      var v5 = setFieldError(confirmPw, 'errSignupConfirm', confirmPw.value.length > 0 && confirmPw.value === pw.value);
      var v6 = setFieldError(terms, 'errSignupTerms', terms.checked);
      return v1 && v2 && v3 && v4 && v5 && v6;
    }

    [fullName, email, phone, pw, confirmPw].forEach(function (el) {
      el?.addEventListener('blur', function () {
        if (el.value) validate();
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      var originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.querySelector('span').textContent = 'Preparing...';

      setTimeout(function () {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
        if (status) {
          status.classList.remove('d-none', 'rw-auth-status--warn');
          status.textContent =
            'Demonstration registration validated for ' + fullName.value.trim() +
            '. Connect a real authentication service to create customer accounts (no password was stored).';
        }
      }, 700);
    });
  }

  function initAdminForm() {
    var form = document.getElementById('rwAdminForm');
    if (!form) return;
    var email = document.getElementById('rwAdminEmail');
    var key = document.getElementById('rwAdminKey');
    var btn = document.getElementById('rwAdminSubmitBtn');
    var status = document.getElementById('rwAuthStatus');

    function validate() {
      var ok1 = setFieldError(email, 'errAdminEmail', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()));
      var ok2 = setFieldError(key, 'errAdminKey', key.value.trim().length >= 6);
      return ok1 && ok2;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      btn.disabled = true;
      setTimeout(function () {
        btn.disabled = false;
        if (status) {
          status.classList.remove('d-none');
          status.classList.add('rw-auth-status--warn');
          status.textContent =
            'Admin portal entry is a frontend demonstration only. Connect an authenticated admin backend to manage ReWear inventory.';
        }
      }, 500);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeControl();
    populateMediaAndSocials();
    initPasswordToggles();
    initPasswordStrength();
    initGoogleButton();
    initForgotLink();
    initPageTransitions();
    initLoginForm();
    initSignupForm();
    initAdminForm();
  });
})(window);
