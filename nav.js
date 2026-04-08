/**
 * nav.js — общая навигация для всех страниц сайта
 * Переменные видимости:
 *   SHOW_BLOG = false  → скрыть блог разработчика
 */
(function () {
  var SHOW_BLOG = true; // ← поставьте false чтобы скрыть блог

  var page = location.pathname.split('/').pop() || 'index.html';

  function isActive(href) {
    return href === page || href === page + '#hero' ? ' is-active' : '';
  }

  // Инжектим шапку
  var headerEl = document.querySelector('.site-head');
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="site-head__inner">
        <div class="site-head__brand">
          <a class="site-head__logo" href="index.html">Строй <span class="site-head__slash">\\</span> Убивай</a>
          <span class="site-head__tag">Garry's Mod · Sandbox</span>
        </div>
        <nav class="head-nav" aria-label="Быстрые ссылки">
          <a href="index.html" class="${isActive('index.html')}">Главная</a>
          <a href="o-servere.html" class="${isActive('o-servere.html')}">О сервере</a>
          <a href="pravila.html" class="${isActive('pravila.html')}">Правила</a>
          <a href="svyaz.html" class="${isActive('svyaz.html')}">Связь</a>
          ${SHOW_BLOG ? `<a id="nav-blog" href="blog.html" class="${isActive('blog.html')}">Блог</a>` : ''}
          <a class="head-nav__wiki" href="wiki-app/index.html" target="_blank" rel="noopener">Gwiki ↗</a>
        </nav>
      </div>
    `;
  }

  // Инжектим cat-col если есть placeholder
  var catCol = document.getElementById('catColPlaceholder');
  if (catCol) {
    catCol.outerHTML = `
      <aside class="cat-col" aria-label="Разделы сайта">

        <!-- Блок 1: основные страницы -->
        <nav class="cat-nav">
          <a class="cat-nav__item${isActive('index.html')}" href="index.html" data-page="index.html">
            <span class="cat-nav__label">Баннер и Connect</span>
          </a>
          <a class="cat-nav__item${isActive('o-servere.html')}" href="o-servere.html" data-page="o-servere.html">
            <span class="cat-nav__label">О сервере</span>
          </a>
          <a class="cat-nav__item${isActive('svyaz.html')}" href="svyaz.html" data-page="svyaz.html">
            <span class="cat-nav__label">Связь</span>
          </a>
          <a class="cat-nav__item${isActive('pravila.html')}" href="pravila.html" data-page="pravila.html">
            <span class="cat-nav__label">Правила сервера</span>
          </a>
          <a class="cat-nav__item${isActive('kak-zayti.html')}" href="kak-zayti.html" data-page="kak-zayti.html">
            <span class="cat-nav__label">Как зайти</span>
          </a>
        </nav>

        <!-- Блок 2: блог + gwiki -->
        <nav class="cat-nav">
          ${SHOW_BLOG ? `
          <a class="cat-nav__item${isActive('blog.html')}" id="toc-blog" href="blog.html" data-page="blog.html">
            <span class="cat-nav__label">Блог разработчика</span>
          </a>` : ''}
          <a class="cat-nav__item cat-nav__item--wiki" href="wiki-app/index.html" target="_blank" rel="noopener">
            <span class="cat-nav__label">Gwiki ↗</span>
          </a>
        </nav>

      </aside>
    `;
  }

  // Активная страница в шапке
  document.querySelectorAll('.head-nav a').forEach(function(a) {
    if (a.getAttribute('href') === page) a.classList.add('is-active');
  });

  // Кнопка "Наверх" в футере — скролл наверх страницы
  document.querySelectorAll('.site-foot a[href="index.html"], .site-foot a[href="#hero"], .site-foot a[href="#"]').forEach(function(a) {
    if (a.textContent.trim() === 'Наверх') {
      a.href = '#';
      a.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  });
})();
