
EJDev — Portafolio de Edinson Rosadio Carrillo

Portafolio web personal de Edinson Javier Rosadio Carrillo (EJDev), diseñador gráfico y desarrollador web en Lima, Perú. Diseñado con enfoque mobile-first, modo claro/oscuro persistente, menú lateral desplegable, contacto directo por WhatsApp y suscripción a newsletter.

Características principales

• Diseño adaptable (mobile-first). Vista base optimizada para celulares con puntos de quiebre en 768px (tablets), 1024px (laptops) y 1280px (monitores grandes).
• Modo claro y modo oscuro. Cambio de paleta mediante variables CSS en :root y body.modo-oscuro, cambio automático del logotipo en la cabecera y guardado de preferencia en localStorage.
• Menú de navegación desplegable. Navegación suave hacia las secciones #home, #about, #portafolio y #contacto, con cierre automático al elegir un enlace, hacer clic fuera o presionar la tecla Escape.
• Galería de proyectos web. Tarjetas en cuadrícula para Mungraf.pe, Agenda de tareas, Encriptador de Texto - Alura y Amigo Secreto.
• Contacto directo por WhatsApp. Botón con mensaje prellenado generado mediante encodeURIComponent().
• Suscripción al newsletter. Formulario conectado a Formspree mediante fetch() con respuesta en línea, campo trampa _gotcha, espera mínima tras cargar la página y pausa entre envíos.

Tecnologías utilizadas

• HTML5 semántico y metadatos de SEO y vista previa social.
• CSS3 con variables personalizadas, Flexbox, CSS Grid y animaciones.
• JavaScript puro para menú, tema, enlaces dinámicos y envío asíncrono del formulario.
• Google Fonts (Caveat y Montserrat).
• Font Awesome 6 para iconografía.
• Formspree para recibir las suscripciones por correo electrónico.

Estructura del proyecto

• index.html — Estructura principal del sitio y secciones.
• css/style.css — Estilos base mobile-first, variables de tema y media queries.
• js/app.js — Lógica del menú desplegable, modo oscuro, WhatsApp y formulario.
• img/ — Logotipos SVG, foto de perfil, ilustración principal y capturas de proyectos.
• EDINSON-ROSADIO-CARRILLO-2026.pdf — Currículum descargable desde la sección principal.
• .nojekyll — Archivo vacío para servir el sitio estático directo en GitHub Pages.

Uso local y configuración

1. Clona o descarga el repositorio en tu equipo.
2. Abre la carpeta en Visual Studio Code e inicia un servidor local (por ejemplo, con la extensión Live Server) para probar el envío con fetch().
3. Reemplaza TU_ID en el atributo action de #form-suscripcion por el identificador real de tu formulario en Formspree y restringe tu dominio en los ajustes del servicio.
4. Verifica que todas las rutas de estilos, scripts e imágenes usen ./ para que funcionen dentro de la subcarpeta de GitHub Pages.

Autor

Edinson Javier Rosadio Carrillo — Lima, Perú.
