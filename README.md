# DediLove

Aplicación web full-stack construida con **Next.js**, **Firebase (Auth + Firestore)** y **PayPal** para crear y compartir dedicatorias digitales personalizadas, con soporte de álbumes privados protegidos por contraseña y suscripción Premium en tiempo real.

## Características principales

* **Creación de dedicatorias con estilos editoriales:** Selector de tipografías (`editorial`, `moderna`, `romana`) y acabados de papel (`rose-silk`, `gold-foil`, `stardust`, `velvet`) sincronizados entre la vista de creación, el feed y la lectura.
* **Álbumes privados con cupo por plan:** Control de acceso por contraseña, subida de fotos con validación de límite en servidor (`/api/album/guardar`) y contador de uso (`usados / maximo`) sin bloquear dedicatorias estándar.
* **Persistencia reactiva del estado Premium:** Sincronización en tiempo real de `usuarios/{uid}` mediante `onSnapshot` en `AuthContext`, conservando `getIdToken()` para endpoints protegidos.
* **Espacio de perfil y navegación:** Gestión de dedicatorias creadas y guardadas, modo noche y rutas protegidas con reglas de seguridad de Firestore (lectura restringida al propietario; escrituras críticas reservadas al backend).

## Stack tecnológico

* **Frontend:** Next.js (App Router), React, Tailwind CSS
* **Autenticación y base de datos:** Firebase Authentication, Cloud Firestore, Firebase Admin SDK (rutas de servidor)
* **Pagos:** PayPal Subscriptions / Checkout (entorno Sandbox configurable a producción)

## Arquitectura relevante

```text
├── app/
│   ├── crear/page.js          # Editor, selector de estilos y control de álbum privado
│   ├── perfil/page.js         # Dedicatorias creadas, guardadas y álbumes
│   └── api/
│       ├── album/guardar/     # Validación de cupo y persistencia de álbumes
│       └── dedicatoria/borrar/
├── context/
│   └── AuthContext.js         # Sesión + listener onSnapshot en usuarios/{uid}
└── lib/
    ├── firebase.js            # Inicialización segura de app, db, auth y GoogleAuthProvider
    └── estilos.js             # Mapeo de clases para textos y fondos de papel