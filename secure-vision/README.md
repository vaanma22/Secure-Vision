# Secure Vision

Sitio web estático multipágina para Secure Vision, empresa de videovigilancia en Zarumilla, Tumbes.

## Estructura

```text
secure-vision/
├── index.html
├── servicios.html
├── empresa.html
├── contacto.html
├── assets/
│   ├── css/styles.css
│   ├── images/secure-vision-logo.png
│   ├── images/secure-vision-flyer.png
│   └── js/
└── README.md
```

## Uso local

Abre `index.html` directamente en un navegador. Tailwind CSS, Font Awesome, las fuentes y la imagen del hero se cargan desde CDN, por lo que se requiere conexión a internet para ver el diseño completo.

## Antes de publicar

En `assets/js/landing.js`, completa `SITE_CONFIG.whatsappNumber` con el número del negocio usando código de país y solo dígitos. El correo de contacto se obtuvo del afiche: `securevision.contacto@gmail.com`.

El formulario abre el mensaje en WhatsApp cuando se configura el número; en caso contrario, prepara un correo para la dirección indicada. No envía datos a un servidor ni almacena información. Para procesar consultas sin depender del correo o WhatsApp del visitante, conecta un backend o un servicio de formularios.

Los precios publicados son referenciales y deben confirmarse después de evaluar el lugar, los equipos y el alcance del trabajo. El número telefónico visible en el afiche está parcialmente oculto, por eso no se ha inventado ni publicado.