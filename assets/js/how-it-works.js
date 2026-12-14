/**
 * ReWear How It Works Page Controller
 * Renders boutique racks, transparent AI character pose layers,
 * category pills, smooth navigation, and initializes the scroll engine.
 */
(function (global) {
  'use strict';

  function renderExplorePills(data) {
    var mount = document.getElementById('rwHtwExplorePills');
    if (!mount || !Array.isArray(data.exploreCategories)) return;
    mount.innerHTML = data.exploreCategories
      .map(function (cat) {
        return '<span class="rw-htw-pill">' + cat + '</span>';
      })
      .join('');
  }

  function renderSideDiscoverRack(mountId, data, limit) {
    var mount = document.getElementById(mountId);
    if (!mount || !Array.isArray(data.discoverSideGarments)) return;
    var list = limit ? data.discoverSideGarments.slice(0, limit) : data.discoverSideGarments;
    mount.innerHTML = list
      .map(function (g, idx) {
        var filterStyle = g.tone && g.tone !== 'none' ? ' style="filter:' + g.tone + ' drop-shadow(0 14px 18px rgba(40,48,38,0.24));"' : '';
        return (
          '<div class="rw-side-rack-item" style="animation-delay:' + ((idx % 4) * 0.35) + 's;">' +
            '<img src="' + g.src + '" alt="' + g.name + '"' + filterStyle + ' loading="lazy" />' +
          '</div>'
        );
      })
      .join('');
  }

  function renderRack(mountId, data, showCallout) {
    var mount = document.getElementById(mountId);
    if (!mount || !Array.isArray(data.rackGarments)) return;
    mount.innerHTML = data.rackGarments
      .map(function (g) {
        return (
          '<div class="rw-rack-item" data-featured="' + (g.featured ? 'true' : 'false') + '">' +
            (showCallout && g.featured ? '<span class="rw-rack-callout">Your next favourite find</span>' : '') +
            '<img src="' + g.src + '" alt="' + g.name + '" loading="lazy" />' +
          '</div>'
        );
      })
      .join('');
  }

  function renderCharacterRig(data) {
    var mount = document.getElementById('rwHtwCharRig');
    if (!mount || !Array.isArray(data.characterPoses)) return;
    var existingShadow = mount.querySelector('.rw-htw-char-shadow');
    var posesHtml = data.characterPoses
      .map(function (p, idx) {
        return (
          '<img class="rw-htw-pose' + (idx === 0 ? ' is-active' : '') + '" ' +
          'data-pose="' + p.id + '" ' +
          'src="' + p.src + '" ' +
          'alt="' + p.alt + '" />'
        );
      })
      .join('');
    mount.innerHTML = (existingShadow ? existingShadow.outerHTML : '<div class="rw-htw-char-shadow"></div>') + posesHtml;
  }

  function bindSmoothNavigation() {
    var startBtn = document.getElementById('rwHtwStartBtn');
    if (startBtn) {
      startBtn.addEventListener('click', function (e) {
        var target = document.getElementById('htw-step-01');
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    document.querySelectorAll('#rwHtwProgress .rw-htw-progress__item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-target');
        var target = id ? document.getElementById(id) : null;
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function initHowItWorks() {
    var data = global.ReWearHowItWorksData;
    if (!data) return;

    renderExplorePills(data);
    renderSideDiscoverRack('rwDiscoverRack', data);
    renderSideDiscoverRack('rwDiscoverRackMobile', data, 8);
    renderRack('rwSelectRack', data, true);
    renderCharacterRig(data);
    bindSmoothNavigation();

    if (global.ReWearHowItWorksAnim && typeof global.ReWearHowItWorksAnim.init === 'function') {
      global.ReWearHowItWorksAnim.init();
    }
  }

  document.addEventListener('DOMContentLoaded', initHowItWorks);
})(window);
