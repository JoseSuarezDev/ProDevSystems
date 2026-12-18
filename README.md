# ProDev Systems — Sitio Web Corporativo

Sitio web oficial de **ProDev Systems**, empresa de desarrollo de software a medida, landing pages, automatización y APIs, aplicaciones móviles, tiendas online y soporte técnico continuo.

🌐 **Sitio en vivo:** [https://prodevsystems.netlify.app/](https://prodevsystems.netlify.app/)

Diseñado como sitio estático de alto rendimiento, listo para desplegarse en **Netlify** en cuestión de segundos sin pasos de compilación.

## Estructura del proyecto

```text
├── index.html          # Página principal corporativa
├── portafolio.html     # Portafolio y trayectoria profesional (empresas de la hoja de vida)
├── 404.html            # Página de error personalizada (detectada automáticamente por Netlify)
├── netlify.toml        # Configuración de despliegue, caché y cabeceras de seguridad
├── robots.txt          # Reglas de rastreo para buscadores
├── sitemap.xml         # Mapa del sitio para SEO
├── .gitignore          # Excluye imágenes originales pesadas y PDF privados
└── assets/
    ├── css/styles.css  # Sistema de diseño (modo oscuro / modo claro)
    ├── js/main.js      # Interactividad, modal de servicios y formulario
    └── img/            # Logotipos, banners e imágenes de servicios optimizadas
```

## Cómo publicar en Netlify

### Opción 1: Desde GitHub (recomendada — despliegues automáticos)

1. Crea un repositorio en GitHub (puede ser público o privado, por ejemplo `ProDevSystems`) y sube el proyecto:

```bash
git init
git branch -M main
git add .
git commit -m "Sitio inicial de ProDev Systems"
git remote add origin https://github.com/<tu-usuario>/ProDevSystems.git
git push -u origin main
```

2. Inicia sesión en [Netlify](https://app.netlify.com/) → **Add new site** → **Import an existing project** → selecciona **GitHub** y elige tu repositorio `ProDevSystems`.
3. Netlify detectará automáticamente `netlify.toml` (sin comando de build y carpeta de publicación `.`). Haz clic en **Deploy site**.
4. Para elegir una URL limpia (por ejemplo `prodevsystems.netlify.app`), entra en **Site configuration → Site details → Change site name**.

### Opción 2: Publicación instantánea (Drag & Drop)

1. Crea una carpeta temporal solo con `index.html`, `404.html`, `netlify.toml` y la carpeta `assets/` (sin incluir `images/` ni `Profile.pdf`).
2. Arrástrala directamente a [app.netlify.com/drop](https://app.netlify.com/drop) y tu sitio quedará en línea al instante.

> Las etiquetas Open Graph (`og:image`, `twitter:image`), `robots.txt` y `sitemap.xml` ya están configuradas para `https://prodevsystems.netlify.app/`.
