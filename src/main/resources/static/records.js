/*
 * Record pages: enterprise types, companies, company addresses, bank accounts, manufacturers, roles.
 * Each page sets its kind in <body data-kind="...">. The form and table are built from CONFIG.
 */
(function () {
  const kind = document.body.dataset.kind;
  const PAGE_SIZE = 10;

  // Lists used by dropdowns (and labels) across the pages.
  const SOURCES = {
    enterpriseType: { api: 'enterprise-types', idKey: 'enterpriseTypeId', label: (x) => x.enterpriceType },
    company: { api: 'companies', idKey: 'companyId', label: (x) => x.companyName },
    city: { api: 'cities', idKey: 'citiesId', label: (x) => x.citiesId + ' - ' + x.cityName }
  };

  const CONFIG = {
    enterpriseType: {
      title: 'Enterprise type', api: 'enterprise-types', idKey: 'enterpriseTypeId', nameKey: 'enterpriceType',
      columns: ['enterpriseTypeId', 'enterpriceType', 'isActive'],
      fields: [
        { key: 'enterpriceType', label: 'Type name', type: 'text', required: true, full: true },
        { key: 'isActive', label: 'Active', type: 'checkbox' }
      ]
    },
    company: {
      title: 'Company', api: 'companies', idKey: 'companyId', nameKey: 'companyName',
      columns: ['companyId', 'companyName', 'contactNumber', 'enterpriseTypeId'],
      fields: [
        { key: 'companyName', label: 'Company name', type: 'text', required: true },
        { key: 'companyTradename', label: 'Trade name', type: 'text' },
        { key: 'enterpriseTypeId', label: 'Enterprise type', type: 'select', source: 'enterpriseType', required: true, number: true },
        { key: 'companyOwner', label: 'Owner name', type: 'text' },
        { key: 'authorizedSignatoryName', label: 'Authorized signatory', type: 'text' },
        { key: 'contactNumber', label: 'Contact number', type: 'tel', maxlength: 15 },
        { key: 'alternateContact', label: 'Alternate contact', type: 'tel', maxlength: 15 },
        { key: 'ownerContact', label: 'Owner contact', type: 'tel', maxlength: 15 },
        { key: 'ownerAlternateContact', label: 'Owner alternate contact', type: 'tel', maxlength: 15 },
        { key: 'emailId', label: 'Email', type: 'email' },
        { key: 'website', label: 'Website', type: 'text' },
        { key: 'gstin', label: 'GSTIN', type: 'text', maxlength: 15 },
        { key: 'panNumber', label: 'PAN number', type: 'text' },
        { key: 'companyCin', label: 'CIN', type: 'text', maxlength: 20 },
        { key: 'udyamRegistrationNo', label: 'Udyam registration no.', type: 'text' },
        { key: 'manufacturingLicenseNo', label: 'Manufacturing license no.', type: 'text', maxlength: 30 },
        { key: 'drugLicenseExpiryDate', label: 'Drug license expiry', type: 'date' },
        { key: 'companyStartDate', label: 'Start date', type: 'date' },
        { key: 'companyEndDate', label: 'End date', type: 'date' }
      ]
    },
    companyAddress: {
      title: 'Company address', api: 'company-addresses', idKey: 'addressId', nameKey: 'addressLine1',
      columns: ['addressId', 'companyId', 'addressType', 'addressLine1', 'citiesId', 'pincode'],
      fields: [
        { key: 'companyId', label: 'Company', type: 'select', source: 'company', required: true, number: true },
        { key: 'addressType', label: 'Address type', type: 'select', required: true,
          options: ['CORRESPONDENCE', 'FACTORY', 'REGISTERED'] },
        { key: 'addressLine1', label: 'Address line 1', type: 'text', required: true, full: true },
        { key: 'addressLine2', label: 'Address line 2', type: 'text', full: true },
        { key: 'citiesId', label: 'City', type: 'select', source: 'city', required: true },
        { key: 'pincode', label: 'Pincode', type: 'text', required: true, maxlength: 6 }
      ]
    },
    bankAccount: {
      title: 'Bank account', api: 'bank-accounts', idKey: 'bankAccountId', nameKey: 'bankAccountName',
      columns: ['bankAccountId', 'companyId', 'bankAccountName', 'bankName', 'bankAccountNumber', 'isActive'],
      fields: [
        { key: 'companyId', label: 'Company', type: 'select', source: 'company', required: true, number: true },
        { key: 'bankAccountName', label: 'Account holder name', type: 'text', required: true },
        { key: 'bankName', label: 'Bank name', type: 'text', required: true },
        { key: 'bankAccountNumber', label: 'Account number', type: 'text', required: true, maxlength: 18 },
        { key: 'ifscCode', label: 'IFSC code', type: 'text', required: true, maxlength: 11 },
        { key: 'branchName', label: 'Branch name', type: 'text' },
        { key: 'isActive', label: 'Active', type: 'checkbox' }
      ]
    },
    manufacturer: {
      title: 'Manufacturer', api: 'manufacturers', idKey: 'manufacturerId', nameKey: 'manufacturerName',
      columns: ['manufacturerId', 'manufacturerName', 'manufacturerCode', 'contactNumber', 'isActive'],
      fields: [
        { key: 'manufacturerName', label: 'Manufacturer name', type: 'text', required: true },
        { key: 'manufacturerCode', label: 'Manufacturer code', type: 'text', maxlength: 50 },
        { key: 'contactPerson', label: 'Contact person', type: 'text' },
        { key: 'contactNumber', label: 'Contact number', type: 'tel', maxlength: 15 },
        { key: 'alternateContact', label: 'Alternate contact', type: 'tel', maxlength: 15 },
        { key: 'emailId', label: 'Email', type: 'email' },
        { key: 'website', label: 'Website', type: 'text' },
        { key: 'gstin', label: 'GSTIN', type: 'text', maxlength: 15 },
        { key: 'address', label: 'Address', type: 'textarea', full: true },
        { key: 'isActive', label: 'Active', type: 'checkbox' }
      ]
    },
    role: {
      title: 'Role', api: 'roles', idKey: 'roleId', nameKey: 'roleName',
      columns: ['roleId', 'roleName', 'isActive'],
      fields: [
        { key: 'roleName', label: 'Role name', type: 'text', required: true, full: true },
        { key: 'isActive', label: 'Active', type: 'checkbox' }
      ]
    }
  };

  const cfg = CONFIG[kind];
  const lists = {};          // own list and dropdown lists, by name
  let query = '';
  let page = 1;

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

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

  function setStatus(text, ok) {
    const box = $('recStatus');
    box.textContent = text;
    box.className = 'status ' + (ok ? 'ok' : 'err');
  }

  // ----- Build the page -----
  const root = $('recordApp');
  const form = el('form', 'rec-form');
  form.id = 'recForm';
  form.noValidate = false;
  form.append(el('h2', '', cfg.title));

  const hidden = el('input');
  hidden.type = 'hidden';
  hidden.id = 'recId';
  form.append(hidden);

  cfg.fields.forEach((f) => {
    const wrap = el('div', 'rec-field' + (f.full ? ' full' : '') + (f.type === 'checkbox' ? ' check' : ''));
    const label = el('label', '', f.label + (f.required ? ' *' : ''));
    label.htmlFor = 'f-' + f.key;
    let input;
    if (f.type === 'select') {
      input = el('select');
      input.required = !!f.required;
    } else if (f.type === 'textarea') {
      input = el('textarea');
      input.rows = 3;
    } else {
      input = el('input');
      input.type = f.type;
      if (f.maxlength) input.maxLength = f.maxlength;
      input.required = !!f.required;
    }
    input.id = 'f-' + f.key;
    input.name = f.key;
    if (f.type === 'checkbox') {
      wrap.append(input, label);
    } else {
      wrap.append(label, input);
    }
    form.append(wrap);
  });

  const actions = el('div', 'rec-actions');
  const save = el('button', '', 'Save');
  save.type = 'submit';
  const clear = el('button', 'secondary', 'Clear form');
  clear.type = 'button';
  actions.append(save, clear);
  form.append(actions);
  form.append(el('div', 'status', ''));
  form.lastChild.id = 'recStatus';

  const search = el('input');
  search.type = 'search';
  search.id = 'recSearch';
  search.placeholder = 'Search by ' + (cfg.fields.find((f) => f.key === cfg.nameKey) || { label: 'name' }).label.toLowerCase() + '...';

  const rows = el('div', 'rows');
  rows.id = 'recRows';

  const column = el('div', 'dash-col');
  column.append(form, search, rows);
  root.append(column);

  // ----- Dropdowns and labels -----
  function sourceNames() {
    return [...new Set(cfg.fields.filter((f) => f.source).map((f) => f.source))];
  }

  function fillSelects() {
    cfg.fields.forEach((f) => {
      if (f.type !== 'select') return;
      const select = $('f-' + f.key);
      const current = select.value;
      let items;
      let value;
      let text;
      if (f.options) {
        items = f.options.map((o) => ({ value: o, text: o }));
      } else {
        const src = SOURCES[f.source];
        items = (lists[f.source] || []).map((x) => ({ value: x[src.idKey], text: src.label(x) }));
      }
      select.innerHTML = '<option value="">Select ' + f.label.toLowerCase() + '</option>' +
        items.map((i) => '<option value="' + i.value + '">' + i.text + '</option>').join('');
      select.value = current;
    });
  }

  function labelFor(f, value) {
    if (f.source) {
      const src = SOURCES[f.source];
      const found = (lists[f.source] || []).find((x) => String(x[src.idKey]) === String(value));
      return found ? src.label(found) : String(value ?? '');
    }
    return value === true ? 'Yes' : value === false ? 'No' : String(value ?? '');
  }

  // ----- Form -----
  function clearForm() {
    form.reset();
    $('recId').value = '';
    form.dataset.editing = '';
    cfg.fields.forEach((f) => {
      if (f.type === 'checkbox') $('f-' + f.key).checked = true;
    });
    setStatus('', true);
  }

  function readForm(editing) {
    const body = {};
    if (editing) body[cfg.idKey] = Number($('recId').value);
    cfg.fields.forEach((f) => {
      const input = $('f-' + f.key);
      if (f.type === 'checkbox') {
        body[f.key] = input.checked;
      } else {
        const text = input.value.trim();
        body[f.key] = text === '' ? null : (f.number ? Number(text) : text);
      }
    });
    return body;
  }

  function fillForm(item) {
    $('recId').value = item[cfg.idKey];
    cfg.fields.forEach((f) => {
      const input = $('f-' + f.key);
      if (f.type === 'checkbox') input.checked = !!item[f.key];
      else input.value = item[f.key] ?? '';
    });
    form.dataset.editing = 'yes';
    setStatus('Editing ' + cfg.title.toLowerCase() + ' ' + item[cfg.idKey] + '.', true);
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const editing = form.dataset.editing === 'yes';
    if (!editing) page = Infinity;
    try {
      const saved = await request('POST', '/api/' + cfg.api, readForm(editing));
      await loadAll();
      const newId = saved ? saved[cfg.idKey] : '';
      clearForm();
      setStatus(cfg.title + (editing ? ' updated' : ' saved') + ' with ID ' + newId + '.', true);
    } catch (err) {
      setStatus('Could not save: ' + err.message + ' Check the values, and that linked records exist.', false);
    }
  });

  clear.addEventListener('click', clearForm);

  // ----- Table -----
  function button(text, cls, onClick) {
    const b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }

  function matchesFirst(items) {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const name = (x) => String(x[cfg.nameKey] ?? '').toLowerCase();
    const found = items.filter((x) => name(x).includes(q));
    return found.sort((a, b) => Number(!name(a).startsWith(q)) - Number(!name(b).startsWith(q)));
  }

  function renderRows() {
    const all = lists[kind] || [];
    const items = matchesFirst(all);
    rows.innerHTML = '';
    rows.hidden = !all.length;
    if (!all.length) return;
    if (!items.length) {
      rows.append(el('p', 'no-match', 'No names match "' + query.trim() + '".'));
      return;
    }

    const pages = Math.ceil(items.length / PAGE_SIZE);
    page = Math.min(Math.max(page, 1), pages);
    const shown = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const table = el('table', 'records');
    const head = el('tr');
    cfg.columns.concat('actions').forEach((key) => {
      const field = cfg.fields.find((f) => f.key === key);
      const title = key === 'actions' ? 'Actions' : field ? field.label : 'ID';
      head.append(el('th', '', title));
    });
    table.append(el('thead'));
    table.querySelector('thead').append(head);

    const body = el('tbody');
    shown.forEach((item) => {
      const tr = el('tr');
      cfg.columns.forEach((key) => {
        const field = cfg.fields.find((f) => f.key === key);
        const value = field ? labelFor(field, item[key]) : String(item[key] ?? '');
        tr.append(el('td', '', value));
      });
      const actions = el('td', 'actions');
      actions.append(
        button('Edit', 'small', () => fillForm(item)),
        button('Delete', 'small danger', () => removeRecord(item[cfg.idKey]))
      );
      tr.append(actions);
      body.append(tr);
    });
    table.append(body);

    const pager = el('div', 'pager');
    const prev = button('‹ Prev', 'small secondary', () => { page -= 1; renderRows(); });
    prev.disabled = page === 1;
    const info = el('span', '', 'Page ' + page + ' of ' + pages + ' (' + items.length + ' records)');
    const next = button('Next ›', 'small secondary', () => { page += 1; renderRows(); });
    next.disabled = page === pages;
    pager.append(prev, info, next);

    rows.append(table, pager);
  }

  search.addEventListener('input', () => {
    query = search.value;
    page = 1;
    renderRows();
  });

  async function removeRecord(id) {
    if (!confirm('Delete this ' + cfg.title.toLowerCase() + '?')) return;
    try {
      await request('DELETE', '/api/' + cfg.api + '/' + encodeURIComponent(id));
      await loadAll();
      setStatus(cfg.title + ' deleted.', true);
      if ($('recId').value == id) clearForm();
    } catch (err) {
      setStatus('Could not delete: ' + err.message + ' Remove linked records first.', false);
    }
  }

  // ----- Load -----
  async function loadAll() {
    const failed = [];
    const names = [...new Set([kind, ...sourceNames()])];
    for (const name of names) {
      const api = name === kind ? cfg.api : SOURCES[name].api;
      try {
        lists[name] = await request('GET', '/api/' + api);
      } catch (err) {
        failed.push(name);
        lists[name] = lists[name] || [];
      }
    }
    if (failed.length) setStatus('Could not load ' + failed.join(', ') + '. Restart the app with the latest files.', false);
    fillSelects();
    renderRows();
  }

  clearForm();
  loadAll();
})();
