const STORAGE_KEY = 'ceneit_oncology_manual_v1';

const DEFAULT_DRUGS = [
  {
    id: 'irinotecan',
    name: 'Irinotecán',
    source: 'Manual CENEIT / Esquema FOLFIRI',
    standardDose: 180,
    editable: true,
    maxCapMg: null,
    compatibleDiluent: 'Dextrosa 5% (preferente) o Cloruro de Sodio 0.9%',
    incompatibleDiluent: 'Soluciones alcalinas (pH > 8) o mezclas con otros citotóxicos en misma bolsa',
    volume: '250 – 500 mL',
    infusionTime: '90 minutos IV',
    photosensitive: true,
    notes: 'Premedicar con atropina 0.25–1 mg SC/IV si aparece síndrome colinérgico agudo. Proteger de la luz durante infusión.',
    flags: { hepaticRisk: true, renalRisk: false, cardiacRisk: false, platinum: false }
  },
  {
    id: 'oxaliplatino',
    name: 'Oxaliplatino',
    source: 'Manual CENEIT / Esquema FOLFOX',
    standardDose: 85,
    editable: true,
    maxCapMg: null,
    compatibleDiluent: 'EXCLUSIVAMENTE Dextrosa 5% en agua',
    incompatibleDiluent: 'INCOMPATIBLE con Cloruro de Sodio 0.9% y soluciones con cloruros (precipitación)',
    volume: '250 – 500 mL',
    infusionTime: '120 minutos IV',
    photosensitive: false,
    notes: 'Nunca emplear agujas o equipos con aluminio. Lavar vía con Dextrosa 5% antes y después de la infusión.',
    flags: { hepaticRisk: false, renalRisk: true, cardiacRisk: false, platinum: true }
  },
  {
    id: 'paclitaxel',
    name: 'Paclitaxel',
    source: 'Manual CENEIT / Guía NCCN',
    standardDose: 175,
    editable: true,
    maxCapMg: null,
    compatibleDiluent: 'Cloruro de Sodio 0.9% o Dextrosa 5% en frasco libre de PVC',
    incompatibleDiluent: 'Bolsas y equipos de infusión con PVC (lixiviación de plastificante DEHP)',
    volume: '250 – 500 mL',
    infusionTime: '3 horas IV con filtro en línea de 0.22 micras',
    photosensitive: false,
    notes: 'Obligatoria premedicación con dexametasona, difenhidramina y antagonista H2 30–60 min previos.',
    flags: { hepaticRisk: true, renalRisk: false, cardiacRisk: true, platinum: false }
  },
  {
    id: 'carboplatino',
    name: 'Carboplatino',
    source: 'Manual CENEIT / Protocolo Estándar',
    standardDose: 300,
    editable: true,
    maxCapMg: 800,
    compatibleDiluent: 'Dextrosa 5% (preferente por mayor estabilidad) o Cloruro de Sodio 0.9%',
    incompatibleDiluent: 'Materiales con componentes de aluminio (formación de precipitado negro)',
    volume: '250 mL',
    infusionTime: '30 – 60 minutos IV',
    photosensitive: true,
    notes: 'Si se dosifica por fórmula de Calvert (AUC × [TFG + 25]), verificar depuración de creatinina y tope máximo.',
    flags: { hepaticRisk: false, renalRisk: true, cardiacRisk: false, platinum: true }
  },
  {
    id: 'fluorouracilo',
    name: '5-Fluorouracilo (5-FU Infusión)',
    source: 'Manual CENEIT / FOLFOX-FOLFIRI',
    standardDose: 2400,
    editable: true,
    maxCapMg: null,
    compatibleDiluent: 'Cloruro de Sodio 0.9% o Dextrosa 5%',
    incompatibleDiluent: 'Antraciclinas, diazepam, citarabina o droperidol en la misma línea',
    volume: '250 – 500 mL (o bomba elastomérica)',
    infusionTime: 'Infusión continua de 46 horas IV',
    photosensitive: true,
    notes: 'Precedido habitualmente por bolo IV de 400 mg/m² y ácido folínico (Leucovorina) en paralelo en Y.',
    flags: { hepaticRisk: true, renalRisk: false, cardiacRisk: true, platinum: false }
  },
  {
    id: 'cisplatino',
    name: 'Cisplatino',
    source: 'Manual CENEIT / Protocolo Alta Hidratación',
    standardDose: 75,
    editable: false,
    maxCapMg: null,
    compatibleDiluent: 'Cloruro de Sodio 0.9% (requiere ion cloruro para estabilidad)',
    incompatibleDiluent: 'Dextrosa 5% pura sin cloruro de sodio, bicarbonato de sodio y equipos con aluminio',
    volume: '500 – 1000 mL',
    infusionTime: '60 – 120 minutos IV con pre y post-hidratación',
    photosensitive: true,
    notes: 'Requiere hidratación vigorosa con NaCl 0.9% + manitol/potasio/magnesio para nefroprotección.',
    flags: { hepaticRisk: false, renalRisk: true, cardiacRisk: true, platinum: true }
  },
  {
    id: 'gemcitabina',
    name: 'Gemcitabina',
    source: 'Manual CENEIT / Guía Farmacológica',
    standardDose: 1000,
    editable: false,
    maxCapMg: null,
    compatibleDiluent: 'Cloruro de Sodio 0.9% sin conservadores',
    incompatibleDiluent: 'Concentraciones finales superiores a 40 mg/mL (riesgo de precipitación)',
    volume: '250 mL',
    infusionTime: '30 minutos IV estrictos (prolongar >60 min aumenta toxicidad hematológica)',
    photosensitive: false,
    notes: 'No refrigerar la solución reconstituida debido al riesgo de cristalización.',
    flags: { hepaticRisk: true, renalRisk: true, cardiacRisk: false, platinum: false }
  },
  {
    id: 'doxorrubicina',
    name: 'Doxorrubicina',
    source: 'Manual CENEIT / Antraciclinas',
    standardDose: 60,
    editable: false,
    maxCapMg: 140,
    compatibleDiluent: 'Cloruro de Sodio 0.9% o Dextrosa 5%',
    incompatibleDiluent: 'Heparina, dexametasona, fluorouracilo y soluciones alcalinas',
    volume: '100 – 250 mL',
    infusionTime: '15 – 30 minutos IV por vía central o periférica permeable',
    photosensitive: true,
    notes: 'Fármaco vesicante. Vigilar dosis acumulada de por vida (≤ 450–550 mg/m²) por cardiotoxicidad.',
    flags: { hepaticRisk: true, renalRisk: false, cardiacRisk: true, platinum: false }
  }
];

const REGIMENS = {
  FOLFOX: ['oxaliplatino', 'fluorouracilo'],
  FOLFIRI: ['irinotecan', 'fluorouracilo']
};

const state = {
  weight: 70,
  height: 170,
  conditions: new Set(),
  drugs: [],
  selectedIds: ['oxaliplatino'],
  adjustments: {},
  unlockedIds: new Set(),
  searchQuery: ''
};

function loadDrugs() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn('No se pudo leer localStorage, cargando manual por defecto.', error);
  }
  return [...DEFAULT_DRUGS];
}

function saveDrugs() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.drugs));
  } catch (error) {
    console.warn('No se pudo guardar en localStorage.', error);
  }
}

function calculateMostellerBSA(weightKg, heightCm) {
  if (!weightKg || !heightCm || weightKg <= 0 || heightCm <= 0) return 0;
  return Math.sqrt((heightCm * weightKg) / 3600);
}

function calculateBMI(weightKg, heightCm) {
  if (!weightKg || !heightCm || weightKg <= 0 || heightCm <= 0) return 0;
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

function classifyBMI(bmi) {
  if (bmi <= 0) return { label: 'Sin datos', cls: 'badge-blue' };
  if (bmi < 18.5) return { label: 'Bajo peso', cls: 'badge-amber' };
  if (bmi < 25) return { label: 'Normopeso', cls: 'badge-green' };
  if (bmi < 30) return { label: 'Sobrepeso', cls: 'badge-amber' };
  return { label: 'Obesidad', cls: 'badge-red' };
}

function updateAnthropometryUI() {
  const bsa = calculateMostellerBSA(state.weight, state.height);
  const bmi = calculateBMI(state.weight, state.height);
  const bmiMeta = classifyBMI(bmi);

  document.getElementById('val-bsa').textContent = bsa.toFixed(2);
  document.getElementById('val-bmi').textContent = bmi.toFixed(1);

  const badge = document.getElementById('badge-bmi');
  badge.textContent = bmiMeta.label;
  badge.className = `status-badge ${bmiMeta.cls}`;

  const bsaNote = document.getElementById('bsa-cap-note');
  if (bsa > 2.0) {
    bsaNote.textContent = 'SC > 2.00 m²: Verificar política institucional de tope en obesidad';
  } else {
    bsaNote.textContent = 'Valor utilizado para cálculo de mg totales';
  }
}

function renderCatalog() {
  const container = document.getElementById('drug-catalog');
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = state.drugs.filter(drug =>
    drug.name.toLowerCase().includes(query) ||
    drug.source.toLowerCase().includes(query) ||
    drug.compatibleDiluent.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">No se encontraron medicamentos con "${escapeHtml(state.searchQuery)}".</div>`;
    return;
  }

  container.innerHTML = filtered.map(drug => {
    const isSelected = state.selectedIds.includes(drug.id);
    return `
      <button type="button" class="drug-card ${isSelected ? 'selected' : ''}" data-drug-id="${drug.id}">
        <div class="drug-card-top">
          <span class="drug-name">${escapeHtml(drug.name)}</span>
          <span class="drug-dose-tag tabular">${drug.standardDose} mg/m²</span>
        </div>
        <div class="drug-meta">
          <span>${escapeHtml(drug.source)}</span>
          <span class="lock-pill ${drug.editable ? 'editable' : 'locked'}">
            ${drug.editable ? 'Ajustable' : '🔒 Dosis fija'}
          </span>
        </div>
      </button>
    `;
  }).join('');
}

function buildClinicalAlerts(drug) {
  const alerts = [];
  const c = state.conditions;
  const usesDextrose = /dextrosa/i.test(drug.compatibleDiluent);
  const highVolume = /500|1000/.test(drug.volume);

  if (c.has('platinum_allergy') && drug.flags?.platinum) {
    alerts.push({
      level: 'danger',
      text: `CONTRAINDICACIÓN CRÍTICA: Paciente con alergia registrada a derivados de platino. ${drug.name} es un compuesto platinado; verificar protocolo de desensibilización o suspensión.`
    });
  }

  if (c.has('diabetes') && usesDextrose) {
    alerts.push({
      level: 'warning',
      text: `Alerta Glucémica (Diabetes): ${drug.name} utiliza ${drug.compatibleDiluent}. Realizar monitoreo de glucosa capilar y ajuste de esquema insulínico durante la infusión.`
    });
  }

  if (c.has('renal') && drug.flags?.renalRisk) {
    alerts.push({
      level: 'warning',
      text: `Precaución en Insuficiencia Renal: ${drug.name} requiere evaluación de Tasa de Filtración Glomerular (TFG/CrCl) y posible reducción porcentual de dosis.`
    });
  }

  if (c.has('hepatic') && drug.flags?.hepaticRisk) {
    alerts.push({
      level: 'warning',
      text: `Precaución en Insuficiencia Hepática: Verificar bilirrubinas y transaminasas antes de administrar ${drug.name} por metabolismo/eliminación hepatobiliar.`
    });
  }

  if (c.has('cardiac') && (drug.flags?.cardiacRisk || highVolume)) {
    alerts.push({
      level: 'warning',
      text: `Cardiopatía / Sobrecarga Hídrica: Vigilar volumen total de dilución (${drug.volume}) y función ventricular/ritmo cardíaco durante la infusión de ${drug.name}.`
    });
  }

  if (drug.photosensitive) {
    alerts.push({
      level: 'info',
      text: `Fotosensibilidad: Proteger la bolsa y el equipo de infusión de la luz directa durante toda la administración.`
    });
  }

  return alerts;
}

function renderDosingPanels() {
  const container = document.getElementById('active-dosing-container');
  const bsa = calculateMostellerBSA(state.weight, state.height);

  if (state.selectedIds.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        Selecciona uno o varios medicamentos en el <strong>Paso 2</strong> (o elige un esquema <strong>FOLFOX / FOLFIRI</strong>) para calcular dosis y preparación.
      </div>
    `;
    return;
  }

  container.innerHTML = state.selectedIds.map(id => {
    const drug = state.drugs.find(d => d.id === id);
    if (!drug) return '';

    const pct = state.adjustments[id] ?? 100;
    const isUnlocked = drug.editable || state.unlockedIds.has(id);
    const effectiveDosePerM2 = (drug.standardDose * pct) / 100;
    const rawTotalMg = effectiveDosePerM2 * bsa;
    const isCapped = drug.maxCapMg && rawTotalMg > drug.maxCapMg;
    const finalTotalMg = isCapped ? drug.maxCapMg : rawTotalMg;
    const alerts = buildClinicalAlerts(drug);

    return `
      <article class="dose-panel" data-panel-id="${drug.id}">
        <div class="dose-panel-header">
          <div class="dose-title-block">
            <h3>
              <span>${escapeHtml(drug.name)}</span>
              <span class="source-tag">${escapeHtml(drug.source)}</span>
            </h3>
          </div>
          <button type="button" class="btn btn-secondary btn-remove-drug no-print" data-remove-id="${drug.id}">
            Quitar fármaco
          </button>
        </div>

        <div class="dose-calculation-grid">
          <div class="control-box">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.86rem;">Dosis de Manual: ${drug.standardDose} mg/m²</strong>
              <span style="font-size:0.82rem;color:var(--text-secondary);">Ajuste aplicado: <strong>${pct}%</strong></span>
            </div>

            ${!drug.editable ? `
              <div class="lock-notice">
                <div class="lock-notice-top">
                  <span><strong>🔒 Dosis única / Tope fijo según manual:</strong> No admite reducción libre sin validación médica explícita.</span>
                  ${!isUnlocked ? `
                    <button type="button" class="btn-preset" data-unlock-id="${drug.id}">Desbloquear ajuste</button>
                  ` : `
                    <span class="status-badge badge-amber">Edición habilitada bajo confirmación</span>
                  `}
                </div>
              </div>
            ` : ''}

            <div class="slider-row">
              <input type="range" min="50" max="120" step="5" value="${pct}"
                data-slider-id="${drug.id}" ${!isUnlocked ? 'disabled' : ''}>
              <input type="number" class="pct-input" min="25" max="150" step="1" value="${pct}"
                data-input-pct-id="${drug.id}" ${!isUnlocked ? 'disabled' : ''}>
              <span style="font-weight:700;font-size:0.86rem;">%</span>
            </div>

            <div class="preset-btns">
              ${[100, 80, 75].map(preset => `
                <button type="button" class="btn-preset ${pct === preset ? 'active' : ''}"
                  data-preset-id="${drug.id}" data-preset-val="${preset}" ${!isUnlocked ? 'disabled' : ''}>
                  ${preset}% ${preset === 100 ? '(Estándar)' : '(Reducción)'}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="result-box">
            <span class="metric-label">Dosis Total Calculada para Preparación</span>
            <div class="formula-breakdown tabular">
              ${effectiveDosePerM2.toFixed(1)} mg/m² × ${bsa.toFixed(2)} m² = ${rawTotalMg.toFixed(1)} mg
            </div>
            <div class="total-mg-display tabular">${finalTotalMg.toFixed(1)} mg</div>
            ${isCapped ? `
              <div class="cap-warning">
                ⚠️ Tope máximo de manual aplicado: ${drug.maxCapMg} mg (cálculo bruto: ${rawTotalMg.toFixed(1)} mg).
              </div>
            ` : ''}
          </div>
        </div>

        <div class="dilution-grid">
          <div class="dilution-item compatible">
            <span class="dilution-label">Diluyente Compatible</span>
            <span class="dilution-val">${escapeHtml(drug.compatibleDiluent)}</span>
          </div>
          <div class="dilution-item incompatible">
            <span class="dilution-label">Diluyente Incompatible</span>
            <span class="dilution-val">${escapeHtml(drug.incompatibleDiluent)}</span>
          </div>
          <div class="dilution-item">
            <span class="dilution-label">Volumen de Preparación</span>
            <span class="dilution-val">${escapeHtml(drug.volume)}</span>
          </div>
          <div class="dilution-item">
            <span class="dilution-label">Tiempo de Infusión</span>
            <span class="dilution-val">${escapeHtml(drug.infusionTime)}</span>
          </div>
        </div>

        ${drug.notes ? `
          <div style="font-size:0.84rem;color:var(--text-secondary);background:rgba(0,0,0,0.03);padding:10px 12px;border-radius:10px;">
            <strong>Notas de Preparación:</strong> ${escapeHtml(drug.notes)}
          </div>
        ` : ''}

        ${alerts.length > 0 ? `
          <div class="alerts-stack">
            ${alerts.map(a => `
              <div class="alert-banner alert-${a.level}">
                <span>${a.level === 'danger' ? '🚨' : a.level === 'warning' ? '⚠️' : 'ℹ️'}</span>
                <span>${escapeHtml(a.text)}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </article>
    `;
  }).join('');
}

function renderAll() {
  updateAnthropometryUI();
  renderCatalog();
  renderDosingPanels();
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toggleDrugSelection(drugId) {
  const index = state.selectedIds.indexOf(drugId);
  if (index >= 0) {
    state.selectedIds.splice(index, 1);
  } else {
    state.selectedIds.push(drugId);
    if (state.adjustments[drugId] === undefined) {
      state.adjustments[drugId] = 100;
    }
  }
  renderAll();
}

function applyRegimen(regimenKey) {
  const ids = REGIMENS[regimenKey];
  if (!ids) return;
  state.selectedIds = [...ids];
  ids.forEach(id => {
    if (state.adjustments[id] === undefined) {
      state.adjustments[id] = 100;
    }
  });
  renderAll();
}

function setupEventListeners() {
  const weightInput = document.getElementById('input-weight');
  const heightInput = document.getElementById('input-height');

  weightInput.addEventListener('input', () => {
    state.weight = parseFloat(weightInput.value) || 0;
    updateAnthropometryUI();
    renderDosingPanels();
  });

  heightInput.addEventListener('input', () => {
    state.height = parseFloat(heightInput.value) || 0;
    updateAnthropometryUI();
    renderDosingPanels();
  });

  document.getElementById('conditions-list').addEventListener('change', (e) => {
    if (e.target.matches('input[type="checkbox"]')) {
      if (e.target.checked) {
        state.conditions.add(e.target.value);
      } else {
        state.conditions.delete(e.target.value);
      }
      renderDosingPanels();
    }
  });

  document.getElementById('search-drug').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  document.querySelectorAll('[data-regimen]').forEach(btn => {
    btn.addEventListener('click', () => applyRegimen(btn.dataset.regimen));
  });

  document.getElementById('btn-clear-selection').addEventListener('click', () => {
    state.selectedIds = [];
    renderAll();
  });

  document.getElementById('drug-catalog').addEventListener('click', (e) => {
    const card = e.target.closest('[data-drug-id]');
    if (card) {
      toggleDrugSelection(card.dataset.drugId);
    }
  });

  const dosingContainer = document.getElementById('active-dosing-container');

  dosingContainer.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-id]');
    if (removeBtn) {
      toggleDrugSelection(removeBtn.dataset.removeId);
      return;
    }

    const unlockBtn = e.target.closest('[data-unlock-id]');
    if (unlockBtn) {
      const id = unlockBtn.dataset.unlockId;
      const confirmed = window.confirm(
        'Este medicamento tiene restricción de dosis única o tope fijo según manual. ¿Confirmas que existe indicación médica expresa para modificar el porcentaje de dosis?'
      );
      if (confirmed) {
        state.unlockedIds.add(id);
        renderDosingPanels();
      }
      return;
    }

    const presetBtn = e.target.closest('[data-preset-id]');
    if (presetBtn && !presetBtn.disabled) {
      const id = presetBtn.dataset.presetId;
      state.adjustments[id] = Number(presetBtn.dataset.presetVal);
      renderDosingPanels();
    }
  });

  dosingContainer.addEventListener('input', (e) => {
    if (e.target.matches('[data-slider-id]')) {
      const id = e.target.dataset.sliderId;
      state.adjustments[id] = Number(e.target.value);
      renderDosingPanels();
    } else if (e.target.matches('[data-input-pct-id]')) {
      const id = e.target.dataset.inputPctId;
      const val = Math.max(10, Math.min(200, Number(e.target.value) || 100));
      state.adjustments[id] = val;
      renderDosingPanels();
    }
  });

  // Modal handlers
  const modal = document.getElementById('drug-modal');
  const openModal = () => { modal.hidden = false; };
  const closeModal = () => { modal.hidden = true; };

  document.getElementById('btn-open-modal').addEventListener('click', openModal);
  document.getElementById('btn-close-modal').addEventListener('click', closeModal);
  document.getElementById('btn-cancel-modal').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.getElementById('form-new-drug').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('new-name').value.trim();
    const source = document.getElementById('new-source').value.trim();
    const standardDose = parseFloat(document.getElementById('new-dose').value);
    const editable = document.getElementById('new-edit-mode').value === 'editable';
    const maxCapRaw = document.getElementById('new-max-cap').value.trim();
    const maxCapMg = maxCapRaw ? parseFloat(maxCapRaw) : null;
    const photosensitive = document.getElementById('new-photosensitive').value === 'true';
    const compatibleDiluent = document.getElementById('new-compatible').value.trim();
    const incompatibleDiluent = document.getElementById('new-incompatible').value.trim();
    const volume = document.getElementById('new-volume').value.trim();
    const infusionTime = document.getElementById('new-infusion').value.trim();
    const notes = document.getElementById('new-notes').value.trim();

    if (!name || !standardDose || standardDose <= 0) return;

    const newDrug = {
      id: 'custom_' + Date.now(),
      name,
      source,
      standardDose,
      editable,
      maxCapMg,
      compatibleDiluent,
      incompatibleDiluent,
      volume,
      infusionTime,
      photosensitive,
      notes,
      flags: {
        hepaticRisk: false,
        renalRisk: false,
        cardiacRisk: false,
        platinum: /platino/i.test(name)
      }
    };

    state.drugs.push(newDrug);
    saveDrugs();
    state.selectedIds.push(newDrug.id);
    state.adjustments[newDrug.id] = 100;

    e.target.reset();
    closeModal();
    renderAll();
  });

  document.getElementById('btn-print').addEventListener('click', () => {
    const now = new Date();
    document.getElementById('print-timestamp').textContent =
      ` • Fecha de emisión: ${now.toLocaleDateString('es-MX')} ${now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}`;
    window.print();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  state.drugs = loadDrugs();
  state.adjustments['oxaliplatino'] = 100;
  setupEventListeners();
  renderAll();
});
