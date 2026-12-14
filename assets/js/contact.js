/**
 * ReWear Contact Page Controller
 * Populates contact channels, map, office timetable, social links,
 * and handles form validation + demonstration submission.
 */
(function (global) {
  'use strict';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderChannels(data) {
    var mount = document.getElementById('rwContactPanels');
    if (!mount) return;

    var panels = [
      {
        icon: 'bi-geo-alt',
        title: 'Visit Our Studio',
        detail: escapeHtml(data.studio.name) + '<br>' + escapeHtml(data.studio.fullAddress),
        note: 'Demonstration studio address.',
        actionHref: '#contact-location-section',
        actionLabel: 'View on Map',
        isExternal: false
      },
      {
        icon: 'bi-telephone',
        title: 'Give Us a Call',
        detail: '<a href="' + escapeHtml(data.phone.href) + '">' + escapeHtml(data.phone.display) + '</a>',
        note: escapeHtml(data.phone.note),
        actionHref: data.phone.href,
        actionLabel: 'Call Now',
        isExternal: false
      },
      {
        icon: 'bi-envelope',
        title: 'Send an Email',
        detail: '<a href="' + escapeHtml(data.email.href) + '">' + escapeHtml(data.email.display) + '</a>',
        note: escapeHtml(data.email.note),
        actionHref: data.email.href,
        actionLabel: 'Write Email',
        isExternal: false
      },
      {
        icon: 'bi-clock',
        title: 'Office Timings',
        detail: escapeHtml(data.timingsSummary.weekdays) + '<br>' + escapeHtml(data.timingsSummary.weekend),
        note: escapeHtml(data.timingsSummary.note),
        actionHref: '#rwScheduleRows',
        actionLabel: 'Full Schedule',
        isExternal: false
      }
    ];

    mount.innerHTML = panels.map(function (p, idx) {
      return (
        '<div class="col-12 col-sm-6 col-xl-3 rw-reveal" style="transition-delay:' + (idx * 70) + 'ms;">' +
          '<article class="rw-channel-panel">' +
            '<div>' +
              '<span class="rw-channel-panel__icon" aria-hidden="true"><i class="bi ' + p.icon + '"></i></span>' +
              '<h3 class="rw-channel-panel__title">' + p.title + '</h3>' +
              '<p class="rw-channel-panel__detail">' + p.detail + '</p>' +
              '<p class="rw-channel-panel__note">' + p.note + '</p>' +
            '</div>' +
            '<a class="rw-channel-panel__link" href="' + escapeHtml(p.actionHref) + '">' +
              '<span>' + p.actionLabel + '</span>' +
              '<i class="bi bi-arrow-right" aria-hidden="true"></i>' +
            '</a>' +
          '</article>' +
        '</div>'
      );
    }).join('');
  }

  function renderLocation(data) {
    var nameEl = document.getElementById('rwLocStudioName');
    var addrEl = document.getElementById('rwLocAddress');
    var noteEl = document.getElementById('rwLocDemoNote');
    var mapsEl = document.getElementById('rwGoogleMapsLink');
    var iframeEl = document.getElementById('rwMapIframe');
    var pinEl = document.getElementById('rwMapPinLabel');

    if (nameEl) nameEl.textContent = data.studio.name;
    if (addrEl) addrEl.textContent = data.studio.fullAddress;
    if (noteEl) noteEl.textContent = data.studio.demoNote;
    if (mapsEl) mapsEl.href = data.studio.googleMapsUrl;
    if (iframeEl) iframeEl.src = data.studio.mapEmbedUrl;
    if (pinEl) pinEl.textContent = data.studio.name + ' • Peelamedu';
  }

  function renderSchedule(data) {
    var mount = document.getElementById('rwScheduleRows');
    var noteEl = document.getElementById('rwHoursNote');
    var discEl = document.getElementById('rwHoursDisclaimer');
    if (noteEl) noteEl.textContent = data.timingsSummary.note;
    if (discEl) discEl.textContent = data.scheduleDisclaimer;
    if (!mount) return;

    var dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var todayIdx = new Date().getDay();
    var todayName = todayIdx >= 0 && todayIdx < 7 ? dayNames[todayIdx] : '';

    mount.innerHTML = data.schedule.map(function (row) {
      var isToday = row.day === todayName;
      return (
        '<div class="rw-hours-row' + (isToday ? ' is-today' : '') + '" role="row">' +
          '<span class="rw-hours-row__day" role="cell">' +
            escapeHtml(row.day) +
            (isToday ? '<span class="badge rounded-pill" style="background:rgba(113,134,106,0.18);color:var(--rw-text-heading);font-size:0.68rem;">Today</span>' : '') +
          '</span>' +
          '<span class="rw-hours-row__time" role="cell">' +
            (row.isClosed ? '<span class="rw-hours-closed-badge">' + escapeHtml(row.hours) + '</span>' : escapeHtml(row.hours)) +
          '</span>' +
        '</div>'
      );
    }).join('');
  }

  function renderSocials(data) {
    var mount = document.getElementById('rwSocialGrid');
    if (!mount) return;

    mount.innerHTML = data.socialLinks.map(function (s, idx) {
      return (
        '<div class="col-12 col-sm-6 col-lg-3 rw-reveal" style="transition-delay:' + (idx * 65) + 'ms;">' +
          '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener noreferrer" class="rw-social-card">' +
            '<span class="rw-social-card__left">' +
              '<span class="rw-social-card__icon" aria-hidden="true"><i class="bi ' + escapeHtml(s.icon) + '"></i></span>' +
              '<span>' +
                '<span class="rw-social-card__name">' + escapeHtml(s.name) + '</span>' +
                '<span class="rw-social-card__label">' + escapeHtml(s.label) + '</span>' +
              '</span>' +
            '</span>' +
            '<i class="bi bi-arrow-right rw-social-card__arrow" aria-hidden="true"></i>' +
          '</a>' +
        '</div>'
      );
    }).join('');
  }

  function populateSubjects(data) {
    var select = document.getElementById('rwContactSubject');
    if (!select) return;
    data.subjects.forEach(function (subj) {
      var opt = document.createElement('option');
      opt.value = subj;
      opt.textContent = subj;
      select.appendChild(opt);
    });
  }

  function validateField(el) {
    if (!el) return true;
    var val = el.value.trim();
    var valid = true;

    if (el.id === 'rwContactName') {
      valid = val.length >= 2;
    } else if (el.id === 'rwContactEmail') {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
    } else if (el.id === 'rwContactPhone') {
      var digits = val.replace(/\D/g, '');
      valid = digits.length >= 10 && digits.length <= 15;
    } else if (el.id === 'rwContactSubject') {
      valid = val.length > 0;
    } else if (el.id === 'rwContactMessage') {
      valid = val.length >= 10;
    }

    el.classList.toggle('is-invalid', !valid);
    return valid;
  }

  /* Structured submission hook for future backend or email service integration */
  function submitEnquiry(payload) {
    return {
      ok: true,
      mode: 'demonstration',
      capturedAt: new Date().toISOString(),
      payload: payload
    };
  }

  function initForm() {
    var form = document.getElementById('rwContactForm');
    var alertBox = document.getElementById('rwContactFormAlert');
    var successBox = document.getElementById('rwContactSuccess');
    var successMeta = document.getElementById('rwContactSuccessMeta');
    var resetBtn = document.getElementById('rwContactResetBtn');
    if (!form) return;

    var inputs = Array.from(form.querySelectorAll('.rw-c-input'));
    inputs.forEach(function (el) {
      el.addEventListener('blur', function () { validateField(el); });
      el.addEventListener('input', function () {
        if (el.classList.contains('is-invalid')) validateField(el);
      });
      el.addEventListener('change', function () {
        if (el.classList.contains('is-invalid')) validateField(el);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allValid = true;
      var firstInvalid = null;

      inputs.forEach(function (el) {
        if (!validateField(el)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = el;
        }
      });

      if (!allValid) {
        if (alertBox) alertBox.classList.remove('d-none');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (alertBox) alertBox.classList.add('d-none');

      var payload = {
        name: document.getElementById('rwContactName').value.trim(),
        email: document.getElementById('rwContactEmail').value.trim(),
        phone: document.getElementById('rwContactPhone').value.trim(),
        subject: document.getElementById('rwContactSubject').value,
        message: document.getElementById('rwContactMessage').value.trim()
      };

      var result = submitEnquiry(payload);
      if (result.ok) {
        form.classList.add('d-none');
        if (successMeta) {
          successMeta.textContent = 'Subject: ' + payload.subject + ' • Contact: ' + payload.email;
        }
        if (successBox) successBox.classList.remove('d-none');
        form.reset();
        inputs.forEach(function (el) { el.classList.remove('is-invalid'); });
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (successBox) successBox.classList.add('d-none');
        form.classList.remove('d-none');
        document.getElementById('rwContactName')?.focus();
      });
    }
  }

  function initSmoothScrollLinks() {
    document.querySelectorAll('.rw-scroll-to-form').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var target = document.getElementById('contact-form-section');
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function initContactPage() {
    var data = global.ReWearContactData;
    if (!data) return;

    renderChannels(data);
    renderLocation(data);
    renderSchedule(data);
    renderSocials(data);
    populateSubjects(data);
    initForm();
    initSmoothScrollLinks();

    /* Re-observe dynamically injected .rw-reveal elements */
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll('#rwContactPanels .rw-reveal, #rwSocialGrid .rw-reveal').forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initContactPage);
})(window);
