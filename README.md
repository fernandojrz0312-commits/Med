# CENEIT-Medicamentos (v2 — Fórmula Du Bois)

Aplicación web estática de soporte clínico para el **cálculo antropométrico y dosificación de medicamentos oncológicos**, diseñada con estética minimalista inspirada en **Apple Health / iOS 18**.

## Estructura de Archivos

```text
CENEIT-Medicamentos/
├── index.html   # Estructura semántica y modales de usuario/impresión
├── style.css    # Sistema de diseño Apple Health, glassmorphism y estilos @media print
├── app.js       # Motor de cálculo (IMC, Du Bois principal, Mosteller ref.), vademécum y localStorage
└── README.md    # Documentación del proyecto
```

## Actualización en esta Versión (v2)

- **Fórmula Principal de Superficie Corporal (Du Bois & Du Bois):** Todas las dosis oncológicas (`mg/m² × SC`), concentraciones finales (`mg/mL`), esquemas combinados (`mFOLFOX6`, `FOLFIRI`, `Esquema AC`, `Carboplatino + Paclitaxel`), alertas de `SC > 2.0 m²` y la **Hoja de Preparación de Mezcla** emplean la ecuación de **Du Bois & Du Bois** (`0.007184 × Peso^0.425 × Talla^0.725`), mostrando **Mosteller** como indicador secundario de referencia.

## Ejecución y Despliegue

- **Local:** Extraer el archivo `.zip` y abrir `index.html` directamente en cualquier navegador moderno.
- **GitHub Pages:** Subir los archivos `index.html`, `style.css`, `app.js` y `README.md` a la rama `main` de un repositorio y habilitar GitHub Pages en *Settings → Pages*.
