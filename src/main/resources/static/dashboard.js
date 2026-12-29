/*
 * Dashboard forms and lists: countries, states and cities (create, read, update, delete).
 */
(function () {
  const cache = { countries: [], states: [], cities: [] };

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

  // Put the form back to "add" mode: the ID can be typed again.
  function resetForm(form, idId) {
    form.reset();
    form.dataset.editing = '';
  }

  function renderRows(containerId, items, textFor, onEdit, onDelete) {
    const box = document.getElementById(containerId);
    box.innerHTML = '';
    if (!items.length) {
      box.textContent = 'No records yet.';
      return;
    }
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
      cache.countries.map((c) => '<option value="' + c.countryId + '">' + c.countryId + ' - ' + c.countryName + '</option>').join('');
    select.value = current;
  }

  async function loadAll() {
    try {
      cache.countries = await request('GET', '/api/countries');
      cache.states = await request('GET', '/api/states');
      cache.cities = await request('GET', '/api/cities');
    } catch (err) {
      setStatus('countryStatus', 'Could not load records: ' + err.message, false);
      return;
    }

    refreshDropdown();

    renderRows('countryRows', cache.countries,
      (c) => c.countryId + ' - ' + c.countryName + (c.isoCode ? ' (' + c.isoCode + ')' : ''),
      (c) => {
        const f = document.getElementById('countryForm');
        document.getElementById('countryId').value = c.countryId;
        document.getElementById('countryId').readOnly = true;
        document.getElementById('countryName').value = c.countryName || '';
        document.getElementById('isoCode').value = c.isoCode || '';
        f.dataset.editing = 'yes';
      },
      (c) => removeRecord('countries', c.countryId, 'countryStatus', 'countryForm', 'countryId',
        'Delete this country? Its states may block the delete.'));

    renderRows('stateRows', cache.states,
      (s) => s.stateId + ' - ' + s.stateName + ' (country ' + s.countryId + ')',
      (s) => {
        const f = document.getElementById('stateForm');
        document.getElementById('stateId').value = s.stateId;
        document.getElementById('stateId').readOnly = true;
        document.getElementById('stateName').value = s.stateName || '';
        document.getElementById('stateCountry').value = s.countryId;
        f.dataset.editing = 'yes';
      },
      (s) => removeRecord('states', s.stateId, 'stateStatus', 'stateForm', 'stateId',
        'Delete this state?'));

    renderRows('cityRows', cache.cities,
      (c) => c.citiesId + ' - ' + c.cityName + ' (district ' + c.districtId + ')',
      (c) => {
        const f = document.getElementById('cityForm');
        document.getElementById('citiesId').value = c.citiesId;
        document.getElementById('citiesId').readOnly = true;
        document.getElementById('cityName').value = c.cityName || '';
        document.getElementById('districtId').value = c.districtId;
        f.dataset.editing = 'yes';
      },
      (c) => removeRecord('cities', c.citiesId, 'cityStatus', 'cityForm', 'citiesId',
        'Delete this city?'));
  }

  async function removeRecord(kind, id, statusId, formId, idId, question) {
    if (!confirm(question)) return;
    try {
      await request('DELETE', '/api/' + kind + '/' + encodeURIComponent(id));
      setStatus(statusId, 'Deleted.', true);
      if (document.getElementById(idId).value == id) resetForm(document.getElementById(formId), idId);
      loadAll();
    } catch (err) {
      setStatus(statusId, 'Could not delete. Remove linked records first (for example, states that use this country).', false);
    }
  }

  async function saveForm(formId, idId, kind, statusId, build, okText) {
    const form = document.getElementById(formId);
    try {
      await request('POST', '/api/' + kind, build());
      setStatus(statusId, okText, true);
      resetForm(form, idId);
      loadAll();
    } catch (err) {
      setStatus(statusId, 'Could not save. Check the values, and that linked records exist.', false);
    }
  }

  document.getElementById('countryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveForm('countryForm', 'countryId', 'countries', 'countryStatus', () => ({
      countryId: document.getElementById('countryId').value ? Number(document.getElementById('countryId').value) : null,
      countryName: document.getElementById('countryName').value.trim(),
      isoCode: document.getElementById('isoCode').value.trim()
    }), 'Country saved.');
  });

  document.getElementById('stateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveForm('stateForm', 'stateId', 'states', 'stateStatus', () => ({
      stateId: document.getElementById('stateId').value ? Number(document.getElementById('stateId').value) : null,
      stateName: document.getElementById('stateName').value.trim(),
      countryId: Number(document.getElementById('stateCountry').value)
    }), 'State saved.');
  });

  document.getElementById('cityForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveForm('cityForm', 'citiesId', 'cities', 'cityStatus', () => ({
      citiesId: document.getElementById('citiesId').value.trim() || null,
      cityName: document.getElementById('cityName').value.trim(),
      districtId: Number(document.getElementById('districtId').value)
    }), 'City saved.');
  });

  ['countryForm', 'stateForm', 'cityForm'].forEach((formId) => {
    const form = document.getElementById(formId);
    const idId = { countryForm: 'countryId', stateForm: 'stateId', cityForm: 'citiesId' }[formId];
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'secondary';
    cancel.textContent = 'Clear form';
    cancel.addEventListener('click', () => resetForm(form, idId));
    form.insertBefore(cancel, form.querySelector('.status'));
  });

  loadAll();
})();
