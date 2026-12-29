---
title: "Claude guarda tus datos de acceso e inicia sesión en sitios web por ti"
summary: "Anthropic permite que Claude guarde los accesos a sitios web e inicie sesión por ti, incluso en tareas programadas que se ejecutan mientras no estás."
note: "Anunciado el 22 de diciembre en la cuenta de X de Claude; la cobertura se fechó el 23 de diciembre en Asia. Beta, solo en EE. UU., planes Pro, Max y Ultra."
before:
  text: "Cuando una tarea del navegador llegaba a una página de inicio de sesión, el agente se detenía y esperaba a que escribieras la contraseña o aprobaras un código, así que todo lo que estaba tras un inicio de sesión había que vigilarlo."
  alt: "A altas horas de la noche, la persona cansada mira cómo la pantalla del agente de navegador se detiene en un aviso de inicio de sesión esperando la contraseña."
after:
  text: "Anthropic añadió los accesos guardados en beta: escribes la contraseña una vez en una tarjeta de inicio de sesión, eliges «Preguntar cada vez» o «Permitir siempre», y Claude inicia sesión en ese sitio exacto por su cuenta. Con «Permitir siempre», una tarea programada puede iniciar sesión y trabajar mientras no estás."
  alt: "Por la mañana, la misma persona se relaja con un café mientras el agente de navegador muestra una página con sesión iniciada y una tarea programada terminada."
---
En el modo predeterminado «Preguntar cada vez», cada inicio de sesión necesita la aprobación con una passkey y el acceso queda bloqueado con esa passkey; «Permitir siempre» guarda la clave con Anthropic y deja que Claude inicie sesión y actúe en ese sitio sin preguntar primero. Las contraseñas van directamente a la página de inicio de sesión del sitio, no al chat, se cifran con AES-256-GCM, se borran 90 días después de guardarse por última vez y no se usan para entrenar modelos. Anthropic puede ver el sitio y el nombre de usuario, y hay un solo acceso por sitio. No está disponible en Claude para Android, Claude para Windows ni Claude en Chrome.
