(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const listen = (selector, action) => all(selector).forEach(el => el.addEventListener('click', () => action(el)));
  const menu = $('menu'), burger = $('burger'), dialog = $('directory'), query = $('query');
  const results = all('.result'), choices = all('[data-filter]');
  const official = 'https://medstandart-rb.ru/';
  const normalize = s => s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
  const byKey = new Map(results.map(el => [el.dataset.key, el]));
  const labels = new Map(results.map(el => [el, normalize(el.querySelector('span').textContent+' '+el.dataset.terms)]));
  let group = -1, lastService, returning = false;
  function setMenu(show) {
    menu.classList.toggle('open', show);
    burger.setAttribute('aria-expanded', String(show));
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  listen('header a', () => setMenu(false));
  document.addEventListener('click', ev => {
    if (!ev.target.closest('header')) setMenu(false);
  });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      burger.focus();
    }
  });
  function filter() {
    const terms = normalize(query.value).split(' ').filter(term => term && !['врач','врача','врачи'].includes(term));
    let count = 0;
    for (const el of results) {
      const match = terms.every(term => labels.get(el).split(' ').some(word => word.startsWith(term)));
      el.hidden = (group !== -1 && group !== Number(el.dataset.group)) || !match;
      if (!el.hidden) count++;
    }
    for (const el of choices) el.setAttribute('aria-pressed',String(Number(el.dataset.filter) === group));
    $('matches').textContent = count ? 'Найдено услуг — '+count : 'Ничего не найдено';
    $('empty').hidden = count > 0;
    $('results').scrollTop = 0;
  }
  function show(catalog, title) {
    setMenu(false);
    $('modalTitle').textContent = title;
    $('catalog').hidden = !catalog;
    $('info').hidden = catalog;
    $('back').hidden = catalog;
    $('by').hidden = !catalog;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function list(category = -1, focus = true) {
    group = category;
    query.value = '';
    filter();
    show(true, 'Выберите услугу');
    if (focus) query.focus();
    else choices[group+1].focus({preventScroll:true});
  }
  function center(index) {
    const mri = index !== 0;
    const street = index === 2 ? 'Бабушкина, 17' : 'Комсомольская, 133/1';
    const stop = index === 2 ? 'Фирма Мир' : 'Юношеская библиотека';
    const numbers = mri ? ['+7 (347) 215-09-00','+7 (927) 930-03-03'] : ['+7 (347) 215-09-03','+7 (937) 320-02-26'];
    $('dept').textContent = mri ? 'МРТ Стандарт' : 'Медстандарт';
    $('address').textContent = 'Уфа, ул. '+street+'\nОстановка «'+stop+'»\n'+(mri ? 'По предварительной записи' : 'С 09:00 до 21:00');
    $('map').href = 'https://yandex.ru/maps/172/ufa/?text='+encodeURIComponent('Уфа, ул. '+street);
    $('centers').hidden = !mri;
    all('[data-center]').forEach(btn => btn.setAttribute('aria-pressed', String(Number(btn.dataset.center) === index)));
    ['primary','secondary'].forEach((id,i) => {
      $(id).href = 'tel:+'+numbers[i].replace(/\D/g,'');
      $(id).textContent = numbers[i];
    });
    $('notice').textContent = '';
  }
  function details(el, place, fromList = false) {
    lastService = el;
    returning = fromList;
    const title = el ? el.querySelector('span').textContent : 'Контакты центра';
    show(false, title);
    const cost = el?.dataset.cost;
    $('cost').hidden = !el;
    $('cost').textContent = cost ? cost+' · Уточните цену перед визитом' : 'Уточните стоимость и время приёма по телефону.';
    center(place);
    const link = el?.dataset.link;
    $('source').href = place ? 'https://mrtstandart.ru/' : official+(link || (el ? 'uslugi/' : 'kontakty/'));
    $('dismiss').focus({preventScroll:true});
  }
  listen('[data-open]', () => list());
  listen('[data-category]', el => list(Number(el.dataset.category), false));
  listen('[data-filter]', el => { group = Number(el.dataset.filter); filter(); });
  listen('[data-service]', el => details(byKey.get(el.dataset.service), el.dataset.service === 'mrt' ? 1 : 0));
  listen('[data-place]', el => details(null, Number(el.dataset.place)));
  listen('[data-center]', el => center(Number(el.dataset.center)));
  listen('.result', el => details(el, el.dataset.key === 'mrt' ? 1 : 0, true));
  query.addEventListener('input', filter);
  query.addEventListener('keydown', ev => {
    if (ev.key === 'Enter' && !ev.isComposing) {
      ev.preventDefault();
      results.find(el => !el.hidden)?.click();
    }
  });
  $('reset').addEventListener('click', () => list());
  $('back').addEventListener('click', () => {
    if (!returning) return list();
    show(true,'Выберите услугу');
    lastService.focus();
  });
  $('copy').addEventListener('click', async () => {
    const number = $('primary').textContent;
    let message;
    try {
      await navigator.clipboard.writeText(number);
      message = 'Номер скопирован';
    } catch {
      message = 'Скопируйте номер вручную — '+number;
    }
    if ($('primary').textContent === number) $('notice').textContent = message;
  });
  $('dismiss').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', ev => { if (ev.target === dialog) dialog.close(); });
})();
