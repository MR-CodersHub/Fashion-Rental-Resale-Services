/**
 * ReWear Admin Dashboard – Interactive CSS & SVG Charts
 * Uses ReWear brand palette without external charting dependencies.
 */
(function (global) {
  'use strict';

  function renderActivityBars(mountId, series) {
    var mount = document.getElementById(mountId);
    if (!mount || !Array.isArray(series) || !series.length) return;

    var maxVal = 1;
    series.forEach(function (pt) {
      maxVal = Math.max(maxVal, pt.rentals, pt.resale, pt.listings);
    });

    mount.innerHTML =
      '<div class="rw-chart-bars">' +
        series.map(function (pt) {
          var hRent = Math.round((pt.rentals / maxVal) * 100);
          var hResale = Math.round((pt.resale / maxVal) * 100);
          var hList = Math.round((pt.listings / maxVal) * 100);
          return (
            '<div class="rw-chart-col">' +
              '<div class="rw-chart-col__pair">' +
                '<div class="rw-chart-bar rw-chart-bar--rent" style="height:' + hRent + '%;" title="' + pt.month + ' Rentals: ' + pt.rentals + '"></div>' +
                '<div class="rw-chart-bar rw-chart-bar--resale" style="height:' + hResale + '%;" title="' + pt.month + ' Resale: ' + pt.resale + '"></div>' +
                '<div class="rw-chart-bar rw-chart-bar--listing" style="height:' + hList + '%;" title="' + pt.month + ' Listings: ' + pt.listings + '"></div>' +
              '</div>' +
              '<span class="rw-chart-col__label">' + pt.month + '</span>' +
            '</div>'
          );
        }).join('') +
      '</div>' +
      '<div class="d-flex flex-wrap justify-content-center gap-3 mt-3 small" style="color:var(--rw-text-muted);">' +
        '<span><span class="rw-donut-swatch" style="background:var(--rw-olive);"></span>Rental Requests</span>' +
        '<span><span class="rw-donut-swatch" style="background:var(--rw-pista);"></span>Resale Orders</span>' +
        '<span><span class="rw-donut-swatch" style="background:var(--rw-beige);"></span>Clothing Listings</span>' +
      '</div>';
  }

  function renderDistributionDonut(mountId, items) {
    var mount = document.getElementById(mountId);
    if (!mount || !Array.isArray(items) || !items.length) return;

    var total = items.reduce(function (s, it) { return s + (Number(it.value) || 0); }, 0) || 1;
    var r = 58;
    var circ = 2 * Math.PI * r;
    var offsetAcc = 0;

    var circles = items.map(function (it) {
      var frac = (Number(it.value) || 0) / total;
      var dash = frac * circ;
      var el =
        '<circle cx="75" cy="75" r="' + r + '" fill="none" stroke="' + it.color + '" ' +
        'stroke-width="18" stroke-dasharray="' + dash.toFixed(2) + ' ' + circ.toFixed(2) + '" ' +
        'stroke-dashoffset="' + (-offsetAcc).toFixed(2) + '" />';
      offsetAcc += dash;
      return el;
    }).join('');

    var legend = items.map(function (it) {
      var pct = Math.round(((Number(it.value) || 0) / total) * 100);
      return (
        '<div class="rw-donut-legend__row">' +
          '<span><span class="rw-donut-swatch" style="background:' + it.color + ';"></span>' + it.label + '</span>' +
          '<strong>' + it.value + ' (' + pct + '%)</strong>' +
        '</div>'
      );
    }).join('');

    mount.innerHTML =
      '<div class="rw-donut-wrap">' +
        '<svg width="150" height="150" viewBox="0 0 150 150" style="transform:rotate(-90deg);" role="img" aria-label="Marketplace distribution chart">' +
          circles +
        '</svg>' +
        '<div class="rw-donut-legend">' + legend + '</div>' +
      '</div>';
  }

  global.ReWearAdminCharts = {
    renderActivityBars: renderActivityBars,
    renderDistributionDonut: renderDistributionDonut
  };
})(window);
