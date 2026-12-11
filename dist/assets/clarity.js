// Microsoft Clarity: heatmaps and session recordings for prorack.ai.
// Project settings: https://clarity.microsoft.com (see privacy.html for the visitor notice).
// Loads only on the live site, so local previews and test copies are never recorded.
(function () {
  var CLARITY_PROJECT_ID = 'zr8106ygbo';
  if (!/^(www\.)?prorack\.ai$/.test(location.hostname)) return;

  // Queue calls (such as custom events) made before Clarity has finished loading.
  window.clarity = window.clarity || function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.clarity.ms/tag/' + CLARITY_PROJECT_ID;
  var first = document.getElementsByTagName('script')[0];
  first.parentNode.insertBefore(tag, first);
})();
