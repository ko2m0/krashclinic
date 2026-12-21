# 🚨 KRASH CLINIC // PROTOCOLO DIGITAL

> *"La misión es la colisión. Frecuencias de alto impacto. Sin modo seguro."*

**Krash Clinic** no es solo un sitio web; es un *crash test* audiovisual. Una landing page de alto rendimiento diseñada para un proyecto de música electrónica y rock, construida sobre metáforas de impacto vehicular, estética industrial y la filosofía de J.G. Ballard.

El maniquí sobrevive para que otros aprendan. Aquí no hay público. Hay sobrevivientes.

---

## ⚡ Características Principales

*   **Motor de Audio Personalizado:** Reproductor persistente con visualizador de forma de onda, transición automática entre tracks y manejo inteligente de políticas de *autoplay* del navegador.
*   **Estética Ballardiana:** Diseño brutalista, tipografía condensada, texturas de concreto, cuadrículas de *crash test* y paleta de colores de impacto (naranja neón / rojo óxido / asfalto).
*   **Motion Design Cinemático:** Animaciones de entrada y scroll reveladas con **GSAP** y **ScrollTrigger**. Canvas interactivo con red de partículas en el Hero.
*   **Arquitectura Ligera:** Cero *bloat*. HTML5 semántico, CSS3 con Custom Properties y Vanilla JS. Sin frameworks pesados.
*   **Totalmente Responsivo:** Grid adaptativo que reorganiza el layout de "impacto" a "supervivencia" en móviles.
*   **Formulario Integrado:** Configurado nativamente para **Netlify Forms** (o adaptable a Formspree/EmailJS).

---

## 🛠️ Stack Tecnológico

| Tecnología | Uso |
| :--- | :--- |
| **HTML5** | Estructura semántica y accesible. |
| **CSS3** | Diseño, variables, grid, flexbox y animaciones. |
| **JavaScript (ES6+)** | Lógica del reproductor, canvas y eventos. |
| **GSAP** | Animaciones complejas y scroll-triggered. |
| **Netlify** | Hosting, formularios y despliegue continuo. |

---

## 📂 Estructura del Proyecto

```text
krash-clinic-landing/
├── index.html              # Punto de entrada.
├── netlify.toml            # Configuración de headers y caché.
├── package.json            # Scripts para servidor local.
└── assets/
    ├── css/
    │   └── styles.css      # Todo el sistema de diseño.
    ├── js/
    │   └── main.js         # Motor del sitio (Audio, GSAP, Canvas).
    ├── img/
    │   ├── logo.svg        # Emblema fracturado.
    │   ├── covers/         # Portadas de los tracks (1280x800).
    │   └── og-cover.jpg    # Imagen para compartir en redes.
    ├── audio/              # Archivos .mp3, .webm u .ogg.
    ├── video/              # Loop de fondo del Hero (< 5MB).
    └── downloads/          # Rider técnico, fotos, EPK.