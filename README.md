# CENEIT-Medicamentos (v4 — Redondeo Exacto a 2 Decimales en SC Du Bois + Selección Múltiple)

Aplicación web estática de soporte clínico para el **cálculo antropométrico y dosificación de medicamentos oncológicos**, diseñada con estética minimalista inspirada en **Apple Health / iOS 18**.

## Corrección Aplicada en esta Versión (v4)

- **Concordancia Exacta con Cálculo Manual (`app.js`):** La Superficie Corporal de **Du Bois & Du Bois** (`0.007184 × Peso^0.425 × Talla^0.725`) se redondea a **2 decimales** (`Number(rawDubois.toFixed(2))`) antes de multiplicarse por la dosis en `mg/m²`.
  - Ejemplo de verificación ($70\text{ kg}$, $180\text{ cm}$, Oxaliplatino $85\text{ mg/m}^2$): $\text{SC Du Bois} = 1.89\text{ m}^2 \rightarrow 85 \times 1.89 = \mathbf{160.65\text{ mg}}$ exactos.
- Conserva todas las funciones de **selección múltiple** por esquema (*Carboplatino + Paclitaxel*, *mFOLFOX6*, *FOLFIRI*, *Esquema AC*) y por fármaco individual, el alta persistente en `localStorage` y la **Hoja de Mezcla** imprimible.
