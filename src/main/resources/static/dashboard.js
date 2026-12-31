/*
 * One dashboard form page (country, state, district or city).
 * Each page sets its kind in <body data-kind="...">.
 */
(function () {
  const kind = document.body.dataset.kind;

  const KINDS = {
    country:  { form: 'countryForm',  id: 'countryId', idName: 'countryId',  status: 'countryStatus',  rows: 'countryRows',  api: 'countries', label: 'Country' },
    state:    { form: 'stateForm',    id: 'stateId',   idName: 'stateId',    status: 'stateStatus',    rows: 'stateRows',    api: 'states',    label: 'State' },
    district: { form: 'districtForm', id: 'distId',    idName: 'districtId', status: 'districtStatus', rows: 'districtRows', api: 'districts', label: 'District' },
    city:     { form: 'cityForm',     id: 'citiesId',  idName: 'citiesId',   status: 'cityStatus',     rows: 'cityRows',     api: 'cities',    label: 'City' }
  };

  // Fields that must be filled before the ID is shown (new records only).
  const REQUIRED = {
    country: ['countryName', 'isoCode'],
    state: ['stateName', 'stateCountry'],
    district: ['distName', 'distState'],
    city: ['cityName', 'districtId']
  };

  const info = KINDS[kind];
  const form = document.getElementById(info.form);
  const cache = { country: [], state: [], district: [], city: [] };

  const $ = (id) => document.getElementById(id);

  function setStatus(id, text, ok) {
    const el = $(id);
    el.textContent = text;
    el.className = 'status ' + (ok ? 'ok' : 'err');
  }

  async function request(method, url, data) {
    const res = await fetch(url, {
      method: method,
      headers: data ? { 'Content-Type': 'application/json' } : {},
      body: data ? JSON.stringify(data) : undefined,
      credentials: 'same-origin'
    });
    if (!res.ok) throw new Error('Request failed (' + res.status + ').');
    return res.status === 204 ? null : res.json().catch(() => null);
  }

  // The ID of a record in this page's list.
  function idOf(item) {
    return kind === 'city' ? item.citiesId : item[kind + 'Id'];
  }

  // The ID the next new record will get (the server uses the same rule).
  function nextId() {
    if (kind === 'city') {
      const max = cache.city
        .map((c) => c.citiesId)
        .filter((id) => /^C\d+$/.test(id))
        .reduce((m, id) => Math.max(m, parseInt(id.substring(1), 10)), 0);
      return 'C' + String(max + 1).padStart(3, '0');
    }
    return cache[kind].reduce((m, item) => Math.max(m, item[kind + 'Id']), 0) + 1;
  }

  function clearForm() {
    form.reset();
    form.dataset.editing = '';
    $(info.id).value = '';
  }

  // Table columns, the cells of each row, and how Edit fills the form.
  const VIEW = {
    country: {
      columns: ['Country ID', 'Country name', 'ISO code'],
      cells: (c) => [c.countryId, c.countryName, c.isoCode || ''],
      fill: (c) => {
        $('countryId').value = c.countryId;
        $('countryName').value = c.countryName || '';
        $('isoCode').value = c.isoCode || '';
      }
    },
    state: {
      columns: ['State ID', 'State name', 'Country ID'],
      cells: (s) => [s.stateId, s.stateName, s.countryId],
      fill: (s) => {
        $('stateId').value = s.stateId;
        $('stateName').value = s.stateName || '';
        $('stateCountry').value = s.countryId;
      }
    },
    district: {
      columns: ['District ID', 'District name', 'State ID'],
      cells: (d) => [d.districtId, d.districtName, d.stateId],
      fill: (d) => {
        $('distId').value = d.districtId;
        $('distName').value = d.districtName || '';
        $('distState').value = d.stateId;
      }
    },
    city: {
      columns: ['City ID', 'City name', 'District ID'],
      cells: (c) => [c.citiesId, c.cityName, c.districtId],
      fill: (c) => {
        $('citiesId').value = c.citiesId;
        $('cityName').value = c.cityName || '';
        $('districtId').value = c.districtId;
      }
    }
  };

  // Fill a dropdown with options, keeping the value the user had selected.
  function fillDropdown(selectId, placeholder, items, valueOf, labelOf) {
    const select = $(selectId);
    const current = select.value;
    select.innerHTML = '<option value="">' + placeholder + '</option>' +
      items.map((item) => '<option value="' + valueOf(item) + '">' + labelOf(item) + '</option>').join('');
    select.value = current;
  }

  function fillDropdowns() {
    if (kind === 'state') {
      fillDropdown('stateCountry', 'Select country', cache.country,
        (c) => c.countryId, (c) => c.countryId + ' - ' + c.countryName);
    }
    if (kind === 'district') {
      fillDropdown('distState', 'Select state', cache.state,
        (s) => s.stateId, (s) => s.stateId + ' - ' + s.stateName);
    }
  }

  function button(text, className, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = className;
    b.textContent = text;
    b.addEventListener('click', onClick);
    return b;
  }

  const PAGE_SIZE = 10;
  let page = 1;
  let query = '';

  // While searching, only names that contain the typed letters are shown. Names that start with them come first. An empty search shows all.
  function sortedItems() {
    const items = cache[kind];
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const name = (item) => String(VIEW[kind].cells(item)[1]).toLowerCase();
    const found = items.filter((item) => name(item).includes(q));
    // Names that start with the text come first; the sort keeps the rest in their usual order.
    return found.sort((a, b) => Number(!name(a).startsWith(q)) - Number(!name(b).startsWith(q)));
  }

  $('searchBox').addEventListener('input', () => {
    query = $('searchBox').value;
    page = 1;
    renderRows();
  });

  function renderRows() {
    const box = $(info.rows);
    const all = cache[kind];
    const items = sortedItems();
    box.innerHTML = '';
    box.hidden = !all.length;
    if (!all.length) return;
    if (!items.length) {
      const note = document.createElement('p');
      note.className = 'no-match';
      note.textContent = 'No names start with "' + query.trim() + '".';
      box.appendChild(note);
      return;
    }

    const pages = Math.ceil(items.length / PAGE_SIZE);
    page = Math.min(Math.max(page, 1), pages);
    const shown = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const table = document.createElement('table');
    table.className = 'records';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    VIEW[kind].columns.concat('Actions').forEach((title) => {
      const th = document.createElement('th');
      th.textContent = title;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    shown.forEach((item) => {
      const tr = document.createElement('tr');
      VIEW[kind].cells(item).forEach((value) => {
        const td = document.createElement('td');
        td.textContent = value;
        tr.appendChild(td);
      });

      const actions = document.createElement('td');
      actions.className = 'actions';
      actions.append(
        button('Edit', 'small', () => {
          VIEW[kind].fill(item);
          form.dataset.editing = 'yes';
        }),
        button('Delete', 'small danger', () => removeRecord(idOf(item)))
      );
      tr.appendChild(actions);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    const pager = document.createElement('div');
    pager.className = 'pager';
    const prev = button('‹ Prev', 'small secondary', () => { page -= 1; renderRows(); });
    prev.disabled = page === 1;
    const status = document.createElement('span');
    status.textContent = 'Page ' + page + ' of ' + pages + ' (' + items.length + ' records)';
    const next = button('Next ›', 'small secondary', () => { page += 1; renderRows(); });
    next.disabled = page === pages;
    pager.append(prev, status, next);

    box.append(table, pager);
  }

  // Reload this page's list and the dropdowns. The form fields are not touched.
  async function loadAll() {
    // Each list loads on its own, so one missing endpoint does not empty the dropdowns.
    const failed = [];
    async function fetchList(key) {
      try {
        cache[key] = await request('GET', '/api/' + KINDS[key].api);
      } catch (err) {
        failed.push(key);
        cache[key] = cache[key] || [];
      }
    }
    for (const key of Object.keys(KINDS)) {
      await fetchList(key);
    }

    if (failed.length) {
      setStatus(info.status, 'Could not load ' + failed.join(', ') + '. Restart the app with the latest files.', false);
    }

    fillDropdowns();
    renderRows();
  }

  async function removeRecord(id) {
    if (!confirm('Delete this ' + info.label.toLowerCase() + '?')) return;
    try {
      await request('DELETE', '/api/' + info.api + '/' + encodeURIComponent(id));
      await loadAll();
      setStatus(info.status, info.label + ' deleted.', true);
      if ($(info.id).value == id) clearForm();
    } catch (err) {
      setStatus(info.status, 'Could not delete: ' + err.message + ' Remove linked records first.', false);
    }
  }

  // What is sent when saving. Only an edited record sends its ID; a new one gets the next ID from the server.
  const BUILD = {
    country: (editing) => ({
      countryId: editing ? Number($('countryId').value) : null,
      countryName: $('countryName').value.trim(),
      isoCode: $('isoCode').value.trim()
    }),
    state: (editing) => ({
      stateId: editing ? Number($('stateId').value) : null,
      stateName: $('stateName').value.trim(),
      countryId: Number($('stateCountry').value)
    }),
    district: (editing) => ({
      districtId: editing ? Number($('distId').value) : null,
      districtName: $('distName').value.trim(),
      stateId: Number($('distState').value)
    }),
    city: (editing) => ({
      citiesId: editing ? $('citiesId').value.trim() : null,
      cityName: $('cityName').value.trim(),
      districtId: Number($('districtId').value)
    })
  };

  async function saveRecord() {
    const editing = form.dataset.editing === 'yes';
    if (!editing) page = Infinity;
    try {
      const saved = await request('POST', '/api/' + info.api, BUILD[kind](editing));
      await loadAll();
      form.reset();
      form.dataset.editing = '';
      const newId = saved ? saved[info.idName] : '';
      $(info.id).value = newId;
      setStatus(info.status, info.label + (editing ? ' updated' : ' saved') + ' with ID ' + newId + '.', true);
    } catch (err) {
      setStatus(info.status, 'Could not save: ' + err.message + ' Check the values, and that linked records exist.', false);
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    saveRecord();
  });

  // "Clear form" button
  const cancel = button('Clear form', 'secondary', clearForm);
  form.insertBefore(cancel, form.querySelector('.status'));

  // The ID is filled in only after all the details of the record are entered (new records only).
  function refreshIdPreview() {
    if (form.dataset.editing === 'yes') return;
    const complete = REQUIRED[kind].every((fieldId) => $(fieldId).value.trim() !== '');
    $(info.id).value = complete ? nextId() : '';
  }
  form.addEventListener('input', refreshIdPreview);
  form.addEventListener('change', refreshIdPreview);

  loadAll();
})();
