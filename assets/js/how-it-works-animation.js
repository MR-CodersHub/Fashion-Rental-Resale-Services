/**
 * ReWear How It Works – Deterministic Bidirectional Scroll Animation Engine
 * Drives the single transparent-background AI character through:
 * Hero (RIGHT) -> Step 01 Discover (LEFT) -> Step 02 Select (RIGHT)
 * -> Step 03 Checkout (LEFT) -> Final Delivery (RIGHT)
 * Works smoothly in both scroll directions using requestAnimationFrame.
 */
(function (global) {
  'use strict';

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function smoothstep(t) {
    var x = clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function initScrollJourney() {
    var overlay = document.getElementById('rwHtwCharOverlay');
    var charRig = document.getElementById('rwHtwCharRig');
    var threadPath = document.getElementById('rwHtwThreadPath');
    var storyWrap = document.getElementById('rwHtwStoryWrap');
    var progressItems = Array.from(document.querySelectorAll('#rwHtwProgress .rw-htw-progress__item'));

    var sceneIds = ['htw-hero', 'htw-step-01', 'htw-step-02', 'htw-step-03', 'htw-delivery'];
    var sceneEls = sceneIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!sceneEls.length) return;

    /* Target horizontal offset in vw for each scene (LTR): RIGHT, LEFT (beside rack), RIGHT, LEFT (beside counter), RIGHT */
    var xTargetsVw = [21, -28, 22, -26, 21];
    var scaleTargets = [1.0, 1.0, 1.02, 1.0, 1.0];

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ticking = false;
    var currentPose = '';

    function setActivePose(poseId) {
      if (!charRig || poseId === currentPose) return;
      currentPose = poseId;
      charRig.querySelectorAll('.rw-htw-pose').forEach(function (img) {
        img.classList.toggle('is-active', img.getAttribute('data-pose') === poseId);
      });
    }

    function updateProgressUI(stepIndex) {
      /* stepIndex: -1 (hero), 0 (discover), 1 (select), 2 (checkout), 3 (delivery/done) */
      progressItems.forEach(function (btn, idx) {
        var dot = btn.querySelector('.rw-htw-progress__dot');
        var isActive = idx === stepIndex;
        var isDone = idx < stepIndex;
        btn.classList.toggle('is-active', isActive);
        btn.classList.toggle('is-done', isDone);
        if (dot) {
          dot.innerHTML = isDone ? '<i class="bi bi-check2"></i>' : '0' + (idx + 1);
        }
      });
    }

    function updateRackHighlight(sceneIndex, subProgress) {
      var discoverItems = document.querySelectorAll('#rwDiscoverRack .rw-side-rack-item');
      discoverItems.forEach(function (el) {
        el.classList.toggle('is-swaying', sceneIndex === 1);
      });

      var selectItems = document.querySelectorAll('#rwSelectRack .rw-rack-item');
      selectItems.forEach(function (el) {
        var isFeatured = el.getAttribute('data-featured') === 'true';
        el.classList.toggle('is-selected', isFeatured && sceneIndex === 2 && subProgress < 0.55);
        el.classList.toggle('is-removed', isFeatured && ((sceneIndex === 2 && subProgress >= 0.55) || sceneIndex > 2));
      });
    }

    function updateFrame() {
      ticking = false;
      var winH = window.innerHeight || 800;
      var winW = window.innerWidth || 1200;
      var scrollCenter = window.scrollY + winH * 0.5;

      /* Compute scene centers */
      var centers = sceneEls.map(function (el) {
        var rect = el.getBoundingClientRect();
        return (rect.top + window.scrollY) + rect.height * 0.5;
      });

      /* Determine segment [segIdx, segIdx + 1] and local progress t */
      var segIdx = 0;
      var localT = 0;

      if (scrollCenter <= centers[0]) {
        segIdx = 0;
        localT = 0;
      } else if (scrollCenter >= centers[centers.length - 1]) {
        segIdx = centers.length - 1;
        localT = 0;
      } else {
        for (var i = 0; i < centers.length - 1; i++) {
          if (scrollCenter >= centers[i] && scrollCenter <= centers[i + 1]) {
            segIdx = i;
            localT = (scrollCenter - centers[i]) / Math.max(1, centers[i + 1] - centers[i]);
            break;
          }
        }
      }

      /* Interpolate character X & scale deterministically */
      var easedT = smoothstep(localT);
      var nextIdx = Math.min(centers.length - 1, segIdx + 1);
      var xVw = lerp(xTargetsVw[segIdx], xTargetsVw[nextIdx], easedT);
      var scale = lerp(scaleTargets[segIdx], scaleTargets[nextIdx], easedT);

      /* Mirror horizontally in RTL */
      var isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      var xPx = (xVw / 100) * winW * (isRtl ? -1 : 1);

      /* Determine nearest active scene & pose */
      var activeSceneIdx = localT >= 0.5 && segIdx < centers.length - 1 ? segIdx + 1 : segIdx;
      var poseId = 'standing';

      if (activeSceneIdx === 0) {
        poseId = 'standing';
      } else if (activeSceneIdx === 1) {
        poseId = 'searching';
      } else if (activeSceneIdx === 2) {
        /* Inside Step 02: first reach/select, then hold the dress */
        var selectCenter = centers[2];
        var selectSub = clamp((scrollCenter - (selectCenter - winH * 0.35)) / (winH * 0.7), 0, 1);
        poseId = selectSub < 0.48 ? 'selecting' : 'holding';
        updateRackHighlight(2, selectSub);
      } else if (activeSceneIdx === 3) {
        poseId = 'billing';
      } else {
        poseId = 'receiving';
      }

      if (activeSceneIdx !== 2) {
        updateRackHighlight(activeSceneIdx, activeSceneIdx > 2 ? 1 : 0);
      }

      setActivePose(poseId);
      updateProgressUI(activeSceneIdx - 1);

      if (charRig && overlay) {
        var wrapRect = storyWrap ? storyWrap.getBoundingClientRect() : null;
        var pastStory = wrapRect ? wrapRect.bottom < winH * 0.55 : false;
        overlay.classList.toggle('is-hidden', pastStory);

        if (!reducedMotion) {
          var bobY = Math.sin(localT * Math.PI) * -8;
          charRig.style.transform =
            'translate3d(' + xPx.toFixed(1) + 'px, ' + bobY.toFixed(1) + 'px, 0) scale(' + scale.toFixed(3) + ')';
        } else {
          charRig.style.transform = 'translate3d(' + xPx.toFixed(1) + 'px, 0, 0)';
        }
      }

      /* Draw SVG storyline */
      if (threadPath && storyWrap) {
        var wrapTop = storyWrap.getBoundingClientRect().top + window.scrollY;
        var totalH = Math.max(1, storyWrap.offsetHeight - winH);
        var storyProgress = clamp((window.scrollY - wrapTop + winH * 0.3) / totalH, 0, 1);
        threadPath.style.strokeDashoffset = String((4200 * (1 - storyProgress)).toFixed(1));
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateFrame);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    updateFrame();
  }

  global.ReWearHowItWorksAnim = {
    init: initScrollJourney
  };
})(window);
