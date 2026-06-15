# SportClub - Evaluación 3 Front End

Proyecto realizado para la Evaluación N°3 de Front End.

La aplicación corresponde a un sistema para un club deportivo, desarrollado con React y conectado al backend entregado durante la asignatura.

## Integrante

José Villalobos

## Descripción

SportClub permite que los usuarios puedan registrarse, iniciar sesión y acceder a distintas funciones dependiendo del rol que tengan dentro del sistema.

Los roles disponibles son:

* Usuario
* Coach
* Administrador

Cada rol tiene su propio panel y color principal:

* Usuario: azul
* Coach: verde
* Administrador: rojo

## Funcionalidades

### Funciones generales

* Registro de usuarios.
* Inicio de sesión conectado al backend.
* Cierre de sesión.
* Sesión guardada en LocalStorage.
* Rutas protegidas.
* Validación de acceso según el rol.
* Visualización y edición del perfil personal.

### Usuario

* Dashboard de usuario.
* Visualización de clases disponibles.
* Reserva de clases.
* Cancelación de reservas.
* Visualización de sus reservas.

Las clases y reservas se utilizan como información demostrativa dentro del frontend.

### Coach

* Dashboard de coach.
* Listado de alumnos.
* Buscador de alumnos.
* Visualización de clases asignadas.

### Administrador

* Dashboard de administrador.
* Listado de usuarios.
* Creación de usuarios.
* Edición de usuarios.
* Eliminación de usuarios.
* Visualización de roles del sistema.
* Reporte general de usuarios.

La creación y edición se realiza mediante un modal de React-Bootstrap. Para las confirmaciones y mensajes se utiliza SweetAlert2.

## Tecnologías utilizadas

### Frontend

* React
* Vite
* JavaScript
* React Router DOM
* Bootstrap
* React-Bootstrap
* SweetAlert2
* Fetch API
* LocalStorage

### Backend

* Node.js
* Express
* SQLite
* Sequelize
* JWT

## Estructura general

```txt
eva3front/
├── backend/
├── frontend/
└── README.md
```

La carpeta `backend` contiene la API entregada para la asignatura.

La carpeta `frontend` contiene la aplicación desarrollada con React.

## Estructura principal del frontend

```txt
frontend/
├── public/
│   └── assets/
└── src/
    ├── components/
    ├── layouts/
    ├── pages/
    │   ├── admin/
    │   ├── coach/
    │   └── user/
    ├── routes/
    ├── services/
    ├── App.jsx
    └── main.jsx
```

## Instalación

Para utilizar el proyecto se deben instalar las dependencias del backend y del frontend.

### Backend

Abrir una terminal dentro de la carpeta principal y ejecutar:

```bash
cd backend
npm install
```

Para iniciar el backend:

```bash
npm run dev
```

El servidor queda funcionando en:

```txt
http://localhost:3000
```

### Frontend

Abrir otra terminal y ejecutar:

```bash
cd frontend
pnpm install
```

Para iniciar el frontend:

```bash
pnpm dev
```

La aplicación queda disponible en:

```txt
http://localhost:5173
```

## Ejecución del proyecto

El backend y el frontend deben mantenerse ejecutándose al mismo tiempo.

Terminal del backend:

```bash
cd backend
npm run dev
```

Terminal del frontend:

```bash
cd frontend
pnpm dev
```

Después se debe abrir en el navegador:

```txt
http://localhost:5173
```

## Usuarios de prueba

### Usuario

```txt
Correo: user1@demo.cl
Contraseña: 12345678
```

### Coach

```txt
Correo: coach1@demo.cl
Contraseña: 12345678
```

### Administrador

```txt
Correo: admin1@demo.cl
Contraseña: 12345678
```

## Rutas principales

### Rutas públicas

```txt
/
/login
/register
```

### Usuario

```txt
/user/dashboard
/user/classes
/user/reservations
/profile
```

### Coach

```txt
/coach/dashboard
/coach/students
/coach/classes
/profile
```

### Administrador

```txt
/admin/dashboard
/admin/users
/admin/roles
/admin/reports
/profile
```

## Servicios principales

El frontend se comunica con el backend mediante servicios separados.

```txt
authService.js
userService.js
reservationService.js
```

`authService.js` administra el login, registro, sesión y perfil.

`userService.js` contiene las operaciones del CRUD de usuarios.

`reservationService.js` administra las clases y reservas demostrativas del usuario.

## Consideraciones

Para que el login, registro, perfil y gestión de usuarios funcionen correctamente, el backend debe estar iniciado.

Las rutas privadas están protegidas. Un usuario o coach no puede ingresar a las páginas exclusivas del administrador.
