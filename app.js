(function () {
  "use strict";

  const STORAGE_KEY = "ceneit_medicamentos_custom_v1";

  // Base Pharmacological Database with Verified Clinical Manuals
  const DEFAULT_DRUGS = [
    {
      id: "oxaliplatino",
      name: "Oxaliplatino",
      category: "Derivado de platino (3.ª gen.)",
      manual: "Ficha Técnica AEMPS / FDA (Eloxatin®) & Manual Farmacia Oncológica GEDEFO-SEFH",
      standardDose: 85,
      minDose: 65,
      maxDose: 130,
      presets: [85, 130],
      mode: "editable",
      hardCapMg: null,
      compatibleDiluent: "EXCLUSIVAMENTE Dextrosa al 5% (SG 5%)",
      compatibleSub: "Mantener concentración final entre 0.2 mg/mL y 0.7 mg/mL.",
      incompatibleDiluent: "Cloruro de Sodio 0.9% (SSF) y soluciones con cloruros o alcalinas",
      incompatibleSub: "Produce degradación y precipitación rápida. No usar agujas/equipos con aluminio.",
      volumes: [250, 500],
      infusionTime: "2 horas IV (rango 2 a 6 h)",
      stability: "Proteger de la luz en vial. Diluido en SG 5%: estable 24 h a 2–8 °C o 6 h a temp. ambiente.",
      specialNotes: "Vigilar neurotoxicidad periférica aguda inducida por frío. Evitar bebidas frías tras infusión.",
      rules: {
        diabetes: {
          level: "warning",
          text: "<strong>Precaución Glucémica (SG 5% obligatoria):</strong> El Oxaliplatino es incompatible con SSF 0.9% y debe diluirse forzosamente en Dextrosa al 5%. Monitorizar glucemia capilar durante la infusión y ajustar esquema de insulina rápida según protocolo."
        },
        renal: {
          level: "warning",
          text: "<strong>Ajuste por Función Renal:</strong> En insuficiencia renal grave (ClCr < 30 mL/min), la ficha técnica recomienda iniciar con dosis reducida a 65 mg/m²."
        },
        alergia_platino: {
          level: "critical",
          text: "<strong>ALERTA CRÍTICA — HIPERSENSIBILIDAD A PLATINOS:</strong> Antecedente marcado de alergia a derivados de platino. Verificar indicación de protocolo de desensibilización o premedicación estricta antes de preparar."
        }
      }
    },
    {
      id: "irinotecan",
      name: "Irinotecán",
      category: "Inhibidor de Topoisomerasa I",
      manual: "BC Cancer Drug Manual (Irinotecan) & NCCN Chemotherapy Order Templates",
      standardDose: 180,
      minDose: 125,
      maxDose: 350,
      presets: [180, 350],
      mode: "editable",
      hardCapMg: null,
      compatibleDiluent: "Dextrosa al 5% (SG 5%) preferente o Cloruro de Sodio 0.9% (SSF 0.9%)",
      compatibleSub: "Concentración final recomendada entre 0.12 mg/mL y 2.8 mg/mL.",
      incompatibleDiluent: "Soluciones alcalinas (pH > 6.5) y mezcla directa con otros fármacos",
      incompatibleSub: "Hidrólisis del anillo lactónico activo en medio alcalino.",
      volumes: [250, 500],
      infusionTime: "90 minutos IV (rango 30–90 min)",
      stability: "Fotosensible: proteger de la luz. Estable 24 h a temp. ambiente o 48 h a 2–8 °C en SG 5%.",
      specialNotes: "Tener disponible Atropina (0.25–1 mg SC) por riesgo de síndrome colinérgico agudo.",
      rules: {
        hepatica: {
          level: "critical",
          text: "<strong>ALERTA HEPÁTICA (Metabolismo SN-38 / UGT1A1):</strong> La hiperbilirrubinemia reduce el aclaramiento del metabolito activo SN-38 y eleva el riesgo de neutropenia febril y diarrea grave. Reducir dosis si bilirrubina es 1.5–3.0 × LSN; contraindicado si > 3.0 × LSN."
        },
        diabetes: {
          level: "safe",
          text: "<strong>Selección de Vehículo en Diabetes:</strong> Utilizar <strong>Cloruro de Sodio 0.9% (SSF 0.9%)</strong> como diluyente compatible para evitar aporte adicional de glucosa."
        }
      }
    },
    {
      id: "paclitaxel",
      name: "Paclitaxel",
      category: "Taxano (Antimicrotúbulos)",
      manual: "Manual de Farmacia Oncológica SEFH / GEDEFO & Ficha Técnica FDA (Taxol®)",
      standardDose: 175,
      minDose: 60,
      maxDose: 175,
      presets: [80, 175],
      mode: "editable",
      hardCapMg: null,
      compatibleDiluent: "Cloruro de Sodio 0.9% (SSF 0.9%) o Dextrosa al 5% (SG 5%)",
      compatibleSub: "Concentración final obligatoria entre 0.3 mg/mL y 1.2 mg/mL.",
      incompatibleDiluent: "Bolsas y equipos de infusión con PVC / DEHP",
      incompatibleSub: "El vehículo Cremophor EL extrae plastificante DEHP del PVC. Usar poliolefina/vidrio.",
      volumes: [250, 500],
      infusionTime: "3 horas IV (175 mg/m²) o 1 hora IV (80 mg/m²)",
      stability: "Requiere filtro en línea microporoso ≤ 0.22 µm. Estable 27 h a temperatura ambiente.",
      specialNotes: "Premedicación obligatoria: Dexametasona + Antihistamínico H1 + Antagonista H2.",
      rules: {
        alergia_platino: {
          level: "critical",
          text: "<strong>ALERTA POR CREMOPHOR EL:</strong> Alto potencial de reacción de hipersensibilidad mediada por aceite de ricino polioxietilado. Confirmar premedicación completa 30–60 min antes y vigilar signos vitales los primeros 15 min."
        },
        hepatica: {
          level: "warning",
          text: "<strong>Ajuste Hepático Obligatorio:</strong> Eliminación biliar predominante. Reducir dosis según tabla de ficha técnica si transaminasas > 2 × LSN o bilirrubina elevada."
        },
        diabetes: {
          level: "warning",
          text: "<strong>Control Glucémico:</strong> Diluir en <strong>SSF 0.9%</strong> y monitorizar glucemia por el uso obligatorio de Dexametasona en la premedicación."
        }
      }
    },
    {
      id: "carboplatino",
      name: "Carboplatino",
      category: "Derivado de platino (2.ª gen.)",
      manual: "BC Cancer Drug Manual (Carboplatin) & NCCN / Estándar de Calvert",
      standardDose: 360,
      minDose: 250,
      maxDose: 400,
      presets: [300, 360, 400],
      mode: "editable",
      hardCapMg: null,
      compatibleDiluent: "Dextrosa al 5% (SG 5%) (mayor estabilidad) o Cloruro de Sodio 0.9%",
      compatibleSub: "Concentración mínima de 0.5 mg/mL. Nota: en clínica suele dosificarse por AUC (Calvert).",
      incompatibleDiluent: "Agujas, catéteres o piezas con aluminio; soluciones con bicarbonato",
      incompatibleSub: "Reacción con aluminio genera precipitado negro y pérdida de actividad.",
      volumes: [250, 500],
      infusionTime: "30 a 60 minutos IV",
      stability: "Proteger de la luz. En SG 5%: estable 24 h; en SSF 0.9%: usar dentro de las primeras 8 h.",
      specialNotes: "Referencia Fórmula de Calvert: Dosis (mg) = AUC objetivo (5–6) × [TFG + 25] (TFG máx. 125 mL/min).",
      rules: {
        renal: {
          level: "critical",
          text: "<strong>AJUSTE RENAL CRÍTICO (Fórmula de Calvert):</strong> Excreción renal >70%. En insuficiencia renal no debe dosificarse solo por m²; calcular dosis exacta mediante <strong>AUC × (TFG + 25)</strong> para evitar mielosupresión y trombocitopenia severa."
        },
        alergia_platino: {
          level: "critical",
          text: "<strong>ALERTA REACCIÓN CRUZADA A PLATINOS:</strong> Alto riesgo de hipersensibilidad en pacientes con alergia previa a platinos o exposición acumulada ≥ 6 ciclos."
        },
        diabetes: {
          level: "safe",
          text: "<strong>Recomendación en Diabetes:</strong> Puede diluirse en <strong>SSF 0.9%</strong> (infusión corta de 30–60 min) evitando carga glucosada."
        }
      }
    },
    {
      id: "fluorouracilo",
      name: "5-Fluorouracilo (5-FU)",
      category: "Antimetabolito (Pirimidina)",
      manual: "Manual de Farmacia Oncológica GEDEFO-SEFH & Ficha Técnica AEMPS",
      standardDose: 400,
      minDose: 300,
      maxDose: 2400,
      presets: [400, 2400],
      mode: "editable",
      hardCapMg: null,
      compatibleDiluent: "Cloruro de Sodio 0.9% (SSF 0.9%) o Dextrosa al 5% (SG 5%)",
      compatibleSub: "400 mg/m² para bolo IV (FOLFOX/FOLFIRI) o 2400 mg/m² en infusión continua de 46 h.",
      incompatibleDiluent: "Leucovorina (Ácido folínico) en la misma bolsa, Cisplatino, Doxorrubicina, Diazepam",
      incompatibleSub: "Precipitación inmediata por incompatibilidad de pH. Lavar vía entre fármacos.",
      volumes: [100, 250],
      infusionTime: "Bolo IV en 5–15 min (400 mg/m²) o Bomba/Elastómero 46 h (2400 mg/m²)",
      stability: "NO REFRIGERAR (precipita < 15 °C). Proteger de la luz. Estable 24–48 h a temp. ambiente.",
      specialNotes: "Verificar fenotipo/genotipo DPD previo al inicio para descartar toxicidad fatal.",
      rules: {
        cardiopatia: {
          level: "critical",
          text: "<strong>ALERTA DE CARDIOTOXICIDAD:</strong> Riesgo de vasoespasmo coronario, isquemia miocárdica o arritmias (mayor incidencia en infusión continua de 46 h). Vigilar dolor torácico y ECG."
        },
        hepatica: {
          level: "warning",
          text: "<strong>Precaución Hepática:</strong> Metabolismo principalmente hepático (dihidropirimidina deshidrogenasa). Valorar reducción si bilirrubina > 5 mg/dL."
        }
      }
    },
    {
      id: "cisplatino",
      name: "Cisplatino",
      category: "Derivado de platino (1.ª gen.)",
      manual: "Ficha Técnica FDA / AEMPS (Cisplatino) & NCCN Chemotherapy Order Templates",
      standardDose: 75,
      minDose: 40,
      maxDose: 100,
      presets: [75, 100],
      mode: "locked",
      hardCapMg: null,
      lockReason: "Fármaco de estrecho margen nefrotóxico y ototóxico; dosis estándar acotada por manual.",
      compatibleDiluent: "EXCLUSIVAMENTE Cloruro de Sodio 0.9% (SSF 0.9%)",
      compatibleSub: "Requiere concentración de ion cloruro ≥ 0.3% para evitar hidrólisis nefrotóxica.",
      incompatibleDiluent: "Dextrosa al 5% sin NaCl, Bicarbonato de sodio y equipos con aluminio",
      incompatibleSub: "Sin cloruros se convierte en especies acuo-complejas altamente nefrotóxicas.",
      volumes: [500, 1000],
      infusionTime: "1 a 2 horas IV (con hiperhidratación previa y posterior de 1000–2000 mL SSF)",
      stability: "Fotosensible. NO REFRIGERAR (precipita < 15 °C). Estable 24 h a temp. ambiente protegido de luz.",
      specialNotes: "Emesis altamente probable: requiere triple profilaxis antiemética y suplemento de Mg²⁺/K⁺.",
      rules: {
        renal: {
          level: "critical",
          text: "<strong>CONTRAINDICACIÓN RENAL:</strong> Altamente nefrotóxico. Generalmente contraindicado si ClCr < 45–60 mL/min; considerar sustitución por Carboplatino según protocolo."
        },
        cardiopatia: {
          level: "critical",
          text: "<strong>RIESGO DE SOBRECARGA HÍDRICA:</strong> Requiere hiperhidratación IV vigorosa (2–3 L totales de SSF 0.9%) para mantener diuresis ≥ 100 mL/h. Evaluar FEVI y balance hídrico estricto."
        },
        alergia_platino: {
          level: "critical",
          text: "<strong>CONTRAINDICACIÓN CRÍTICA:</strong> Antecedente de alergia a derivados de platino."
        }
      }
    },
    {
      id: "gemcitabina",
      name: "Gemcitabina",
      category: "Antimetabolito (Nucleósido)",
      manual: "Ficha Técnica AEMPS / FDA (Gemzar®) & BC Cancer Drug Manual",
      standardDose: 1000,
      minDose: 750,
      maxDose: 1250,
      presets: [1000, 1250],
      mode: "editable",
      hardCapMg: null,
      compatibleDiluent: "Cloruro de Sodio 0.9% (SSF 0.9%)",
      compatibleSub: "Concentración reconstituida/diluida no debe superar 38 mg/mL.",
      incompatibleDiluent: "Mezclas con otros citotóxicos en la misma vía",
      incompatibleSub: "Evitar co-infusión simultánea.",
      volumes: [250],
      infusionTime: "30 minutos IV EXACTOS (no prolongar > 60 min)",
      stability: "NO REFRIGERAR tras reconstituir (cristaliza irreversiblemente). Estable 24 h a 15–30 °C.",
      specialNotes: "CRÍTICO: Prolongar la infusión más de 60 minutos satura la desoxicitidina cinasa y multiplica la toxicidad hematológica.",
      rules: {
        hepatica: {
          level: "warning",
          text: "<strong>Precaución Hepática:</strong> Monitorizar transaminasas y bilirrubina (riesgo de elevación transitoria o colestasis si bilirrubina basal > 1.6 mg/dL)."
        },
        renal: {
          level: "warning",
          text: "<strong>Monitorización Renal:</strong> Vigilar creatinina y signos de microangiopatía trombótica / síndrome hemolítico urémico."
        }
      }
    },
    {
      id: "doxorrubicina",
      name: "Doxorrubicina",
      category: "Antraciclina (Citotóxico vesicante)",
      manual: "Manual de Farmacia Oncológica SEFH / GEDEFO & Ficha Técnica FDA (Adriamycin®)",
      standardDose: 60,
      minDose: 40,
      maxDose: 75,
      presets: [50, 60],
      mode: "locked",
      hardCapMg: null,
      lockReason: "Dosis acotada por manual; vigilar dosis acumulada vitalicia máxima (450–550 mg/m²).",
      compatibleDiluent: "Cloruro de Sodio 0.9% (SSF 0.9%) o Dextrosa al 5% (SG 5%)",
      compatibleSub: "Administrar por vía central o acceso periférico de alto flujo recién canalizado.",
      incompatibleDiluent: "Heparina, 5-Fluorouracilo, soluciones alcalinas y aluminio",
      incompatibleSub: "Forma precipitado inmediato con heparina y 5-FU.",
      volumes: [100, 250],
      infusionTime: "15 a 30 minutos IV (con comprobación continua de retorno venoso)",
      stability: "VESICANTE SEVERO y FOTOSENSIBLE. Proteger de la luz. Estable 24 h a temp. ambiente.",
      specialNotes: "Advertir al paciente coloración rojiza benigna en la orina durante 24–48 h.",
      rules: {
        cardiopatia: {
          level: "critical",
          text: "<strong>ALERTA DE CARDIOTOXICIDAD ACUMULATIVA:</strong> Contraindicada en insuficiencia cardíaca grave o FEVI < 50%. No superar dosis acumulada vitalicia de 450 mg/m² (400 mg/m² si recibió radioterapia mediastínica)."
        },
        hepatica: {
          level: "critical",
          text: "<strong>REDUCCIÓN HEPÁTICA OBLIGATORIA:</strong> Eliminación biliar >80%. Si bilirrubina 1.2–3.0 mg/dL reducir dosis al 50%; si 3.1–5.0 mg/dL reducir al 25%; contraindicada si > 5.0 mg/dL."
        },
        diabetes: {
          level: "safe",
          text: "<strong>Selección de Vehículo:</strong> Preferir <strong>SSF 0.9%</strong> como diluyente en pacientes diabéticos."
        }
      }
    },
    {
      id: "ciclofosfamida",
      name: "Ciclofosfamida",
      category: "Agente alquilante (Mostaza nitrogenada)",
      manual: "BC Cancer Drug Manual (Cyclophosphamide) & Manual SEFH / GEDEFO",
      standardDose: 600,
      minDose: 400,
      maxDose: 1000,
      presets: [600, 750],
      mode: "editable",
      hardCapMg: null,
      compatibleDiluent: "Cloruro de Sodio 0.9% (SSF 0.9%) o Dextrosa al 5% (SG 5%)",
      compatibleSub: "Asegurar hidratación oral o IV adecuada antes y 24 h después de la dosis.",
      incompatibleDiluent: "Alcohol bencílico (en diluyentes bacteriostáticos)",
      incompatibleSub: "Acelera la descomposición hidrolítica.",
      volumes: [250, 500],
      infusionTime: "30 a 60 minutos IV",
      stability: "Estable 24 h a temperatura ambiente o hasta 6 días refrigerado (2–8 °C).",
      specialNotes: "Prevención de cistitis hemorrágica mediante hidratación abundante (y Mesna en dosis altas).",
      rules: {
        renal: {
          level: "warning",
          text: "<strong>Precaución Renal:</strong> Metabolitos activos (acroleína) se excretan por vía renal. Ajustar si ClCr < 30 mL/min y garantizar diuresis."
        },
        cardiopatia: {
          level: "warning",
          text: "<strong>Control Hídrico:</strong> Vigilar balance de líquidos en pacientes con insuficiencia cardíaca durante protocolos de hidratación."
        }
      }
    },
    {
      id: "vincristina",
      name: "Vincristina",
      category: "Alcaloide de la Vinca (Vesicante)",
      manual: "ISMP Best Practices / OMS & Manual de Farmacia Oncológica SEFH-GEDEFO",
      standardDose: 1.4,
      minDose: 1.0,
      maxDose: 1.4,
      presets: [1.4],
      mode: "locked",
      hardCapMg: 2.0,
      lockReason: "TOPE MÁXIMO ABSOLUTO DE 2.0 mg POR DOSIS (independiente de la SC Du Bois) para prevenir neurotoxicidad severa.",
      compatibleDiluent: "Cloruro de Sodio 0.9% (SSF 0.9%) o Dextrosa al 5% (SG 5%) en minibolsa",
      compatibleSub: "Recomendación ISMP/OMS: dispensar siempre en minibolsa de 25–50 mL.",
      incompatibleDiluent: "VÍA INTRATECAL (MORTAL) y Furosemida en la misma línea",
      incompatibleSub: "SOLO USO INTRAVENOSO. La administración intratecal es invariablemente fatal.",
      volumes: [25, 50],
      infusionTime: "5 a 10 minutos IV en minibolsa (vigilancia estrecha de extravasación)",
      stability: "FOTOSENSIBLE y VESICANTE SEVERO. Conservar en refrigeración (2–8 °C) protegido de luz.",
      specialNotes: "Etiquetar obligatoriamente: 'EXCLUSIVO USO INTRAVENOSO - MORTAL POR OTRAS VÍAS'.",
      rules: {
        hepatica: {
          level: "critical",
          text: "<strong>AJUSTE HEPÁTICO OBLIGATORIO:</strong> Eliminación biliar predominante. Reducir la dosis en un 50% si la bilirrubina directa es > 3.0 mg/dL."
        }
      }
    }
  ];

  // Preloaded Combination Protocols
  const PROTOCOLS = [
    {
      id: "mfolfox6",
      name: "mFOLFOX6",
      indication: "Cáncer Colorrectal (Adyuvante / Metastásico · Cada 14 días)",
      items: [
        { drugId: "oxaliplatino", dose: 85, note: "Día 1 · 2 h en SG 5%" },
        { drugId: "fluorouracilo", dose: 400, note: "Día 1 · Bolo IV" },
        { drugId: "fluorouracilo", dose: 2400, note: "Días 1–2 · Infusión 46 h" }
      ]
    },
    {
      id: "folfiri",
      name: "FOLFIRI",
      indication: "Cáncer Colorrectal / Gástrico (Cada 14 días)",
      items: [
        { drugId: "irinotecan", dose: 180, note: "Día 1 · 90 min IV" },
        { drugId: "fluorouracilo", dose: 400, note: "Día 1 · Bolo IV" },
        { drugId: "fluorouracilo", dose: 2400, note: "Días 1–2 · Infusión 46 h" }
      ]
    },
    {
      id: "ac",
      name: "Esquema AC",
      indication: "Cáncer de Mama (Doxorrubicina + Ciclofosfamida · Cada 21 días)",
      items: [
        { drugId: "doxorrubicina", dose: 60, note: "Día 1 · 15–30 min IV" },
        { drugId: "ciclofosfamida", dose: 600, note: "Día 1 · 30–60 min IV" }
      ]
    },
    {
      id: "carbo_taxol",
      name: "Carboplatino + Paclitaxel",
      indication: "Cáncer de Pulmón / Ovario / Endometrio (Cada 21 días)",
      items: [
        { drugId: "paclitaxel", dose: 175, note: "Día 1 · 3 h sin PVC + filtro 0.22 µm" },
        { drugId: "carboplatino", dose: 360, note: "Día 1 · 30–60 min (verificar AUC Calvert)" }
      ]
    }
  ];

  // Application State (Du Bois is primary BSA for all dose calculations)
  let customDrugs = loadCustomDrugs();
  let allDrugs = [...DEFAULT_DRUGS, ...customDrugs];
  let state = {
    patientId: "",
    weight: 70,
    height: 170,
    bmi: 24.22,
    bsaDubois: 1.81,
    bsaMosteller: 1.82,
    conditions: new Set(),
    selectedDrugId: "oxaliplatino",
    appliedDosePerM2: 85,
    selectedVolume: 250,
    unlockedOverride: false,
    activeFilter: "all",
    searchQuery: "",
    activeProtocolId: null
  };

  // DOM Elements
  const elWeight = document.getElementById("weightInput");
  const elHeight = document.getElementById("heightInput");
  const elPatientId = document.getElementById("patientIdInput");
  const elBmiValue = document.getElementById("bmiValue");
  const elBmiBadge = document.getElementById("bmiCategoryBadge");
  const elBsaDubois = document.getElementById("bsaDuboisValue");
  const elBsaMosteller = document.getElementById("bsaMostellerBadge");
  const elConditionsContainer = document.getElementById("conditionsContainer");
  const elActiveCondCount = document.getElementById("activeConditionsCount");
  const elDrugGrid = document.getElementById("drugGrid");
  const elDrugSearch = document.getElementById("drugSearchInput");
  const elFilterPills = document.getElementById("filterPills");
  const elProtocolsBar = document.getElementById("protocolsBar");
  const elProtocolSummaryBox = document.getElementById("protocolSummaryBox");
  const elCatalogCounter = document.getElementById("catalogCounterBadge");

  function loadCustomDrugs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomDrugs() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customDrugs));
    allDrugs = [...DEFAULT_DRUGS, ...customDrugs];
    elCatalogCounter.textContent = `${allDrugs.length} fármacos en vademécum`;
  }

  function getSelectedDrug() {
    return allDrugs.find(d => d.id === state.selectedDrugId) || allDrugs[0];
  }

  // Step 1: Anthropometry Calculation (Du Bois Primary)
  function calculateAnthropometrics() {
    const w = parseFloat(elWeight.value);
    const h = parseFloat(elHeight.value);

    const validW = !isNaN(w) && w >= 15 && w <= 300;
    const validH = !isNaN(h) && h >= 80 && h <= 250;

    elWeight.classList.toggle("invalid", !validW);
    elHeight.classList.toggle("invalid", !validH);

    if (!validW || !validH) {
      state.bmi = 0;
      state.bsaDubois = 0;
      state.bsaMosteller = 0;
      elBmiValue.innerHTML = `-- <span class="metric-unit">kg/m²</span>`;
      elBmiBadge.textContent = "Dato fuera de rango";
      elBmiBadge.className = "metric-badge badge-red";
      elBsaDubois.innerHTML = `-- <span class="metric-unit">m²</span>`;
      elBsaMosteller.textContent = "Mosteller: -- m²";
      renderStep3();
      renderProtocols();
      return;
    }

    state.weight = w;
    state.height = h;

    const hMeters = h / 100;
    state.bmi = w / (hMeters * hMeters);
    state.bsaDubois = 0.007184 * Math.pow(w, 0.425) * Math.pow(h, 0.725);
    state.bsaMosteller = Math.sqrt((h * w) / 3600);

    elBmiValue.innerHTML = `${state.bmi.toFixed(1)} <span class="metric-unit">kg/m²</span>`;
    elBsaDubois.innerHTML = `${state.bsaDubois.toFixed(2)} <span class="metric-unit">m²</span>`;
    elBsaMosteller.textContent = `Mosteller: ${state.bsaMosteller.toFixed(2)} m²`;

    // WHO BMI Classification
    let bmiCat = "Normopeso";
    let badgeClass = "badge-green";
    if (state.bmi < 18.5) {
      bmiCat = "Bajo peso (<18.5)";
      badgeClass = "badge-amber";
    } else if (state.bmi < 25) {
      bmiCat = "Normopeso (18.5–24.9)";
      badgeClass = "badge-green";
    } else if (state.bmi < 30) {
      bmiCat = "Sobrepeso (25.0–29.9)";
      badgeClass = "badge-amber";
    } else if (state.bmi < 35) {
      bmiCat = "Obesidad Grado I (30–34.9)";
      badgeClass = "badge-amber";
    } else if (state.bmi < 40) {
      bmiCat = "Obesidad Grado II (35–39.9)";
      badgeClass = "badge-red";
    } else {
      bmiCat = "Obesidad Grado III (≥40)";
      badgeClass = "badge-red";
    }

    elBmiBadge.textContent = bmiCat;
    elBmiBadge.className = `metric-badge ${badgeClass}`;

    renderStep3();
    renderProtocols();
  }

  // Clinical Condition Toggles
  function setupConditions() {
    const pills = elConditionsContainer.querySelectorAll(".condition-pill");
    pills.forEach(pill => {
      const toggle = () => {
        const cond = pill.dataset.cond;
        if (state.conditions.has(cond)) {
          state.conditions.delete(cond);
          pill.classList.remove("active");
          pill.setAttribute("aria-checked", "false");
        } else {
          state.conditions.add(cond);
          pill.classList.add("active");
          pill.setAttribute("aria-checked", "true");
        }
        const count = state.conditions.size;
        elActiveCondCount.textContent = `${count} activa${count === 1 ? "" : "s"}`;
        elActiveCondCount.className = `metric-badge ${count > 0 ? "badge-amber" : "badge-neutral"}`;
        renderStep3();
      };

      pill.addEventListener("click", toggle);
      pill.addEventListener("keydown", e => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  // Render Quick Protocols (Using Du Bois BSA)
  function renderProtocols() {
    elProtocolsBar.innerHTML = PROTOCOLS.map(p => `
      <button type="button" class="protocol-chip ${state.activeProtocolId === p.id ? "active" : ""}" data-proto="${p.id}">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        ${p.name}
      </button>
    `).join("");

    elProtocolsBar.querySelectorAll(".protocol-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const protoId = btn.dataset.proto;
        state.activeProtocolId = state.activeProtocolId === protoId ? null : protoId;
        renderProtocols();
        if (state.activeProtocolId) {
          const proto = PROTOCOLS.find(x => x.id === state.activeProtocolId);
          if (proto && proto.items.length > 0) {
            selectDrug(proto.items[0].drugId, proto.items[0].dose);
          }
        }
      });
    });

    if (!state.activeProtocolId) {
      elProtocolSummaryBox.classList.remove("visible");
      return;
    }

    const proto = PROTOCOLS.find(x => x.id === state.activeProtocolId);
    if (!proto) return;

    document.getElementById("protocolTitle").textContent = `Protocolo ${proto.name}`;
    document.getElementById("protocolIndication").textContent = proto.indication;

    const listEl = document.getElementById("protocolDrugsList");
    listEl.innerHTML = proto.items.map(item => {
      const drug = allDrugs.find(d => d.id === item.drugId);
      if (!drug) return "";
      const rawTotal = item.dose * state.bsaDubois;
      const finalMg = drug.hardCapMg && rawTotal > drug.hardCapMg ? drug.hardCapMg : rawTotal;
      return `
        <div class="protocol-drug-item" data-drug="${drug.id}" data-dose="${item.dose}">
          <div>
            <strong>${drug.name}</strong> · <span class="tabular" style="color:var(--apple-blue); font-weight:700;">${finalMg.toFixed(2)} mg</span>
            <div style="font-size:11px; color:var(--text-secondary);">${item.dose} mg/m² (${item.note})</div>
          </div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll(".protocol-drug-item").forEach(card => {
      card.addEventListener("click", () => {
        selectDrug(card.dataset.drug, parseFloat(card.dataset.dose));
      });
    });

    elProtocolSummaryBox.classList.add("visible");
  }

  document.getElementById("btnCloseProtocol").addEventListener("click", () => {
    state.activeProtocolId = null;
    renderProtocols();
  });

  // Render Drug Catalog Grid
  function renderDrugCatalog() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = allDrugs.filter(d => {
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.manual.toLowerCase().includes(q);

      if (!matchesQuery) return false;
      if (state.activeFilter === "editable") return d.mode === "editable";
      if (state.activeFilter === "locked") return d.mode === "locked";
      if (state.activeFilter === "custom") return Boolean(d.isCustom);
      return true;
    });

    if (filtered.length === 0) {
      elDrugGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:24px; color:var(--text-secondary); font-size:13.5px;">No se encontraron fármacos con los filtros actuales.</div>`;
      return;
    }

    elDrugGrid.innerHTML = filtered.map(drug => {
      const isSelected = drug.id === state.selectedDrugId;
      const modeBadge = drug.mode === "locked"
        ? `<span class="metric-badge badge-amber" style="margin-top:0; font-size:10px;">🔒 Tope/Candado</span>`
        : `<span class="metric-badge badge-blue" style="margin-top:0; font-size:10px;">Ajustable</span>`;

      return `
        <div class="drug-card ${isSelected ? "selected" : ""}" data-id="${drug.id}" role="button" tabindex="0">
          <div>
            <div class="drug-card-top">
              <div class="drug-card-name">${drug.name}</div>
              ${modeBadge}
            </div>
            <div class="drug-card-cat">${drug.category}</div>
          </div>
          <div>
            <div class="drug-card-dose tabular">${drug.standardDose} mg/m² ${drug.hardCapMg ? `(Máx. ${drug.hardCapMg} mg)` : ""}</div>
            <div class="drug-card-manual" title="${drug.manual}">Ref: ${drug.manual}</div>
          </div>
        </div>
      `;
    }).join("");

    elDrugGrid.querySelectorAll(".drug-card").forEach(card => {
      const handler = () => selectDrug(card.dataset.id);
      card.addEventListener("click", handler);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    });
  }

  function selectDrug(drugId, overrideDose = null) {
    const drug = allDrugs.find(d => d.id === drugId);
    if (!drug) return;

    state.selectedDrugId = drug.id;
    state.appliedDosePerM2 = overrideDose !== null ? overrideDose : drug.standardDose;
    state.selectedVolume = drug.volumes && drug.volumes.length > 0 ? drug.volumes[0] : 250;
    state.unlockedOverride = false;

    renderDrugCatalog();
    renderStep3();
  }

  // Compute Final Dose Using Du Bois BSA
  function getComputedDoseData(drug) {
    const bsa = state.bsaDubois;
    const rawMg = state.appliedDosePerM2 * bsa;
    let finalMg = rawMg;
    let capApplied = false;

    if (drug.hardCapMg && rawMg > drug.hardCapMg) {
      finalMg = drug.hardCapMg;
      capApplied = true;
    }

    const pct = drug.standardDose > 0 ? (state.appliedDosePerM2 / drug.standardDose) * 100 : 100;
    return { rawMg, finalMg, capApplied, pct };
  }

  function renderStep3() {
    const drug = getSelectedDrug();
    if (!drug) return;

    document.getElementById("selDrugName").textContent = drug.name;
    document.getElementById("selDrugCategory").textContent = drug.category;
    document.getElementById("selDrugManualText").textContent = `Manual: ${drug.manual}`;
    document.getElementById("selDrugStdDose").textContent = `${drug.standardDose} mg/m²`;

    const btnDelete = document.getElementById("btnDeleteCustomDrug");
    btnDelete.style.display = drug.isCustom ? "inline-flex" : "none";

    const { rawMg, finalMg, capApplied, pct } = getComputedDoseData(drug);
    const totalEl = document.getElementById("totalDoseMg");
    const formulaEl = document.getElementById("doseFormulaText");
    const capNoticeEl = document.getElementById("capNoticeText");

    if (state.bsaDubois <= 0) {
      totalEl.textContent = "-- mg";
      formulaEl.textContent = "Ingresa peso y talla válidos en el Paso 1";
      capNoticeEl.textContent = "";
    } else {
      totalEl.textContent = `${finalMg.toFixed(2)} mg`;
      formulaEl.textContent = `${state.appliedDosePerM2} mg/m² × ${state.bsaDubois.toFixed(2)} m² Du Bois (${pct.toFixed(0)}%)`;
      if (capApplied) {
        capNoticeEl.textContent = `⚠️ Tope absoluto aplicado: ${drug.hardCapMg} mg máx. (cálculo sin tope: ${rawMg.toFixed(2)} mg)`;
      } else {
        capNoticeEl.textContent = "";
      }
    }

    // Dosing Controls (Editable vs Locked)
    const controlArea = document.getElementById("dosingControlArea");
    if (drug.mode === "editable" || state.unlockedOverride) {
      const minD = drug.minDose || Math.round(drug.standardDose * 0.5);
      const maxD = drug.maxDose || Math.round(drug.standardDose * 1.25);

      const presetsHtml = (drug.presets && drug.presets.length > 1)
        ? drug.presets.map(p => `<button type="button" class="pct-btn ${state.appliedDosePerM2 === p ? "active" : ""}" data-preset="${p}">${p} mg/m²</button>`).join("")
        : "";

      controlArea.innerHTML = `
        <div class="slider-container">
          <div class="slider-header">
            <span style="font-size:13px; font-weight:700; color:var(--text-primary);">
              Dosis Aplicada (mg/m²)
              ${state.unlockedOverride ? `<span class="badge-amber metric-badge" style="margin-top:0; margin-left:6px;">Desbloqueo médico activo</span>` : ""}
            </span>
            <input type="number" id="doseNumericInput" class="dose-inline-input tabular" value="${state.appliedDosePerM2}" min="${minD}" max="${maxD}" step="0.1" />
          </div>

          <input type="range" id="doseRangeSlider" min="${minD}" max="${maxD}" step="0.5" value="${Math.min(Math.max(state.appliedDosePerM2, minD), maxD)}" />

          <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-tertiary);" class="tabular">
            <span>Mín. manual: ${minD} mg/m²</span>
            <span>Máx. manual: ${maxD} mg/m²</span>
          </div>

          <div class="pct-buttons">
            <button type="button" class="pct-btn" data-pct="100">100% (${drug.standardDose})</button>
            <button type="button" class="pct-btn" data-pct="80">80% (${(drug.standardDose * 0.8).toFixed(1)})</button>
            <button type="button" class="pct-btn" data-pct="75">75% (${(drug.standardDose * 0.75).toFixed(1)})</button>
            ${presetsHtml}
            ${state.unlockedOverride ? `<button type="button" class="pct-btn" id="btnRelockDose" style="border-color:var(--apple-amber); color:var(--apple-amber-dark);">🔒 Bloquear</button>` : ""}
          </div>
        </div>
      `;

      const slider = document.getElementById("doseRangeSlider");
      const numInput = document.getElementById("doseNumericInput");

      slider.addEventListener("input", () => {
        state.appliedDosePerM2 = parseFloat(slider.value);
        numInput.value = state.appliedDosePerM2;
        updateDoseNumbersOnly();
      });

      numInput.addEventListener("input", () => {
        const val = parseFloat(numInput.value);
        if (!isNaN(val) && val > 0) {
          state.appliedDosePerM2 = val;
          slider.value = Math.min(Math.max(val, minD), maxD);
          updateDoseNumbersOnly();
        }
      });

      controlArea.querySelectorAll("[data-pct]").forEach(btn => {
        btn.addEventListener("click", () => {
          const p = parseFloat(btn.dataset.pct);
          state.appliedDosePerM2 = parseFloat(((drug.standardDose * p) / 100).toFixed(1));
          renderStep3();
        });
      });

      controlArea.querySelectorAll("[data-preset]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.appliedDosePerM2 = parseFloat(btn.dataset.preset);
          renderStep3();
        });
      });

      const relockBtn = document.getElementById("btnRelockDose");
      if (relockBtn) {
        relockBtn.addEventListener("click", () => {
          state.unlockedOverride = false;
          state.appliedDosePerM2 = drug.standardDose;
          renderStep3();
        });
      }
    } else {
      // Locked Mode UI
      controlArea.innerHTML = `
        <div class="lock-panel">
          <div class="lock-header">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span>Dosis Acotada por Manual Farmacológico</span>
          </div>
          <p style="font-size:12.5px; color:var(--text-secondary); line-height:1.45;">
            ${drug.lockReason || "Este fármaco tiene restricción de modificación libre según protocolo estándar."}
          </p>
          <div>
            <button type="button" class="btn btn-amber btn-sm" id="btnUnlockOverride">
              Desbloquear bajo criterio médico
            </button>
          </div>
        </div>
      `;

      document.getElementById("btnUnlockOverride").addEventListener("click", () => {
        if (confirm(`CONFIRMACIÓN CLÍNICA:\n\n¿Desea habilitar el ajuste manual para ${drug.name} bajo responsabilidad y prescripción médica explícita?`)) {
          state.unlockedOverride = true;
          renderStep3();
        }
      });
    }

    // Render Clinical Cross-Alerts
    renderClinicalAlerts(drug);

    // Render Preparation & Dilution Tiles
    document.getElementById("prepCompatible").textContent = drug.compatibleDiluent;
    document.getElementById("prepCompatibleSub").textContent = drug.compatibleSub || "";

    document.getElementById("prepIncompatible").textContent = drug.incompatibleDiluent;
    document.getElementById("prepIncompatibleSub").textContent = drug.incompatibleSub || "";

    document.getElementById("prepVolumeTime").textContent = `${state.selectedVolume} mL · ${drug.infusionTime}`;

    const volContainer = document.getElementById("volumeChipsContainer");
    volContainer.innerHTML = (drug.volumes || [250]).map(v => `
      <button type="button" class="vol-chip tabular ${state.selectedVolume === v ? "active" : ""}" data-vol="${v}">${v} mL</button>
    `).join("");

    volContainer.querySelectorAll(".vol-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        state.selectedVolume = parseInt(chip.dataset.vol, 10);
        renderStep3();
      });
    });

    const conc = state.selectedVolume > 0 && state.bsaDubois > 0 ? (finalMg / state.selectedVolume) : 0;
    document.getElementById("prepFinalConc").textContent = conc > 0
      ? `Concentración final estimada: ${conc.toFixed(3)} mg/mL en ${state.selectedVolume} mL`
      : "Ingresa antropometría para calcular concentración.";

    document.getElementById("prepStability").textContent = drug.stability;
    document.getElementById("prepSpecialNotes").textContent = drug.specialNotes || "";
  }

  function updateDoseNumbersOnly() {
    const drug = getSelectedDrug();
    const { rawMg, finalMg, capApplied, pct } = getComputedDoseData(drug);
    const totalEl = document.getElementById("totalDoseMg");
    const formulaEl = document.getElementById("doseFormulaText");
    const capNoticeEl = document.getElementById("capNoticeText");

    if (state.bsaDubois > 0) {
      totalEl.textContent = `${finalMg.toFixed(2)} mg`;
      formulaEl.textContent = `${state.appliedDosePerM2} mg/m² × ${state.bsaDubois.toFixed(2)} m² Du Bois (${pct.toFixed(0)}%)`;
      capNoticeEl.textContent = capApplied
        ? `⚠️ Tope absoluto aplicado: ${drug.hardCapMg} mg máx. (cálculo sin tope: ${rawMg.toFixed(2)} mg)`
        : "";

      const conc = state.selectedVolume > 0 ? (finalMg / state.selectedVolume) : 0;
      document.getElementById("prepFinalConc").textContent = `Concentración final estimada: ${conc.toFixed(3)} mg/mL en ${state.selectedVolume} mL`;
    }
  }

  function renderClinicalAlerts(drug) {
    const container = document.getElementById("clinicalAlertsStack");
    const activeAlerts = [];

    if (state.bsaDubois > 2.0) {
      activeAlerts.push({
        level: "warning",
        text: `<strong>Superficie Corporal Du Bois > 2.0 m² (${state.bsaDubois.toFixed(2)} m²):</strong> Verificar si el protocolo institucional aplica tope de SC en 2.0 m² o utiliza peso real completo (guías ASCO sugieren peso real en intención curativa salvo neurotoxicidad/vincristina).`
      });
    }

    if (drug.rules) {
      state.conditions.forEach(cond => {
        if (drug.rules[cond]) {
          activeAlerts.push(drug.rules[cond]);
        }
      });
    }

    if (activeAlerts.length === 0) {
      const msg = state.conditions.size === 0
        ? "Sin comorbilidades seleccionadas en el Paso 1. Verificar biometría hemática, función renal y hepática vigentes antes de preparar."
        : `Sin interacciones críticas registradas entre ${drug.name} y las condiciones seleccionadas. Mantener vigilancia clínica estándar.`;

      container.innerHTML = `
        <div class="alert-box safe">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; margin-top:2px;"><polyline points="20 6 9 17 4 12"/></svg>
          <div>${msg}</div>
        </div>
      `;
      return;
    }

    container.innerHTML = activeAlerts.map(al => `
      <div class="alert-box ${al.level}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; margin-top:2px;">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
        <div>${al.text}</div>
      </div>
    `).join("");
  }

  // Delete Custom Drug
  document.getElementById("btnDeleteCustomDrug").addEventListener("click", () => {
    const drug = getSelectedDrug();
    if (!drug || !drug.isCustom) return;
    if (confirm(`¿Eliminar "${drug.name}" del vademécum local?`)) {
      customDrugs = customDrugs.filter(d => d.id !== drug.id);
      saveCustomDrugs();
      selectDrug(DEFAULT_DRUGS[0].id);
    }
  });

  // Search & Filter Listeners
  elDrugSearch.addEventListener("input", () => {
    state.searchQuery = elDrugSearch.value;
    renderDrugCatalog();
  });

  elFilterPills.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      elFilterPills.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      state.activeFilter = pill.dataset.filter;
      renderDrugCatalog();
    });
  });

  // Add New Drug Modal Logic
  const addDrugModal = document.getElementById("addDrugModal");
  const newDrugMode = document.getElementById("newDrugMode");

  function openAddModal() {
    addDrugModal.classList.add("open");
  }

  function closeAddModal() {
    addDrugModal.classList.remove("open");
  }

  document.getElementById("btnOpenAddDrug").addEventListener("click", openAddModal);
  document.getElementById("btnOpenAddDrugInline").addEventListener("click", openAddModal);
  document.getElementById("btnCloseAddModal").addEventListener("click", closeAddModal);
  document.getElementById("btnCancelAddModal").addEventListener("click", closeAddModal);

  newDrugMode.addEventListener("change", () => {
    const isLocked = newDrugMode.value === "locked";
    document.getElementById("newRangeMinGroup").style.display = isLocked ? "none" : "flex";
    document.getElementById("newRangeMaxGroup").style.display = isLocked ? "none" : "flex";
    document.getElementById("newHardCapGroup").style.display = isLocked ? "flex" : "none";
  });

  document.getElementById("addDrugForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("newDrugName").value.trim();
    const category = document.getElementById("newDrugCategory").value.trim();
    const manual = document.getElementById("newDrugManual").value.trim();
    const stdDose = parseFloat(document.getElementById("newDrugStdDose").value);
    const mode = newDrugMode.value;
    const minDose = parseFloat(document.getElementById("newDrugMinDose").value) || Math.round(stdDose * 0.7);
    const maxDose = parseFloat(document.getElementById("newDrugMaxDose").value) || stdDose;
    const hardCapRaw = parseFloat(document.getElementById("newDrugHardCap").value);
    const hardCapMg = mode === "locked" && !isNaN(hardCapRaw) && hardCapRaw > 0 ? hardCapRaw : null;

    const compat = document.getElementById("newDrugCompat").value.trim();
    const incompat = document.getElementById("newDrugIncompat").value.trim();
    const volsRaw = document.getElementById("newDrugVolumes").value
      .split(",")
      .map(v => parseInt(v.trim(), 10))
      .filter(v => !isNaN(v) && v > 0);
    const volumes = volsRaw.length > 0 ? volsRaw : [250];
    const infusion = document.getElementById("newDrugInfusion").value.trim();
    const stability = document.getElementById("newDrugStability").value.trim();
    const notes = document.getElementById("newDrugNotes").value.trim();

    const newDrug = {
      id: "custom_" + Date.now(),
      name,
      category,
      manual,
      standardDose: stdDose,
      minDose,
      maxDose,
      presets: [stdDose],
      mode,
      hardCapMg,
      lockReason: mode === "locked"
        ? (hardCapMg ? `Tope máximo absoluto de ${hardCapMg} mg por dosis según manual registrado.` : "Dosis fija según ficha técnica registrada por el usuario.")
        : "",
      compatibleDiluent: compat,
      compatibleSub: "",
      incompatibleDiluent: incompat,
      incompatibleSub: "",
      volumes,
      infusionTime: infusion,
      stability,
      specialNotes: notes,
      rules: {},
      isCustom: true
    };

    customDrugs.push(newDrug);
    saveCustomDrugs();
    e.target.reset();
    newDrugMode.dispatchEvent(new Event("change"));
    closeAddModal();
    selectDrug(newDrug.id);
  });

  // Printable Preparation Sheet Logic
  const printModal = document.getElementById("printModal");

  function openPrintSheet() {
    const drug = getSelectedDrug();
    const { finalMg, pct, capApplied } = getComputedDoseData(drug);
    const conc = state.selectedVolume > 0 && state.bsaDubois > 0 ? (finalMg / state.selectedVolume) : 0;
    const now = new Date();
    const fechaStr = now.toLocaleDateString("es-MX", { year: "numeric", month: "short", day: "2-digit" });
    const horaStr = now.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
    const folio = `CN-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.floor(100 + Math.random() * 900)}`;

    const condLabels = {
      diabetes: "Diabetes Mellitus / Hiperglucemia",
      renal: "Insuficiencia Renal",
      hepatica: "Insuficiencia Hepática",
      cardiopatia: "Cardiopatía / Sobrecarga Hídrica",
      alergia_platino: "Alergia a Platinos / Cremophor"
    };

    const activeCondText = state.conditions.size > 0
      ? Array.from(state.conditions).map(c => condLabels[c] || c).join(" · ")
      : "Ninguna reportada en evaluación";

    const alertsHtml = document.getElementById("clinicalAlertsStack").innerText.trim();

    document.getElementById("printSheetContent").innerHTML = `
      <div class="print-header">
        <div>
          <div style="font-size:18px; font-weight:800; letter-spacing:-0.02em;">CENEIT-Medicamentos</div>
          <div style="font-size:12.5px; color:#6E6E73;">Hoja de Cálculo Oncológico (Fórmula Du Bois) y Preparación de Mezcla Intravenosa</div>
        </div>
        <div style="text-align:right; font-size:12px;" class="tabular">
          <div><strong>Folio:</strong> ${folio}</div>
          <div><strong>Fecha/Hora:</strong> ${fechaStr} · ${horaStr}</div>
          <div><strong>Paciente/Exp.:</strong> ${elPatientId.value.trim() || "No especificado"}</div>
        </div>
      </div>

      <div class="print-section">
        <div class="print-section-title">1. Parámetros Antropométricos y Perfil Clínico</div>
        <div class="print-kv-grid tabular">
          <div class="print-kv">
            <span>Peso / Talla</span>
            <strong>${state.weight.toFixed(1)} kg / ${state.height.toFixed(1)} cm</strong>
          </div>
          <div class="print-kv">
            <span>IMC / Clasificación</span>
            <strong>${state.bmi.toFixed(1)} kg/m² (${elBmiBadge.textContent})</strong>
          </div>
          <div class="print-kv">
            <span>Superficie Corporal (Du Bois)</span>
            <strong>${state.bsaDubois.toFixed(2)} m² (Mosteller: ${state.bsaMosteller.toFixed(2)} m²)</strong>
          </div>
        </div>
        <div style="margin-top:8px; font-size:12.5px;">
          <strong>Condiciones Clínicas Marcadas:</strong> ${activeCondText}
        </div>
      </div>

      <div class="print-section">
        <div class="print-section-title">2. Prescripción Calculada y Trazabilidad Bibliográfica</div>
        <div class="print-kv-grid tabular">
          <div class="print-kv">
            <span>Medicamento Oncológico</span>
            <strong>${drug.name} (${drug.category})</strong>
          </div>
          <div class="print-kv">
            <span>Dosis Aplicada (% Estándar)</span>
            <strong>${state.appliedDosePerM2} mg/m² (${pct.toFixed(0)}%)</strong>
          </div>
          <div class="print-kv" style="background:#EBF4FF; border:1px solid #B8D8FF;">
            <span>DOSIS TOTAL A PREPARAR</span>
            <strong style="font-size:16px; color:#0071E3;">${finalMg.toFixed(2)} mg ${capApplied ? "(Tope aplicado)" : ""}</strong>
          </div>
        </div>
        <div style="margin-top:8px; font-size:12px; color:#3A3A3C;">
          <strong>Manual / Fuente de Referencia:</strong> ${drug.manual}
        </div>
      </div>

      <div class="print-section">
        <div class="print-section-title">3. Instrucciones de Reconstitución, Dilución y Administración</div>
        <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
          <tr>
            <td style="padding:7px 8px; border:1px solid #E5E5EA; width:30%; background:#F9F9FB;"><strong>Vehículo Compatible</strong></td>
            <td style="padding:7px 8px; border:1px solid #E5E5EA;">${drug.compatibleDiluent} ${drug.compatibleSub ? `— ${drug.compatibleSub}` : ""}</td>
          </tr>
          <tr>
            <td style="padding:7px 8px; border:1px solid #E5E5EA; background:#FFF2F1; color:#A80010;"><strong>Incompatibilidades</strong></td>
            <td style="padding:7px 8px; border:1px solid #E5E5EA; color:#A80010;">${drug.incompatibleDiluent} ${drug.incompatibleSub ? `— ${drug.incompatibleSub}` : ""}</td>
          </tr>
          <tr>
            <td style="padding:7px 8px; border:1px solid #E5E5EA; background:#F9F9FB;"><strong>Volumen y Concentración</strong></td>
            <td style="padding:7px 8px; border:1px solid #E5E5EA;" class="tabular">${state.selectedVolume} mL · Concentración resultante: <strong>${conc.toFixed(3)} mg/mL</strong></td>
          </tr>
          <tr>
            <td style="padding:7px 8px; border:1px solid #E5E5EA; background:#F9F9FB;"><strong>Tiempo de Infusión</strong></td>
            <td style="padding:7px 8px; border:1px solid #E5E5EA;">${drug.infusionTime}</td>
          </tr>
          <tr>
            <td style="padding:7px 8px; border:1px solid #E5E5EA; background:#F9F9FB;"><strong>Estabilidad / Luz / Filtros</strong></td>
            <td style="padding:7px 8px; border:1px solid #E5E5EA;">${drug.stability} ${drug.specialNotes ? `| ${drug.specialNotes}` : ""}</td>
          </tr>
          <tr>
            <td style="padding:7px 8px; border:1px solid #E5E5EA; background:#F9F9FB;"><strong>Alertas Clínicas Activas</strong></td>
            <td style="padding:7px 8px; border:1px solid #E5E5EA;">${alertsHtml}</td>
          </tr>
        </table>
      </div>

      <div class="print-signatures">
        <div class="sig-line">Validación Médica / Prescriptor (Nombre, Cédula y Firma)</div>
        <div class="sig-line">Validación Farmacéutica / Central de Mezclas (Nombre y Firma)</div>
      </div>

      <div class="print-disclaimer">
        <strong>AVISO CLÍNICO:</strong> Documento generado por <strong>CENEIT-Medicamentos</strong> utilizando la fórmula de Superficie Corporal de <strong>Du Bois &amp; Du Bois</strong> como herramienta de apoyo al cálculo antropométrico y farmacéutico. No sustituye el juicio clínico ni los protocolos institucionales vigentes; requiere validación independiente de dosis, laboratorio y estabilidad antes de su preparación y administración al paciente.
      </div>
    `;

    printModal.classList.add("open");
  }

  document.getElementById("btnOpenPrintTop").addEventListener("click", openPrintSheet);
  document.getElementById("btnGenerateSheet").addEventListener("click", openPrintSheet);
  document.getElementById("btnClosePrintModal").addEventListener("click", () => {
    printModal.classList.remove("open");
  });

  // Close modals on backdrop click or Escape
  [addDrugModal, printModal].forEach(modal => {
    modal.addEventListener("click", e => {
      if (e.target === modal) modal.classList.remove("open");
    });
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeAddModal();
      printModal.classList.remove("open");
    }
  });

  // Initialize App
  elWeight.addEventListener("input", calculateAnthropometrics);
  elHeight.addEventListener("input", calculateAnthropometrics);
  setupConditions();
  elCatalogCounter.textContent = `${allDrugs.length} fármacos en vademécum`;
  renderProtocols();
  renderDrugCatalog();
  calculateAnthropometrics();
})();
