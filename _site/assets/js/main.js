(function () {
  'use strict';

  /* ---------- Toast Helper ---------- */
  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  /* ---------- Theme Toggle ---------- */
  var themeToggle = document.getElementById('themeToggle');
  var themeIcon = document.getElementById('themeIcon');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fa-regular fa-sun' : 'fa-regular fa-moon';
    }
  }

  var initialTheme = document.documentElement.getAttribute('data-theme');
  if (!initialTheme) {
    initialTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('homepage-theme', next);
    });
  }

  /* ---------- Mobile Nav Toggle ---------- */
  var navMenuBtn = document.getElementById('navMenuBtn');
  var navLinks = document.getElementById('navLinks');

  if (navMenuBtn && navLinks) {
    navMenuBtn.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      navMenuBtn.setAttribute('aria-expanded', String(open));
      navMenuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (navLinks.classList.contains('is-open')) {
          navLinks.classList.remove('is-open');
          navMenuBtn.setAttribute('aria-expanded', 'false');
          navMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
      });
    });
  }

  /* ---------- Scroll Spy & Back to Top ---------- */
  var navAnchorList = Array.prototype.slice.call(document.querySelectorAll('.nav-link[data-section]'));
  var trackedSections = navAnchorList
    .map(function (a) {
      return document.getElementById(a.getAttribute('data-section'));
    })
    .filter(Boolean);
  var backToTopBtn = document.getElementById('backToTop');

  function updateScrollState() {
    var scrollY = window.scrollY || window.pageYOffset;

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollY > 420);
    }

    var activeId = trackedSections.length ? trackedSections[0].id : '';
    var nearBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom && trackedSections.length) {
      activeId = trackedSections[trackedSections.length - 1].id;
    } else {
      for (var i = 0; i < trackedSections.length; i++) {
        var sec = trackedSections[i];
        if (sec.getBoundingClientRect().top <= 130) {
          activeId = sec.id;
        }
      }
    }

    navAnchorList.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-section') === activeId);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Copy Email ---------- */
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { showToast(successMsg); },
        function () { fallbackCopy(text, successMsg); }
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Copy failed. Please copy manually.');
    }
    document.body.removeChild(ta);
  }

  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email');
      copyText(email, 'Email copied: ' + email);
    });
  });

  /* ---------- Expandable Groups (News / Honors / Journals) ---------- */
  document.querySelectorAll('[data-toggle-group]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var groupClass = btn.getAttribute('data-toggle-group');
      var items = document.querySelectorAll('.' + groupClass);
      var isOpen = btn.classList.toggle('is-open');
      items.forEach(function (el) {
        el.classList.toggle('is-hidden', !isOpen);
      });
      var labelSpan = btn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = isOpen
          ? btn.getAttribute('data-label-less')
          : btn.getAttribute('data-label-more');
      }
    });
  });

  /* ---------- Publications Filter & Search ---------- */
  var currentFilter = 'all';
  var pubItems = Array.prototype.slice.call(document.querySelectorAll('.pub-item'));
  var pubGroups = Array.prototype.slice.call(document.querySelectorAll('.pub-group'));
  var filterPills = Array.prototype.slice.call(document.querySelectorAll('[data-pub-filter]'));
  var pubSearchInput = document.getElementById('pubSearchInput');
  var pubCountBadge = document.getElementById('pubCountBadge');
  var pubEmptyState = document.getElementById('pubEmptyState');

  function applyPublicationFilters() {
    var query = pubSearchInput ? pubSearchInput.value.trim().toLowerCase() : '';
    var visibleTotal = 0;

    pubItems.forEach(function (item) {
      var topics = (item.getAttribute('data-topics') || '').split(',');
      var isSelected = item.getAttribute('data-selected') === 'true';
      var matchesTopic =
        currentFilter === 'all' ||
        (currentFilter === 'selected' ? isSelected : topics.indexOf(currentFilter) !== -1);

      var badge = item.querySelector('.venue-badge');
      var haystack = (
        (item.getAttribute('data-title') || '') + ' ' +
        (item.getAttribute('data-authors') || '') + ' ' +
        (item.getAttribute('data-venue') || '') + ' ' +
        (item.getAttribute('data-year') || '') + ' ' +
        (badge ? badge.textContent : '')
      ).toLowerCase();

      var matchesQuery = !query || haystack.indexOf(query) !== -1;
      var show = matchesTopic && matchesQuery;
      item.classList.toggle('is-hidden', !show);
      if (show) visibleTotal++;
    });

    pubGroups.forEach(function (group) {
      var visibleInGroup = group.querySelectorAll('.pub-item:not(.is-hidden)').length;
      group.classList.toggle('is-hidden', visibleInGroup === 0);
    });

    if (pubCountBadge) {
      pubCountBadge.textContent = visibleTotal + (visibleTotal === 1 ? ' paper' : ' papers');
    }
    if (pubEmptyState) {
      pubEmptyState.hidden = visibleTotal > 0;
    }
  }

  function setActivePubFilter(filter) {
    currentFilter = filter;
    filterPills.forEach(function (pill) {
      pill.classList.toggle('is-active', pill.getAttribute('data-pub-filter') === filter);
    });
    applyPublicationFilters();
  }

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      setActivePubFilter(pill.getAttribute('data-pub-filter'));
    });
  });

  if (pubSearchInput) {
    pubSearchInput.addEventListener('input', applyPublicationFilters);
  }

  document.querySelectorAll('[data-filter-jump]').forEach(function (el) {
    el.addEventListener('click', function () {
      var targetFilter = el.getAttribute('data-filter-jump');
      if (targetFilter) {
        setActivePubFilter(targetFilter);
      }
    });
  });

  applyPublicationFilters();

  /* ---------- Inline BibTeX Generator & Copy ---------- */
  function buildBibtex(item) {
    var type = item.getAttribute('data-pub-type') || 'article';
    var title = item.getAttribute('data-title') || '';
    var rawAuthors = (item.getAttribute('data-authors') || '').replace(/#/g, '').replace(/\s+/g, ' ').trim();
    var venue = item.getAttribute('data-venue') || '';
    var year = item.getAttribute('data-year') || '';
    var others = item.getAttribute('data-others') || '';

    var authorList = rawAuthors
      .replace(/,\s+and\s+/gi, ', ')
      .replace(/\s+and\s+/gi, ', ')
      .split(',')
      .map(function (a) { return a.trim(); })
      .filter(Boolean);

    var firstAuthorLast = 'liu';
    if (authorList.length) {
      var parts = authorList[0].split(/\s+/);
      firstAuthorLast = parts[parts.length - 1].toLowerCase().replace(/[^a-z]/g, '') || 'liu';
    }
    var firstWord = (title.match(/[A-Za-z0-9]+/) || ['paper'])[0].toLowerCase();
    var citeKey = firstAuthorLast + year + firstWord;
    var bibAuthors = authorList.join(' and ');

    var lines = ['@' + type + '{' + citeKey + ','];
    lines.push('  title={' + title + '},');
    lines.push('  author={' + bibAuthors + '},');
    if (type === 'article') {
      lines.push('  journal={' + venue + '},');
    } else if (type === 'inproceedings') {
      lines.push('  booktitle={' + venue + '},');
    } else {
      lines.push('  howpublished={' + venue + '},');
    }

    var volMatch = others.match(/vol\.\s*(\d+)/i);
    var noMatch = others.match(/no\.\s*([0-9A-Za-z-]+)/i);
    var ppMatch = others.match(/pp\.\s*([0-9-]+)/i);
    if (volMatch) lines.push('  volume={' + volMatch[1] + '},');
    if (noMatch) lines.push('  number={' + noMatch[1] + '},');
    if (ppMatch) lines.push('  pages={' + ppMatch[1].replace('-', '--') + '},');
    if (year) lines.push('  year={' + year + '}');
    lines.push('}');
    return lines.join('\n');
  }

  document.querySelectorAll('.pub-item').forEach(function (item) {
    var toggleBtn = item.querySelector('.bibtex-toggle');
    var drawer = item.querySelector('.bibtex-drawer');
    var codeEl = item.querySelector('.bibtex-code');
    var copyBtn = item.querySelector('.bibtex-copy-btn');

    if (toggleBtn && drawer && codeEl) {
      toggleBtn.addEventListener('click', function () {
        if (!codeEl.textContent) {
          codeEl.textContent = buildBibtex(item);
        }
        var willOpen = drawer.hidden;
        drawer.hidden = !willOpen;
        toggleBtn.classList.toggle('is-active', willOpen);
      });
    }

    if (copyBtn && codeEl) {
      copyBtn.addEventListener('click', function () {
        copyText(codeEl.textContent, 'BibTeX copied to clipboard');
      });
    }
  });

  /* ---------- Google Scholar Live Sync & Annual Bar Chart ---------- */
  function renderCitationChart(citesPerYear) {
    var container = document.getElementById('citationChart');
    var hoverVal = document.getElementById('chartHoverVal');
    if (!container || !citesPerYear) return;

    var years = Object.keys(citesPerYear).sort();
    if (!years.length) return;

    var values = years.map(function (y) { return Number(citesPerYear[y]) || 0; });
    var maxVal = Math.max.apply(null, values) || 1;
    var rangeLabel = years[0] + ' – ' + years[years.length - 1];
    if (hoverVal) hoverVal.textContent = rangeLabel;

    container.innerHTML = '';
    years.forEach(function (year, idx) {
      var val = values[idx];
      var pct = Math.max(6, Math.round((val / maxVal) * 100));

      var col = document.createElement('div');
      col.className = 'chart-col';
      col.innerHTML =
        '<div class="chart-bar-wrap">' +
          '<span class="chart-bar-num">' + val + '</span>' +
          '<div class="chart-bar" style="height:' + pct + '%"></div>' +
        '</div>' +
        '<span class="chart-year">' + year + '</span>';

      col.addEventListener('mouseenter', function () {
        if (hoverVal) hoverVal.textContent = year + ': ' + val + ' citations';
      });
      col.addEventListener('mouseleave', function () {
        if (hoverVal) hoverVal.textContent = rangeLabel;
      });
      container.appendChild(col);
    });
  }

  function hydrateScholarData(data) {
    if (!data) return;
    var map = {
      citedby: data.citedby,
      citedby5y: data.citedby5y,
      hindex: data.hindex,
      hindex5y: data.hindex5y,
      i10index: data.i10index,
      i10index5y: data.i10index5y
    };

    Object.keys(map).forEach(function (key) {
      if (map[key] === undefined || map[key] === null) return;
      document.querySelectorAll('[data-gs-stat="' + key + '"]').forEach(function (el) {
        el.textContent = Number(map[key]).toLocaleString();
      });
    });

    if (data.updated) {
      var updatedEl = document.getElementById('gsUpdatedDate');
      var parsed = new Date(data.updated.replace(' ', 'T'));
      if (updatedEl && !isNaN(parsed.getTime())) {
        var months = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
        updatedEl.textContent = 'Synced ' + months[parsed.getMonth()] + ' ' + parsed.getFullYear();
      }
    }

    if (data.cites_per_year) {
      renderCitationChart(data.cites_per_year);
    }

    if (data.publications) {
      document.querySelectorAll('[data-cite-for]').forEach(function (badge) {
        var gsId = badge.getAttribute('data-cite-for');
        var fullKey = (data.scholar_id || 'sRkvMF8AAAAJ') + ':' + gsId;
        var pub = data.publications[fullKey];
        if (pub && Number(pub.num_citations) >= 10) {
          badge.textContent = 'Cited by ' + pub.num_citations;
          badge.classList.remove('is-empty');
        }
      });
    }
  }

  var fallbackGSData = {
    scholar_id: 'sRkvMF8AAAAJ',
    citedby: 1273,
    citedby5y: 1249,
    hindex: 22,
    hindex5y: 21,
    i10index: 31,
    i10index5y: 31,
    cites_per_year: { '2019': 10, '2020': 10, '2021': 37, '2022': 73, '2023': 126, '2024': 164, '2025': 318, '2026': 523 }
  };

  renderCitationChart(fallbackGSData.cites_per_year);

  var gsCacheBust = '?t=' + Date.now();
  fetch('./google_scholar_crawler/results/gs_data.json' + gsCacheBust, { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('local gs_data unavailable');
      return res.json();
    })
    .catch(function () {
      return fetch('https://raw.githubusercontent.com/liuzy0708/liuzy0708.github.io/main/google_scholar_crawler/results/gs_data.json' + gsCacheBust, { cache: 'no-store' })
        .then(function (res) { return res.ok ? res.json() : fallbackGSData; });
    })
    .then(hydrateScholarData)
    .catch(function () {
      hydrateScholarData(fallbackGSData);
    });

  /* ---------- Image Lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.is-zoomable').forEach(function (img) {
    img.addEventListener('click', function () {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || '';
      if (lightboxCaption) lightboxCaption.textContent = img.alt || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ---------- Last Updated Date ---------- */
  var lastUpdatedText = document.getElementById('lastUpdatedText');
  if (lastUpdatedText) {
    var monthNames = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
    var mod = new Date(document.lastModified);
    if (!isNaN(mod.getTime())) {
      lastUpdatedText.textContent = monthNames[mod.getMonth()] + ' ' + mod.getFullYear();
    }
  }
})();
