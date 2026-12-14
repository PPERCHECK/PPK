'use strict';
// A lap's speed and timestamp are sampled at a fixed distance, not per animation
// frame. Comparing the same point on the road is independent of frame rate.
const dataLogger = (() => {
  const count = 240;
  let points = [],
    cursor = 0,
    lastSpeed = 0,
    comparisons = null;
  const delta = document.createElement('div');
  delta.id = 'paceDelta';
  delta.hidden = true;
  el('hud').append(delta);
  function reset() {
    points = [[], []];
    cursor = 0;
    lastSpeed = 0;
    comparisons = null;
    delta.hidden = true;
    if (!trial || ghostPath.length < 8) return;
    const table = [];
    let max = -Infinity;
    for (let n = 0; n < ghostPath.length; n += 4) {
      const s = ghostPath[n] * 0.01;
      if (s > max) {
        table.push({ s, time: n * 0.025 });
        max = s;
      }
    }
    const best = prefs.records[raceCategory];
    if (best && max < length * 2) table.push({ s: 2 * length, time: best });
    if (table.length >= 2) comparisons = table;
  }
  function reference(s) {
    if (!comparisons || s < comparisons[0].s || s > comparisons.at(-1).s) return null;
    let a = 0,
      b = comparisons.length - 1;
    while (b - a > 1) {
      const i = (a + b) >> 1;
      if (comparisons[i].s <= s) a = i;
      else b = i;
    }
    const l = comparisons[a],
      r = comparisons[b];
    return mix(l.time, r.time, (s - l.s) / (r.s - l.s));
  }
  function sampleSpeed(before, dt) {
    if (activity || human.s <= before) return;
    const step = length / count;
    while (cursor <= count * 2 && human.s + 1e-5 >= cursor * step) {
      const fraction = clamp((cursor * step - before) / (human.s - before), 0, 1);
      const sample = {
        t: elapsed - dt + dt * fraction,
        k: Math.round(mix(lastSpeed, human.v, fraction) * 3.6),
      };
      if (cursor <= count) points[0].push(sample);
      if (cursor >= count) points[1].push(sample);
      cursor++;
    }
    lastSpeed = human.v;
  }
  function pace() {
    const valid = mode === 'racing' && trial && !modal && comparisons && human.s > 5;
    const ref = valid ? reference(human.s) : null;
    delta.hidden = ref === null;
    if (delta.hidden) return;
    const diff = elapsed - ref;
    const txt = 'РЕКОРД　' + (diff > 0 ? '+' : '−') + Math.abs(diff).toFixed(2).replace('.', ',') + ' с';
    if (txt !== delta.textContent) delta.textContent = txt;
    delta.classList.toggle('ahead', diff <= 0);
  }
  function compare() {
    if (!points[1]?.length) return document.createElement('span');
    const card = document.createElement('details');
    card.className = 'lapChart';
    const peak = Math.max(100, Math.ceil(Math.max(...points.flat().map((a) => a.k)) / 50) * 50);
    const x = (i) => i * 2 + 10;
    const y = (k) => 137 - (120 * k) / peak;
    const path = (set, n) =>
      '<path d="M' +
      set.map(({ k }, i) => x(i) + ' ' + y(k).toFixed(2)).join(' L') +
      '" fill="none" stroke="' +
      (n ? '#d3ff40' : '#65c5fb') +
      '" stroke-width="2.4"/>';
    const max = Math.min(points[1].length, points[0].length) - 1;
    card.innerHTML =
      '<summary>Сравнить круги <small>Скорость по дистанции</small></summary>' +
      '<div class="speedGraph"><div class="graphLegend"><b>Круг 1</b><b>Круг 2</b><span></span></div>' +
      '<svg viewBox="0 0 500 143" aria-label="График скорости первого и второго круга">' +
      '<path d="M10 17 H490 M10 77 H490 M10 137 H490 M130 17 V137 M250 17 V137 M370 17 V137" fill="none" stroke="#64758c" stroke-dasharray="3 5" opacity=".58"/>' +
      points.map(path).join('') +
      '<line class="mark" y1="8" y2="137" stroke="white" opacity=".73"/>' +
      '<circle r="4" fill="#65c5fb"/><circle r="4" fill="#d3ff40"/></svg>' +
      '<input aria-label="Положение на круге" type="range" min="0" max="' +
      max +
      '"><div class="graphValues"></div></div>';
    const mark = card.querySelector('.mark'),
      dots = card.querySelectorAll('circle');
    const slider = card.querySelector('input'),
      readout = card.querySelector('.graphValues');
    function inspect(index) {
      const a = points[0][index],
        b = points[1][index];
      if (!a || !b) return;
      slider.value = index;
      const at = Math.round((index * length) / count);
      const change = b.k - a.k;
      mark.setAttribute('x1', x(index));
      mark.setAttribute('x2', x(index));
      dots.forEach((v, n) => {
        v.setAttribute('cx', x(index));
        v.setAttribute('cy', y(n ? b.k : a.k));
      });
      card.querySelector('.graphLegend span').textContent =
        at + ' м · Сектор ' + Math.min(4, Math.floor((index * 4) / count) + 1);
      readout.innerHTML =
        '<b>' +
        a.k +
        ' км/ч</b><b>' +
        b.k +
        ' км/ч</b><span>' +
        (change > 0 ? '+' : '') +
        change +
        ' км/ч</span>';
      slider.setAttribute('aria-valuetext', at + ' м, скорости ' + a.k + ' и ' + b.k + ' км/ч');
    }
    const svg = card.querySelector('svg');
    svg.onpointermove = svg.onclick = (e) => {
      const r = svg.getBoundingClientRect();
      inspect(clamp(Math.round((((e.clientX - r.left) * 500) / r.width - 10) / 2), 0, max));
    };
    slider.oninput = () => inspect(+slider.value);
    inspect(Math.round(max * 0.5));
    card.ontoggle = () => {
      if (card.open) card.scrollIntoView({ block: 'nearest' });
    };
    return card;
  }
  return {
    reset,
    sampleSpeed,
    pace,
    reference,
    compare,
    get samples() {
      return points.map((p) => p.length);
    },
  };
})();
function recordBook() {
  const data = [];
  for (const [key, time] of Object.entries(prefs.records)) {
    if (!Number.isFinite(time) || time <= 0) continue;
    const row = /^(?:sky([1-5])\/)?(?:spec([0-3]{4})\/)?(trial\/)?(\d+)\/(\d+)(?:\/([0-2]))?$/.exec(key);
    if (!row) continue;
    const [, sky, spec, solo, track, model, difficulty] = row;
    if (!models[model] || !routes[track] || (!solo && difficulty === undefined)) continue;
    const climate = sky ? Number(sky) : [3, 6].includes(Number(track)) ? 2 : 1;
    data.push({
      time,
      track: Number(track),
      id: Number(model),
      level: difficulty,
      solo: !!solo,
      tuning: spec ? spec.split('').reduce((n, x) => n + Number(x), 0) : 0,
      climate,
    });
  }
  const filters = document.createElement('div');
  filters.className = 'bookFilters';
  const table = document.createElement('section');
  table.className = 'recordRows';
  function selector(label, items) {
    const select = document.createElement('select');
    select.setAttribute('aria-label', label);
    items.forEach((item, i) => select.add(new Option(item, i)));
    select.onchange = draw;
    filters.append(select);
    return select;
  }
  const kind = selector('Вид заезда', ['Все заезды', 'Кольцевая гонка', 'На время']);
  const vehicle = selector('Автомобиль', ['Все автомобили', ...models.map((m) => m.name)]);
  const circuit = selector('Трасса', ['Все трассы', ...routes.map((t) => t.name)]);
  function draw() {
    const list = data.filter(
      (d) =>
        (!vehicle.selectedIndex || d.id === vehicle.selectedIndex - 1) &&
        (!kind.selectedIndex || d.solo === (kind.selectedIndex === 2)) &&
        (!circuit.selectedIndex || d.track === circuit.selectedIndex - 1),
    );
    list.sort((a, b) => a.track - b.track || Number(a.solo) - Number(b.solo) || a.time - b.time);
    table.replaceChildren();
    if (!list.length) {
      table.append(
        para(
          data.length
            ? 'С такими фильтрами нет заездов.'
            : 'Финишируйте в кольцевой гонке или на время. Здесь появятся ваши лучшие результаты.',
        ),
      );
      return;
    }
    for (const d of list) {
      const title = routes[d.track].name + '　·　' + models[d.id].name;
      const row = document.createElement('article');
      const race = d.solo ? 'На время' : ['Туризм', 'Спорт', 'Эксперт'][d.level];
      const weather = d.track === 9 ? 'Орбита' : d.track === 10 ? 'Юпитер' : climateNames[d.climate];
      const label = document.createElement('div');
      label.textContent = title;
      const detail = document.createElement('small');
      detail.textContent =
        race + ' · ' + weather + ' · ' + (d.tuning ? 'Улучшения ' + d.tuning + '/12' : 'Заводские детали');
      const value = document.createElement('b');
      value.textContent = fmt(d.time);
      label.append(detail);
      row.append(label, value);
      table.append(row);
    }
  }
  draw();
  panel('Личные рекорды', [filters, table, button('К статистике', () => el('stats').onclick())], 'club');
}
