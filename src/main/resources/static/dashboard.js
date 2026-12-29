/*
 * Dashboard forms and lists: countries, states and cities (create, read, update, delete).
 */
(function () {
  const cache = { country: [], state: [], city: [] };

  const KINDS = {
    country: { form: 'countryForm', id: 'countryId', idName: 'countryId', status: 'countryStatus', rows: 'countryRows', api: 'countries', label: 'Country' },
    state:   { form: 'stateForm',   id: 'stateId',   idName: 'stateId',   status: 'stateStatus',   rows: 'stateRows',   api: 'states',    label: 'State' },
    city:    { form: 'cityForm',    id: 'citiesId',  idName: 'citiesId',  status: 'cityStatus',    rows: 'cityRows',    api: 'cities',    label: 'City' }
  };

  function setStatus(id, text, ok) {
    const el = document.getElementById(id);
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

  // The ID the next new record will get (the server uses the same rule).
  function nextIdFor(kind) {
    if (kind === 'city') {
      const max = cache.city
        .map((c) => c.citiesId)
        .filter((id) => /^C\d+$/.test(id))
        .reduce((m, id) => Math.max(m, parseInt(id.substring(1), 10)), 0);
      return 'C' + String(max + 1).padStart(3, '0');
    }
    const list = cache[kind];
    const idKey = kind + 'Id';
    const max = list.reduce((m, item) => Math.max(m, item[idKey]), 0);
    return max + 1;
  }

  // Show the next ID in the field, and make sure the form is in "add" mode.
  function clearForm(kind) {
    const info = KINDS[kind];
    const form = document.getElementById(info.form);
    form.reset();
    form.dataset.editing = '';
    document.getElementById(info.id).value = '';
  }

  function renderRows(kind, textFor, onEdit, onDelete) {
    const info = KINDS[kind];
    const box = document.getElementById(info.rows);
    const items = cache[kind];
    box.innerHTML = '';
    box.hidden = !items.length;
    if (!items.length) return;

    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'row-item';

      const label = document.createElement('span');
      label.textContent = textFor(item);

      const edit = document.createElement('button');
      edit.type = 'button';
      edit.className = 'small';
      edit.textContent = 'Edit';
      edit.addEventListener('click', () => onEdit(item));

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'small danger';
      del.textContent = 'Delete';
      del.addEventListener('click', () => onDelete(item));

      row.append(label, edit, del);
      box.appendChild(row);
    });
  }

  function refreshDropdown() {
    const select = document.getElementById('stateCountry');
    const current = select.value;
    select.innerHTML = '<option value="">Select country</option>' +
      cache.country.map((c) => '<option value="' + c.countryId + '">' + c.countryId + ' - ' + c.countryName + '</option>').join('');
    select.value = current;
  }

  // Reload all three lists and the country dropdown. The form fields are not touched.
  async function loadAll() {
    try {
      cache.country = await request('GET', '/api/countries');
      cache.state = await request('GET', '/api/states');
      cache.city = await request('GET', '/api/cities');
    } catch (err) {
      setStatus('countryStatus', 'Could not load records: ' + err.message, false);
      return;
    }

    refreshDropdown();

    renderRows('country',
      (c) => c.countryId + ' - ' + c.countryName + (c.isoCode ? ' (' + c.isoCode + ')' : ''),
      (c) => {
        const form = document.getElementById('countryForm');
        document.getElementById('countryId').value = c.countryId;
        document.getElementById('countryName').value = c.countryName || '';
        document.getElementById('isoCode').value = c.isoCode || '';
        form.dataset.editing = 'yes';
      },
      (c) => removeRecord('country', c.countryId, 'Delete this country? Its states may block the delete.'));

    renderRows('state',
      (s) => s.stateId + ' - ' + s.stateName + ' (country ' + s.countryId + ')',
      (s) => {
        const form = document.getElementById('stateForm');
        document.getElementById('stateId').value = s.stateId;
        document.getElementById('stateName').value = s.stateName || '';
        document.getElementById('stateCountry').value = s.countryId;
        form.dataset.editing = 'yes';
      },
      (s) => removeRecord('state', s.stateId, 'Delete this state?'));

    renderRows('city',
      (c) => c.citiesId + ' - ' + c.cityName + ' (district ' + c.districtId + ')',
      (c) => {
        const form = document.getElementById('cityForm');
        document.getElementById('citiesId').value = c.citiesId;
        document.getElementById('cityName').value = c.cityName || '';
        document.getElementById('districtId').value = c.districtId;
        form.dataset.editing = 'yes';
      },
      (c) => removeRecord('city', c.citiesId, 'Delete this city?'));
  }

  async function removeRecord(kind, id, question) {
    const info = KINDS[kind];
    if (!confirm(question)) return;
    try {
      await request('DELETE', '/api/' + info.api + '/' + encodeURIComponent(id));
      await loadAll();
      setStatus(info.status, info.label + ' deleted.', true);
      if (document.getElementById(info.id).value == id) clearForm(kind);
    } catch (err) {
      setStatus(info.status, 'Could not delete. Remove linked records first (for example, states that use this country).', false);
    }
  }

  // Save a record. Only an edited record sends its ID; a new one gets the next ID from the server.
  async function saveRecord(kind, build) {
    const info = KINDS[kind];
    const form = document.getElementById(info.form);
    const editing = form.dataset.editing === 'yes';
    try {
      const saved = await request('POST', '/api/' + info.api, build(editing));
      await loadAll();
      form.reset();
      form.dataset.editing = '';
      const newId = saved ? saved[info.idName] : '';
      document.getElementById(info.id).value = newId;
      setStatus(info.status, info.label + (editing ? ' updated' : ' saved') + ' with ID ' + newId + '.', true);
    } catch (err) {
      setStatus(info.status, 'Could not save. Check the values, and that linked records exist.', false);
    }
  }

  document.getElementById('countryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveRecord('country', (editing) => ({
      countryId: editing ? Number(document.getElementById('countryId').value) : null,
      countryName: document.getElementById('countryName').value.trim(),
      isoCode: document.getElementById('isoCode').value.trim()
    }));
  });

  document.getElementById('stateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveRecord('state', (editing) => ({
      stateId: editing ? Number(document.getElementById('stateId').value) : null,
      stateName: document.getElementById('stateName').value.trim(),
      countryId: Number(document.getElementById('stateCountry').value)
    }));
  });

  document.getElementById('cityForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveRecord('city', (editing) => ({
      citiesId: editing ? document.getElementById('citiesId').value.trim() : null,
      cityName: document.getElementById('cityName').value.trim(),
      districtId: Number(document.getElementById('districtId').value)
    }));
  });

  // "Clear form" button on each form
  Object.keys(KINDS).forEach((kind) => {
    const form = document.getElementById(KINDS[kind].form);
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'secondary';
    cancel.textContent = 'Clear form';
    cancel.addEventListener('click', () => clearForm(kind));
    form.insertBefore(cancel, form.querySelector('.status'));
  });

  // The ID is filled in only after all the details of the record are entered (new records only).
  const REQUIRED = {
    country: ['countryName', 'isoCode'],
    state: ['stateName', 'stateCountry'],
    city: ['cityName', 'districtId']
  };

  function refreshIdPreview(kind) {
    const form = document.getElementById(KINDS[kind].form);
    if (form.dataset.editing === 'yes') return;
    const complete = REQUIRED[kind].every((fieldId) =>
      document.getElementById(fieldId).value.trim() !== '');
    document.getElementById(KINDS[kind].id).value = complete ? nextIdFor(kind) : '';
  }

  Object.keys(KINDS).forEach((kind) => {
    const form = document.getElementById(KINDS[kind].form);
    form.addEventListener('input', () => refreshIdPreview(kind));
    form.addEventListener('change', () => refreshIdPreview(kind));
  });

  // Start: load the lists. The ID fields stay empty until a name is typed.
  loadAll();
})();
