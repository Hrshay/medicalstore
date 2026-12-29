/*
 * Dashboard forms: countries, states and cities.
 */
(function () {
  function setStatus(id, text, ok) {
    const el = document.getElementById(id);
    el.textContent = text;
    el.className = 'status ' + (ok ? 'ok' : 'err');
  }

  async function postJson(url, data) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'same-origin'
    });
    if (!res.ok) throw new Error('Save failed (' + res.status + '). Check the values, and that linked records exist.');
    return res.json();
  }

  async function loadCountriesIntoDropdown() {
    const res = await fetch('/api/countries', { credentials: 'same-origin' });
    if (!res.ok) return;
    const list = await res.json();
    const select = document.getElementById('stateCountry');
    select.innerHTML = '<option value="">Select country</option>' +
      list.map((c) => '<option value="' + c.countryId + '">' + c.countryId + ' - ' + c.countryName + '</option>').join('');
  }

  document.getElementById('countryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await postJson('/api/countries', {
        countryId: Number(document.getElementById('countryId').value),
        countryName: document.getElementById('countryName').value.trim(),
        isoCode: document.getElementById('isoCode').value.trim()
      });
      setStatus('countryStatus', 'Country saved.', true);
      e.target.reset();
      loadCountriesIntoDropdown();
    } catch (err) {
      setStatus('countryStatus', err.message, false);
    }
  });

  document.getElementById('stateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await postJson('/api/states', {
        stateId: Number(document.getElementById('stateId').value),
        stateName: document.getElementById('stateName').value.trim(),
        countryId: Number(document.getElementById('stateCountry').value)
      });
      setStatus('stateStatus', 'State saved.', true);
      e.target.reset();
    } catch (err) {
      setStatus('stateStatus', err.message, false);
    }
  });

  document.getElementById('cityForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await postJson('/api/cities', {
        citiesId: document.getElementById('citiesId').value.trim(),
        cityName: document.getElementById('cityName').value.trim(),
        districtId: Number(document.getElementById('districtId').value)
      });
      setStatus('cityStatus', 'City saved.', true);
      e.target.reset();
    } catch (err) {
      setStatus('cityStatus', err.message, false);
    }
  });

  loadCountriesIntoDropdown();
})();
