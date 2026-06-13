# Inspector AdTech · Simulador interactivo de una impresión programática

Proyecto estático para GitHub Pages creado con HTML, CSS y JavaScript Vanilla.

## Qué incluye

- Web simulada con un slot 300x250.
- Réplica visual de Chrome DevTools Network.
- Ecosistema programático animado: Publisher, Header Bidding, GAM, SSP, Exchange, DSP y Advertiser.
- Panel de aprendizaje paso a paso.
- Modo profesor con analogías, preguntas, errores frecuentes y respuestas sugeridas.
- Modo práctica con retos para DevTools reales.
- Sistema XP, niveles e insignias.
- Estado persistente con localStorage.

## Estructura

```text
/
├── index.html
├── styles.css
├── script.js
├── data/
│   └── tutorial.js
├── assets/
│   ├── icons/
│   ├── banners/
│   └── logos/
└── README.md
```

## Cómo ejecutarlo en local

Abre `index.html` directamente en Chrome o usa una extensión tipo Live Server en VSCode.

## Cómo subirlo a GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube todos los archivos manteniendo esta estructura.
3. Entra en `Settings` → `Pages`.
4. En `Build and deployment`, selecciona:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Guarda y espera a que GitHub genere la URL.

## Cómo ampliar el simulador

Edita `data/tutorial.js`.

Cada paso está definido como un objeto dentro de `steps`. Puedes añadir:

- nuevos pasos,
- nuevas peticiones Network,
- nuevos conceptos,
- nuevos retos,
- nuevas notas docentes.

Ejemplo:

```javascript
{
  id: "nuevo-paso",
  title: "Nuevo paso",
  short: "Nuevo",
  xp: 50,
  bannerState: "loading",
  activeActors: ["Publisher", "Google Ad Manager"],
  requests: [
    { name: "example", status: "200", type: "xhr", domain: "example.com", size: "1 KB", time: "50 ms" }
  ],
  objective: "Objetivo del paso",
  explanation: "Explicación sencilla",
  concepts: ["Concepto 1", "Concepto 2"],
  observation: "Qué mirar en DevTools reales",
  challenge: "Mini reto",
  teacher: {
    analogy: "Analogía",
    question: "Pregunta",
    mistake: "Error frecuente",
    answer: "Respuesta sugerida"
  }
}
```

## Nota didáctica

La simulación usa dominios y peticiones ficticias inspiradas en patrones reales de publicidad digital. No ejecuta llamadas reales a Google Ad Manager ni a partners programáticos.
