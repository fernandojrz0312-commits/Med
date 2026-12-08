# CENEIT-Medicamentos

Aplicación web estática de soporte clínico para el **cálculo antropométrico y dosificación de medicamentos oncológicos**, diseñada con estética minimalista inspirada en **Apple Health / iOS 18**.

## Estructura de Archivos

```text
CENEIT-Medicamentos/
├── index.html   # Estructura semántica y modales de usuario/impresión
├── style.css    # Sistema de diseño Apple Health, glassmorphism y estilos @media print
├── app.js       # Motor de cálculo (IMC, Mosteller, Du Bois), vademécum y localStorage
└── README.md    # Documentación del proyecto
```

## Funcionalidades Principales

1. **Antropometría en Tiempo Real:**
   - Cálculo de **Índice de Masa Corporal (IMC)** con clasificación clínica OMS.
   - Cálculo de **Superficie Corporal (SC)** mediante la fórmula estándar de **Mosteller** (`√[(cm × kg) / 3600]`) y referencia **Du Bois**.
   - Selector de 5 condiciones clínicas relevantes (*Diabetes Mellitus*, *Insuficiencia Renal*, *Insuficiencia Hepática*, *Cardiopatía / Sobrecarga Hídrica* y *Alergia a Derivados de Platino / Cremophor*).
2. **Vademécum Oncológico Trazable y Esquemas Combinados:**
   - 10 fármacos precargados (**Oxaliplatino, Irinotecán, Paclitaxel, Carboplatino, 5-Fluorouracilo, Cisplatino, Gemcitabina, Doxorrubicina, Ciclofosfamida y Vincristina**) con cita explícita de su manual farmacológico de referencia (*SEFH/GEDEFO, BC Cancer Drug Manual, Fichas Técnicas AEMPS/FDA, NCCN e ISMP*).
   - Esquemas combinados rápidos (**mFOLFOX6, FOLFIRI, Esquema AC y Carboplatino + Paclitaxel**).
   - Módulo para agregar nuevos fármacos persistentes en `localStorage`.
3. **Dosificación Controlada y Guía de Central de Mezclas:**
   - Ajuste por rango válido del manual (`100%`, `80%`, `75%` o control deslizante) o bloqueo por tope fijo (ej. tope absoluto de `2.0 mg` en Vincristina) con desbloqueo bajo confirmación médica.
   - Cálculo automático de concentración final (`mg/mL`) según el volumen de dilución seleccionado, compatibilidades, incompatibilidades críticas y generación de **Hoja de Mezcla imprimible**.

## Ejecución y Despliegue

- **Local:** Extraer el archivo `.zip` y abrir `index.html` directamente en cualquier navegador moderno.
- **GitHub Pages:** Subir los archivos `index.html`, `style.css`, `app.js` y `README.md` a la rama `main` de un repositorio y habilitar GitHub Pages en *Settings → Pages*.
