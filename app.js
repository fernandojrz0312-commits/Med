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

  // Preloaded Combination Protocols (selects ALL protocol drugs simultaneously)
  const PROTOCOLS = [
    {
      id: "mfolfox6",
      name: "mFOLFOX6",
      indication: "Cáncer Colorrectal (Adyuvante / Metastásico · Cada 14 días)",
      sequenceNote: "Secuencia clínica: Infundir Oxaliplatino (2 h en SG 5%) + Leucovorina en Y (vía sin cloruros), lavar línea y administrar 5-FU bolo seguido de infusión continua de 46 h.",
      items: [
        { drugId: "oxaliplatino", dose: 85, volume: 250, note: "Día 1 · 2 h en SG 5%" },
        { drugId: "fluorouracilo", dose: 400, volume: 100, note: "Día 1 · Bolo IV" },
        { drugId: "fluorouracilo", dose: 2400, volume: 250, note: "Días 1–2 · Infusión 46 h" }
      ]
    },
    {
      id: "folfiri",
      name: "FOLFIRI",
      indication: "Cáncer Colorrectal / Gástrico (Cada 14 días)",
      sequenceNote: "Secuencia clínica: Infundir Irinotecán (90 min IV), lavar vía, administrar Leucovorina y 5-FU bolo IV seguido de infusión continua de 46 h.",
      items: [
        { drugId: "irinotecan", dose: 180, volume: 250, note: "Día 1 · 90 min IV" },
        { drugId: "fluorouracilo", dose: 400, volume: 100, note: "Día 1 · Bolo IV" },
        { drugId: "fluorouracilo", dose: 2400, volume: 250, note: "Días 1–2 · Infusión 46 h" }
      ]
    },
    {
      id: "ac",
      name: "Esquema AC",
      indication: "Cáncer de Mama (Doxorrubicina + Ciclofosfamida · Cada 21 días)",
      sequenceNote: "Secuencia clínica: Administrar Doxorrubicina (15–30 min IV, verificando retorno venoso) seguida de Ciclofosfamida (30–60 min IV) con hidratación adecuada.",
      items: [
        { drugId: "doxorrubicina", dose: 60, volume: 100, note: "Día 1 · 15–30 min IV" },
        { drugId: "ciclofosfamida", dose: 600, volume: 250, note: "Día 1 · 30–60 min IV" }
      ]
    },
    {
      id: "carbo_taxol",
      name: "Carboplatino + Paclitaxel",
      indication: "Cáncer de Pulmón / Ovario / Endometrio (Cada 21 días)",
      sequenceNote: "Secuencia clínica obligatoria: Administrar Paclitaxel ANTES de Carboplatino. Invertir el orden incrementa la mielosupresión y altera la farmacocinética.",
      items: [
        { drugId: "paclitaxel", dose: 175, volume: 500, note: "1.º Fármaco · 3 h sin PVC + filtro 0.22 µm" },
        { drugId: "carboplatino", dose: 360, volume: 250, note: "2.º Fármaco · 30–60 min (verificar AUC Calvert)" }
      ]
    }
  ];

  let uidCounter = 1;
  function nextUid() {
    uidCounter += 1;
    return `sel_${Date.now()}_${uidCounter}`;
  }

  // Application State (Du Bois primary BSA rounded to 2 decimal places + Multi-Drug Selection)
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
    selectedItems: [
      {
        uid: nextUid(),
        drugId: "oxaliplatino",
        appliedDosePerM2: 85,
        selectedVolume: 250,
        unlockedOverride: false,
        protocolNote: ""
      }
    ],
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
  const elActiveSelectionBar = document.getElementById("activeSelectionBar");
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

  function getDrugById(id) {
    return allDrugs.find(d => d.id === id) || null;
  }

  function isDrugSelected(drugId) {
    return state.selectedItems.some(item => item.drugId === drugId);
  }

  // Step 1: Anthropometry Calculation (Du Bois Primary, rounded to 2 decimal places for exact dose match)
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
      renderProtocols();
      renderStep3();
      return;
    }

    state.weight = w;
    state.height = h;

    const hMeters = h / 100;
    state.bmi = w / (hMeters * hMeters);

    const rawDubois = 0.007184 * Math.pow(w, 0.425) * Math.pow(h, 0.725);
    const rawMosteller = Math.sqrt((h * w) / 3600);

    // Round BSA to 2 decimal places so displayed m² × mg/m² matches manual calculation to the exact cent
    state.bsaDubois = Number(rawDubois.toFixed(2));
    state.bsaMosteller = Number(rawMosteller.toFixed(2));

    elBmiValue.innerHTML = `${state.bmi.toFixed(1)} <span class="metric-unit">kg/m²</span>`;
    elBsaDubois.innerHTML = `${state.bsaDubois.toFixed(2)} <span class="metric-unit">m²</span>`;
    elBsaMosteller.textContent = `Mosteller: ${state.bsaMosteller.toFixed(2)} m²`;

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

    renderProtocols();
    renderStep3();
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

  // Apply a Combined Protocol (Selects ALL drugs in the protocol)
  function applyProtocol(protoId) {
    const proto = PROTOCOLS.find(x => x.id === protoId);
    if (!proto) return;

    state.activeProtocolId = proto.id;
    state.selectedItems = proto.items
      .map(item => {
        const drug = getDrugById(item.drugId);
        if (!drug) return null;
        return {
          uid: nextUid(),
          drugId: drug.id,
          appliedDosePerM2: item.dose,
          selectedVolume: item.volume || (drug.volumes && drug.volumes[0]) || 250,
          unlockedOverride: false,
          protocolNote: item.note || ""
        };
      })
      .filter(Boolean);

    renderProtocols();
    renderActiveSelectionBar();
    renderDrugCatalog();
    renderStep3();
  }

  // Render Quick Protocols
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
        if (state.activeProtocolId === protoId) {
          state.activeProtocolId = null;
          renderProtocols();
        } else {
          applyProtocol(protoId);
        }
      });
    });

    if (!state.activeProtocolId) {
      elProtocolSummaryBox.classList.remove("visible");
      return;
    }

    const proto = PROTOCOLS.find(x => x.id === state.activeProtocolId);
    if (!proto) return;

    document.getElementById("protocolTitle").textContent = `Esquema Activo: ${proto.name} (${proto.items.length} administraciones seleccionadas)`;
    document.getElementById("protocolIndication").textContent = proto.indication;

    const seqEl = document.getElementById("protocolSequenceNote");
    if (proto.sequenceNote) {
      seqEl.style.display = "block";
      seqEl.innerHTML = `<strong>Orden y Administración:</strong> ${proto.sequenceNote}`;
    } else {
      seqEl.style.display = "none";
    }

    const listEl = document.getElementById("protocolDrugsList");
    listEl.innerHTML = proto.items.map(item => {
      const drug = getDrugById(item.drugId);
      if (!drug) return "";
      const rawTotal = item.dose * state.bsaDubois;
      const finalMg = drug.hardCapMg && rawTotal > drug.hardCapMg ? drug.hardCapMg : rawTotal;
      return `
        <div class="protocol-drug-item" data-scroll-drug="${drug.id}">
          <div>
            <strong>✓ ${drug.name}</strong> · <span class="tabular" style="color:var(--apple-blue); font-weight:700;">${state.bsaDubois > 0 ? finalMg.toFixed(2) + " mg" : "-- mg"}</span>
            <div style="font-size:11px; color:var(--text-secondary);">${item.dose} mg/m² (${item.note})</div>
          </div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll("[data-scroll-drug]").forEach(el => {
      el.addEventListener("click", () => {
        const target = document.querySelector(`[data-work-drug="${el.dataset.scrollDrug}"]`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    elProtocolSummaryBox.classList.add("visible");
  }

  document.getElementById("btnCloseProtocol").addEventListener("click", () => {
    state.activeProtocolId = null;
    renderProtocols();
  });

  // Toggle individual drug in multi-selection
  function toggleDrugSelection(drugId) {
    const drug = getDrugById(drugId);
    if (!drug) return;

    state.activeProtocolId = null;

    if (isDrugSelected(drugId)) {
      state.selectedItems = state.selectedItems.filter(item => item.drugId !== drugId);
    } else {
      state.selectedItems.push({
        uid: nextUid(),
        drugId: drug.id,
        appliedDosePerM2: drug.standardDose,
        selectedVolume: (drug.volumes && drug.volumes[0]) || 250,
        unlockedOverride: false,
        protocolNote: ""
      });
    }

    renderProtocols();
    renderActiveSelectionBar();
    renderDrugCatalog();
    renderStep3();
  }

  function removeSelectionByUid(uid) {
    state.selectedItems = state.selectedItems.filter(item => item.uid !== uid);
    if (state.selectedItems.length === 0) {
      state.activeProtocolId = null;
    }
    renderProtocols();
    renderActiveSelectionBar();
    renderDrugCatalog();
    renderStep3();
  }

  function renderActiveSelectionBar() {
    if (state.selectedItems.length === 0) {
      elActiveSelectionBar.innerHTML = `
        <span style="font-size:12.5px; color:var(--text-secondary);">Ningún fármaco seleccionado. Haz clic en las tarjetas de abajo o elige un esquema rápido.</span>
      `;
      return;
    }

    const chipsHtml = state.selectedItems.map(item => {
      const drug = getDrugById(item.drugId);
      if (!drug) return "";
      const noteShort = item.protocolNote ? ` (${item.appliedDosePerM2} mg/m²)` : "";
      return `
        <span class="selected-mini-chip tabular">
          <span>${drug.name}${noteShort}</span>
          <button type="button" data-remove-uid="${item.uid}" title="Quitar ${drug.name}">&times;</button>
        </span>
      `;
    }).join("");

    elActiveSelectionBar.innerHTML = `
      <div class="selection-chips-wrap">
        <span style="font-size:12px; font-weight:700; color:var(--text-primary); margin-right:4px;">
          Seleccionados (${state.selectedItems.length}):
        </span>
        ${chipsHtml}
      </div>
      <button type="button" class="btn btn-subtle btn-sm" id="btnClearAllSelections" style="font-size:12px; padding:4px 10px;">
        Limpiar selección
      </button>
    `;

    elActiveSelectionBar.querySelectorAll("[data-remove-uid]").forEach(btn => {
      btn.addEventListener("click", () => {
        removeSelectionByUid(btn.dataset.removeUid);
      });
    });

    const clearBtn = document.getElementById("btnClearAllSelections");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.selectedItems = [];
        state.activeProtocolId = null;
        renderProtocols();
        renderActiveSelectionBar();
        renderDrugCatalog();
        renderStep3();
      });
    }
  }

  // Render Drug Catalog Grid (Multi-Select Enabled)
  function renderDrugCatalog() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = allDrugs.filter(d => {
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.manual.toLowerCase().includes(q);

      if (!matchesQuery) return false;
      if (state.activeFilter === "selected") return isDrugSelected(d.id);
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
      const isSelected = isDrugSelected(drug.id);
      const modeBadge = drug.mode === "locked"
        ? `<span class="metric-badge badge-amber" style="margin-top:0; font-size:10px;">🔒 Tope/Candado</span>`
        : `<span class="metric-badge badge-blue" style="margin-top:0; font-size:10px;">Ajustable</span>`;

      const customDeleteBtn = drug.isCustom
        ? `<button type="button" class="btn btn-danger-soft btn-sm" data-delete-custom="${drug.id}" style="padding:2px 8px; font-size:11px;">Eliminar</button>`
        : "";

      return `
        <div class="drug-card ${isSelected ? "selected" : ""}" data-id="${drug.id}" role="checkbox" aria-checked="${isSelected}" tabindex="0">
          <div>
            <div class="drug-card-top">
              <div class="drug-card-title-group">
                <div class="drug-select-indicator" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div class="drug-card-name">${drug.name}</div>
              </div>
              ${modeBadge}
            </div>
            <div class="drug-card-cat">${drug.category}</div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
              <div class="drug-card-dose tabular">${drug.standardDose} mg/m² ${drug.hardCapMg ? `(Máx. ${drug.hardCapMg} mg)` : ""}</div>
              ${customDeleteBtn}
            </div>
            <div class="drug-card-manual" title="${drug.manual}">Ref: ${drug.manual}</div>
          </div>
        </div>
      `;
    }).join("");

    elDrugGrid.querySelectorAll(".drug-card").forEach(card => {
      const handler = e => {
        if (e.target && e.target.closest("[data-delete-custom]")) return;
        toggleDrugSelection(card.dataset.id);
      };
      card.addEventListener("click", handler);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleDrugSelection(card.dataset.id);
        }
      });
    });

    elDrugGrid.querySelectorAll("[data-delete-custom]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const id = btn.dataset.deleteCustom;
        const drug = getDrugById(id);
        if (!drug) return;
        if (confirm(`¿Eliminar "${drug.name}" del vademécum local?`)) {
          customDrugs = customDrugs.filter(d => d.id !== id);
          state.selectedItems = state.selectedItems.filter(item => item.drugId !== id);
          saveCustomDrugs();
          renderActiveSelectionBar();
          renderDrugCatalog();
          renderStep3();
        }
      });
    });
  }

  // Compute Final Dose Using 2-Decimal Du Bois BSA for a single selected item
  function getComputedDoseData(item, drug) {
    const bsa = state.bsaDubois;
    const rawMg = item.appliedDosePerM2 * bsa;
    let finalMg = rawMg;
    let capApplied = false;

    if (drug.hardCapMg && rawMg > drug.hardCapMg) {
      finalMg = drug.hardCapMg;
      capApplied = true;
    }

    const pct = drug.standardDose > 0 ? (item.appliedDosePerM2 / drug.standardDose) * 100 : 100;
    return { rawMg, finalMg, capApplied, pct };
  }

  function buildAlertsHtml(drug) {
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

      return `
        <div class="alert-box safe">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; margin-top:2px;"><polyline points="20 6 9 17 4 12"/></svg>
          <div>${msg}</div>
        </div>
      `;
    }

    return activeAlerts.map(al => `
      <div class="alert-box ${al.level}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; margin-top:2px;">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
        <div>${al.text}</div>
      </div>
    `).join("");
  }

  // Render Step 3 for ALL selected medications simultaneously
  function renderStep3() {
    const summaryContainer = document.getElementById("multiDrugSummaryContainer");
    const workspaceContainer = document.getElementById("selectedDrugsWorkspace");
    const subtitleEl = document.getElementById("step3Subtitle");

    if (state.selectedItems.length === 0) {
      subtitleEl.textContent = "Selecciona uno o más medicamentos en el Paso 2 para iniciar el cálculo.";
      summaryContainer.innerHTML = "";
      workspaceContainer.innerHTML = `
        <div style="text-align:center; padding:36px 20px; background:var(--bg-subtle); border-radius:var(--radius-xl); border:1px dashed var(--border-strong);">
          <div style="font-size:15px; font-weight:700; color:var(--text-primary); margin-bottom:6px;">No hay medicamentos seleccionados</div>
          <p style="font-size:13px; color:var(--text-secondary); max-width:440px; margin:0 auto;">
            Selecciona un esquema combinado (como <strong>Carboplatino + Paclitaxel</strong>) o haz clic en varios fármacos del vademécum en el Paso 2.
          </p>
        </div>
      `;
      return;
    }

    subtitleEl.textContent = state.selectedItems.length === 1
      ? "Cálculo individualizado con Superficie Corporal de Du Bois (2 decimales)."
      : `Cálculo simultáneo para ${state.selectedItems.length} fármacos seleccionados con Superficie Corporal de Du Bois (${state.bsaDubois.toFixed(2)} m²).`;

    // If 2 or more drugs are selected, render consolidated overview strip
    if (state.selectedItems.length > 1) {
      const proto = state.activeProtocolId ? PROTOCOLS.find(p => p.id === state.activeProtocolId) : null;
      const tilesHtml = state.selectedItems.map((item, idx) => {
        const drug = getDrugById(item.drugId);
        if (!drug) return "";
        const { finalMg, pct } = getComputedDoseData(item, drug);
        return `
          <div class="regimen-overview-tile tabular">
            <div style="font-size:11px; font-weight:700; color:var(--text-secondary);">#${idx + 1} · ${drug.category}</div>
            <div style="font-size:15px; font-weight:800; color:var(--text-primary); margin:2px 0;">${drug.name}</div>
            <div style="font-size:18px; font-weight:800; color:var(--apple-blue);">${state.bsaDubois > 0 ? finalMg.toFixed(2) + " mg" : "-- mg"}</div>
            <div style="font-size:11.5px; color:var(--text-secondary);">${item.appliedDosePerM2} mg/m² (${pct.toFixed(0)}%) · ${item.selectedVolume} mL</div>
          </div>
        `;
      }).join("");

      summaryContainer.innerHTML = `
        <div class="regimen-overview-box">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong style="font-size:14px; color:var(--apple-blue);">
              Resumen del Esquema Seleccionado ${proto ? `(${proto.name})` : `(${state.selectedItems.length} fármacos)`}
            </strong>
            <span class="badge-blue metric-badge tabular" style="margin-top:0;">SC Du Bois: ${state.bsaDubois > 0 ? state.bsaDubois.toFixed(2) + " m²" : "--"}</span>
          </div>
          ${proto && proto.sequenceNote ? `<div style="font-size:12px; color:var(--text-primary); margin-top:6px;">${proto.sequenceNote}</div>` : ""}
          <div class="regimen-overview-grid">${tilesHtml}</div>
        </div>
      `;
    } else {
      summaryContainer.innerHTML = "";
    }

    // Render full interactive dosing & preparation card for EACH selected item
    workspaceContainer.innerHTML = state.selectedItems.map((item, idx) => {
      const drug = getDrugById(item.drugId);
      if (!drug) return "";

      const { rawMg, finalMg, capApplied, pct } = getComputedDoseData(item, drug);
      const conc = item.selectedVolume > 0 && state.bsaDubois > 0 ? (finalMg / item.selectedVolume) : 0;

      const minD = drug.minDose || Math.round(drug.standardDose * 0.5);
      const maxD = drug.maxDose || Math.round(drug.standardDose * 1.25);

      let controlHtml = "";
      if (drug.mode === "editable" || item.unlockedOverride) {
        const presetsHtml = (drug.presets && drug.presets.length > 1)
          ? drug.presets.map(p => `<button type="button" class="pct-btn ${item.appliedDosePerM2 === p ? "active" : ""}" data-uid="${item.uid}" data-preset="${p}">${p} mg/m²</button>`).join("")
          : "";

        controlHtml = `
          <div class="slider-container">
            <div class="slider-header">
              <span style="font-size:13px; font-weight:700; color:var(--text-primary);">
                Dosis Aplicada (mg/m²)
                ${item.unlockedOverride ? `<span class="badge-amber metric-badge" style="margin-top:0; margin-left:6px;">Desbloqueo médico activo</span>` : ""}
              </span>
              <input type="number" class="dose-inline-input tabular" data-uid="${item.uid}" data-role="num-input" value="${item.appliedDosePerM2}" min="${minD}" max="${maxD}" step="0.1" />
            </div>

            <input type="range" data-uid="${item.uid}" data-role="slider" min="${minD}" max="${maxD}" step="0.5" value="${Math.min(Math.max(item.appliedDosePerM2, minD), maxD)}" />

            <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-tertiary);" class="tabular">
              <span>Mín. manual: ${minD} mg/m²</span>
              <span>Máx. manual: ${maxD} mg/m²</span>
            </div>

            <div class="pct-buttons">
              <button type="button" class="pct-btn" data-uid="${item.uid}" data-pct="100">100% (${drug.standardDose})</button>
              <button type="button" class="pct-btn" data-uid="${item.uid}" data-pct="80">80% (${(drug.standardDose * 0.8).toFixed(1)})</button>
              <button type="button" class="pct-btn" data-uid="${item.uid}" data-pct="75">75% (${(drug.standardDose * 0.75).toFixed(1)})</button>
              ${presetsHtml}
              ${item.unlockedOverride ? `<button type="button" class="pct-btn" data-uid="${item.uid}" data-role="relock" style="border-color:var(--apple-amber); color:var(--apple-amber-dark);">🔒 Bloquear</button>` : ""}
            </div>
          </div>
        `;
      } else {
        controlHtml = `
          <div class="lock-panel">
            <div class="lock-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <span>Dosis Acotada por Manual Farmacológico</span>
            </div>
            <p style="font-size:12.5px; color:var(--text-secondary); line-height:1.45;">
              ${drug.lockReason || "Este fármaco tiene restricción de modificación libre según protocolo estándar."}
            </p>
            <div>
              <button type="button" class="btn btn-amber btn-sm" data-uid="${item.uid}" data-role="unlock">
                Desbloquear bajo criterio médico
              </button>
            </div>
          </div>
        `;
      }

      const volChipsHtml = (drug.volumes || [250]).map(v => `
        <button type="button" class="vol-chip tabular ${item.selectedVolume === v ? "active" : ""}" data-uid="${item.uid}" data-vol="${v}">${v} mL</button>
      `).join("");

      return `
        <article class="drug-work-card" data-work-drug="${drug.id}" data-work-uid="${item.uid}">
          <div class="selected-drug-banner">
            <div>
              <div style="display:flex; align-items:center; gap:9px; flex-wrap:wrap;">
                <span class="drug-order-pill tabular">${idx + 1}</span>
                <h3 style="font-size:20px; font-weight:800; letter-spacing:-0.02em;">${drug.name}</h3>
                <span class="badge-neutral metric-badge" style="margin-top:0;">${drug.category}</span>
                ${item.protocolNote ? `<span class="badge-blue metric-badge" style="margin-top:0;">${item.protocolNote}</span>` : ""}
              </div>
              <div class="manual-tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                <span>Manual: ${drug.manual}</span>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="text-align:right;">
                <div style="font-size:11.5px; color:var(--text-secondary); font-weight:600;">Dosis Estándar</div>
                <div class="tabular" style="font-size:16px; font-weight:700; color:var(--text-primary);">${drug.standardDose} mg/m²</div>
              </div>
              <button type="button" class="btn btn-subtle btn-sm" data-remove-work="${item.uid}" title="Quitar fármaco">&times;</button>
            </div>
          </div>

          <div class="dosing-hero">
            <div class="dosing-hero-grid">
              <div>${controlHtml}</div>

              <div class="result-callout">
                <div class="result-callout-label">Dosis Total Calculada (SC Du Bois)</div>
                <div class="result-callout-value tabular" data-total-for="${item.uid}">
                  ${state.bsaDubois > 0 ? finalMg.toFixed(2) + " mg" : "-- mg"}
                </div>
                <div class="result-callout-formula tabular" data-formula-for="${item.uid}">
                  ${state.bsaDubois > 0 ? `${item.appliedDosePerM2} mg/m² × ${state.bsaDubois.toFixed(2)} m² Du Bois (${pct.toFixed(0)}%)` : "Ingresa peso y talla válidos en el Paso 1"}
                </div>
                <div data-cap-for="${item.uid}" style="font-size:11.5px; color:var(--apple-amber-dark); font-weight:600; margin-top:6px;">
                  ${capApplied && state.bsaDubois > 0 ? `⚠️ Tope absoluto aplicado: ${drug.hardCapMg} mg máx. (sin tope: ${rawMg.toFixed(2)} mg)` : ""}
                </div>
              </div>
            </div>
          </div>

          <div class="section-micro-label">Evaluación Clínica Cruzada (${drug.name})</div>
          <div class="alerts-stack">${buildAlertsHtml(drug)}</div>

          <div class="section-micro-label">Guía de Dilución, Estabilidad y Administración</div>
          <div class="prep-grid">
            <div class="prep-tile compatible">
              <div class="prep-tile-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Solución Compatible
              </div>
              <div class="prep-tile-body">${drug.compatibleDiluent}</div>
              <div class="prep-tile-sub">${drug.compatibleSub || ""}</div>
            </div>

            <div class="prep-tile incompatible">
              <div class="prep-tile-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                Incompatibilidades Críticas
              </div>
              <div class="prep-tile-body">${drug.incompatibleDiluent}</div>
              <div class="prep-tile-sub">${drug.incompatibleSub || ""}</div>
            </div>

            <div class="prep-tile">
              <div class="prep-tile-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Volumen, Concentración y Tiempo
              </div>
              <div class="prep-tile-body">${item.selectedVolume} mL · ${drug.infusionTime}</div>
              <div class="volume-selector-row">${volChipsHtml}</div>
              <div class="prep-tile-sub tabular" data-conc-for="${item.uid}">
                ${conc > 0 ? `Concentración final estimada: ${conc.toFixed(3)} mg/mL en ${item.selectedVolume} mL` : "Ingresa antropometría para calcular concentración."}
              </div>
            </div>

            <div class="prep-tile">
              <div class="prep-tile-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Estabilidad, Fotosensibilidad y Filtros
              </div>
              <div class="prep-tile-body">${drug.stability}</div>
              <div class="prep-tile-sub">${drug.specialNotes || ""}</div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    attachWorkspaceListeners();
  }

  function updateSingleItemNumbers(uid) {
    const item = state.selectedItems.find(x => x.uid === uid);
    if (!item) return;
    const drug = getDrugById(item.drugId);
    if (!drug) return;

    const { rawMg, finalMg, capApplied, pct } = getComputedDoseData(item, drug);
    const totalEl = document.querySelector(`[data-total-for="${uid}"]`);
    const formulaEl = document.querySelector(`[data-formula-for="${uid}"]`);
    const capEl = document.querySelector(`[data-cap-for="${uid}"]`);
    const concEl = document.querySelector(`[data-conc-for="${uid}"]`);

    if (state.bsaDubois > 0) {
      if (totalEl) totalEl.textContent = `${finalMg.toFixed(2)} mg`;
      if (formulaEl) formulaEl.textContent = `${item.appliedDosePerM2} mg/m² × ${state.bsaDubois.toFixed(2)} m² Du Bois (${pct.toFixed(0)}%)`;
      if (capEl) {
        capEl.textContent = capApplied
          ? `⚠️ Tope absoluto aplicado: ${drug.hardCapMg} mg máx. (sin tope: ${rawMg.toFixed(2)} mg)`
          : "";
      }
      if (concEl) {
        const conc = item.selectedVolume > 0 ? (finalMg / item.selectedVolume) : 0;
        concEl.textContent = `Concentración final estimada: ${conc.toFixed(3)} mg/mL en ${item.selectedVolume} mL`;
      }
    }

    // Refresh overview tiles if multi-drug
    if (state.selectedItems.length > 1) {
      const overviewTiles = document.querySelectorAll(".regimen-overview-tile");
      state.selectedItems.forEach((it, idx) => {
        const dr = getDrugById(it.drugId);
        if (!dr || !overviewTiles[idx]) return;
        const dData = getComputedDoseData(it, dr);
        const divs = overviewTiles[idx].querySelectorAll("div");
        if (divs[2]) divs[2].textContent = state.bsaDubois > 0 ? `${dData.finalMg.toFixed(2)} mg` : "-- mg";
        if (divs[3]) divs[3].textContent = `${it.appliedDosePerM2} mg/m² (${dData.pct.toFixed(0)}%) · ${it.selectedVolume} mL`;
      });
    }
  }

  function attachWorkspaceListeners() {
    const ws = document.getElementById("selectedDrugsWorkspace");

    ws.querySelectorAll("[data-remove-work]").forEach(btn => {
      btn.addEventListener("click", () => {
        removeSelectionByUid(btn.dataset.removeWork);
      });
    });

    ws.querySelectorAll('[data-role="slider"]').forEach(slider => {
      slider.addEventListener("input", () => {
        const uid = slider.dataset.uid;
        const item = state.selectedItems.find(x => x.uid === uid);
        if (!item) return;
        item.appliedDosePerM2 = parseFloat(slider.value);
        const numInput = ws.querySelector(`[data-uid="${uid}"][data-role="num-input"]`);
        if (numInput) numInput.value = item.appliedDosePerM2;
        updateSingleItemNumbers(uid);
      });
    });

    ws.querySelectorAll('[data-role="num-input"]').forEach(numInput => {
      numInput.addEventListener("input", () => {
        const uid = numInput.dataset.uid;
        const item = state.selectedItems.find(x => x.uid === uid);
        if (!item) return;
        const val = parseFloat(numInput.value);
        if (!isNaN(val) && val > 0) {
          item.appliedDosePerM2 = val;
          const slider = ws.querySelector(`[data-uid="${uid}"][data-role="slider"]`);
          if (slider) {
            const minD = parseFloat(slider.min);
            const maxD = parseFloat(slider.max);
            slider.value = Math.min(Math.max(val, minD), maxD);
          }
          updateSingleItemNumbers(uid);
        }
      });
    });

    ws.querySelectorAll("[data-pct]").forEach(btn => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.uid;
        const item = state.selectedItems.find(x => x.uid === uid);
        if (!item) return;
        const drug = getDrugById(item.drugId);
        const pct = parseFloat(btn.dataset.pct);
        item.appliedDosePerM2 = parseFloat(((drug.standardDose * pct) / 100).toFixed(1));
        renderStep3();
      });
    });

    ws.querySelectorAll("[data-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.uid;
        const item = state.selectedItems.find(x => x.uid === uid);
        if (!item) return;
        item.appliedDosePerM2 = parseFloat(btn.dataset.preset);
        renderStep3();
      });
    });

    ws.querySelectorAll('[data-role="unlock"]').forEach(btn => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.uid;
        const item = state.selectedItems.find(x => x.uid === uid);
        if (!item) return;
        const drug = getDrugById(item.drugId);
        if (confirm(`CONFIRMACIÓN CLÍNICA:\n\n¿Desea habilitar el ajuste manual para ${drug.name} bajo responsabilidad y prescripción médica explícita?`)) {
          item.unlockedOverride = true;
          renderStep3();
        }
      });
    });

    ws.querySelectorAll('[data-role="relock"]').forEach(btn => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.uid;
        const item = state.selectedItems.find(x => x.uid === uid);
        if (!item) return;
        const drug = getDrugById(item.drugId);
        item.unlockedOverride = false;
        item.appliedDosePerM2 = drug.standardDose;
        renderStep3();
      });
    });

    ws.querySelectorAll("[data-vol]").forEach(chip => {
      chip.addEventListener("click", () => {
        const uid = chip.dataset.uid;
        const item = state.selectedItems.find(x => x.uid === uid);
        if (!item) return;
        item.selectedVolume = parseInt(chip.dataset.vol, 10);
        renderStep3();
      });
    });
  }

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
    toggleDrugSelection(newDrug.id);
  });

  // Printable Preparation Sheet Logic (Multi-Drug Complete Sheet)
  const printModal = document.getElementById("printModal");

  function openPrintSheet() {
    if (state.selectedItems.length === 0) {
      alert("Selecciona al menos un medicamento antes de generar la Hoja de Mezcla.");
      return;
    }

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

    const proto = state.activeProtocolId ? PROTOCOLS.find(p => p.id === state.activeProtocolId) : null;

    const drugsBlocksHtml = state.selectedItems.map((item, idx) => {
      const drug = getDrugById(item.drugId);
      if (!drug) return "";
      const { finalMg, pct, capApplied } = getComputedDoseData(item, drug);
      const conc = item.selectedVolume > 0 && state.bsaDubois > 0 ? (finalMg / item.selectedVolume) : 0;

      const tmpDiv = document.createElement("div");
      tmpDiv.innerHTML = buildAlertsHtml(drug);
      const alertsPlain = tmpDiv.innerText.trim();

      return `
        <div class="print-drug-block">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:8px; flex-wrap:wrap;">
            <div>
              <strong style="font-size:14.5px;">#${idx + 1} · ${drug.name}</strong>
              <span style="font-size:12px; color:#6E6E73;">(${drug.category}) ${item.protocolNote ? `— ${item.protocolNote}` : ""}</span>
            </div>
            <div style="background:#EBF4FF; border:1px solid #B8D8FF; padding:4px 10px; border-radius:6px;" class="tabular">
              <span style="font-size:11px; color:#0071E3; font-weight:700;">DOSIS TOTAL: </span>
              <strong style="font-size:14px; color:#0071E3;">${finalMg.toFixed(2)} mg</strong>
              <span style="font-size:11px; color:#3A3A3C;"> (${item.appliedDosePerM2} mg/m² · ${pct.toFixed(0)}%${capApplied ? " · Tope aplicado" : ""})</span>
            </div>
          </div>

          <div style="font-size:11.5px; color:#3A3A3C; margin-bottom:8px;">
            <strong>Manual de Referencia:</strong> ${drug.manual}
          </div>

          <table style="width:100%; border-collapse:collapse; font-size:12px;">
            <tr>
              <td style="padding:5px 8px; border:1px solid #E5E5EA; width:28%; background:#F9F9FB;"><strong>Vehículo Compatible</strong></td>
              <td style="padding:5px 8px; border:1px solid #E5E5EA;">${drug.compatibleDiluent} ${drug.compatibleSub ? `— ${drug.compatibleSub}` : ""}</td>
            </tr>
            <tr>
              <td style="padding:5px 8px; border:1px solid #E5E5EA; background:#FFF2F1; color:#A80010;"><strong>Incompatibilidades</strong></td>
              <td style="padding:5px 8px; border:1px solid #E5E5EA; color:#A80010;">${drug.incompatibleDiluent} ${drug.incompatibleSub ? `— ${drug.incompatibleSub}` : ""}</td>
            </tr>
            <tr>
              <td style="padding:5px 8px; border:1px solid #E5E5EA; background:#F9F9FB;"><strong>Volumen y Concentración</strong></td>
              <td style="padding:5px 8px; border:1px solid #E5E5EA;" class="tabular">${item.selectedVolume} mL · Concentración resultante: <strong>${conc.toFixed(3)} mg/mL</strong></td>
            </tr>
            <tr>
              <td style="padding:5px 8px; border:1px solid #E5E5EA; background:#F9F9FB;"><strong>Tiempo de Infusión</strong></td>
              <td style="padding:5px 8px; border:1px solid #E5E5EA;">${drug.infusionTime}</td>
            </tr>
            <tr>
              <td style="padding:5px 8px; border:1px solid #E5E5EA; background:#F9F9FB;"><strong>Estabilidad / Filtros</strong></td>
              <td style="padding:5px 8px; border:1px solid #E5E5EA;">${drug.stability} ${drug.specialNotes ? `| ${drug.specialNotes}` : ""}</td>
            </tr>
            <tr>
              <td style="padding:5px 8px; border:1px solid #E5E5EA; background:#F9F9FB;"><strong>Alertas Clínicas</strong></td>
              <td style="padding:5px 8px; border:1px solid #E5E5EA;">${alertsPlain}</td>
            </tr>
          </table>
        </div>
      `;
    }).join("");

    document.getElementById("printSheetContent").innerHTML = `
      <div class="print-header">
        <div>
          <div style="font-size:18px; font-weight:800; letter-spacing:-0.02em;">CENEIT-Medicamentos</div>
          <div style="font-size:12.5px; color:#6E6E73;">Hoja de Cálculo Oncológico (Fórmula Du Bois) y Preparación de Mezclas Intravenosas</div>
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
        ${proto ? `<div style="margin-top:6px; font-size:12.5px; color:#0071E3;"><strong>Esquema Seleccionado:</strong> ${proto.name} — ${proto.sequenceNote}</div>` : ""}
      </div>

      <div class="print-section">
        <div class="print-section-title">2. Prescripción Calculada e Instrucciones de Mezcla (${state.selectedItems.length} ${state.selectedItems.length === 1 ? "fármaco" : "fármacos"})</div>
        ${drugsBlocksHtml}
      </div>

      <div class="print-signatures">
        <div class="sig-line">Validación Médica / Prescriptor (Nombre, Cédula y Firma)</div>
        <div class="sig-line">Validación Farmacéutica / Central de Mezclas (Nombre y Firma)</div>
      </div>

      <div class="print-disclaimer">
        <strong>AVISO CLÍNICO:</strong> Documento generado por <strong>CENEIT-Medicamentos</strong> utilizando la fórmula de Superficie Corporal de <strong>Du Bois &amp; Du Bois</strong> (redondeada a 2 decimales) como herramienta de apoyo al cálculo antropométrico y farmacéutico. No sustituye el juicio clínico ni los protocolos institucionales vigentes; requiere validación independiente de dosis, laboratorio y estabilidad antes de su preparación y administración al paciente.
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
  renderActiveSelectionBar();
  renderDrugCatalog();
  calculateAnthropometrics();
})();
