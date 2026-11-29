# 🔐 Laboratorio 1: Autenticación con Firebase

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Authentication](https://img.shields.io/badge/Firebase%20Authentication-Enabled-orange?style=for-the-badge)

---

## 📖 Descripción del Proyecto

Este proyecto corresponde al **Laboratorio 1: Autenticación con Firebase**, desarrollado como parte de las actividades prácticas de la asignatura.

La aplicación implementa un sistema básico de autenticación utilizando **Firebase Authentication**, permitiendo:

* Registro de usuarios mediante correo electrónico y contraseña.
* Inicio de sesión.
* Gestión de sesiones.
* Protección de páginas privadas.
* Cierre de sesión.

El objetivo principal es comprender el funcionamiento de una plataforma **Backend as a Service (BaaS)** y la integración de servicios de autenticación en aplicaciones web utilizando HTML, CSS y JavaScript.

---

## 👨‍🎓 Información del Estudiante

| Campo              | Información |
| ------------------ | ----------- |
| Nombre(s) | Edward Alberto |
| Apellido(s) | Girón Cárdenas |
| Correo Electrónico | edward.gironc@gmail.com |
| Asignatura | Desarrollo Web 1 |
| Docente | Vladimir Mate |
| Fecha de Entrega | 29 de noviembre de 2026 |

---

## 🎯 Objetivos del Laboratorio

* Comprender el concepto de Backend as a Service (BaaS).
* Integrar Firebase en una aplicación web.
* Implementar autenticación mediante correo electrónico y contraseña.
* Gestionar sesiones de usuario.
* Proteger recursos y páginas privadas.

---

## 🛠️ Tecnologías Utilizadas

* HTML5
* CSS3
* JavaScript (ES Modules)
* Firebase Authentication
* Visual Studio Code
* Live Server

---

## 📁 Estructura del Proyecto

```text
firebase-auth-lab/
│
├── index.html
├── registro.html
├── dashboard.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── app.js
├── README.md
└── evidencias/
    └── (seis capturas de las pruebas)
```

---

## 🚀 Funcionalidades Implementadas

* [x] Registro de usuarios
* [x] Inicio de sesión
* [x] Gestión de sesión
* [x] Protección de páginas privadas
* [x] Cierre de sesión

---

## 🔄 Flujo de la Aplicación

```text
Registro
    ↓
Inicio de Sesión
    ↓
Dashboard
    ↓
Cerrar Sesión
```

---

## 🔥 Configuración de Firebase

El proyecto utiliza Firebase Authentication mediante el proveedor:

```text
Correo electrónico / Contraseña
```

La configuración específica del proyecto se encuentra definida en:

```text
js/app.js
```

---

## 📸 Capturas de Pantalla

### Registro de Usuario

La aplicación mostró la confirmación del registro del usuario de prueba.

![Registro de Usuario](evidencias/01-registro-exitoso.webp)

### Verificación del usuario en Firebase

Se verificó la existencia del usuario registrado en Firebase Authentication.

![Verificación del usuario en Firebase](evidencias/02-usuario-en-firebase.webp)

### Inicio de Sesión

La aplicación confirmó el inicio de sesión exitoso.

![Inicio de Sesión](evidencias/03-inicio-sesion-exitoso.webp)

### Dashboard

El panel privado mostró el correo electrónico del usuario autenticado.

![Dashboard](evidencias/04-panel-privado.webp)

### Cierre de sesión

Al cerrar sesión, la aplicación redirigió al formulario de inicio de sesión.

![Cierre de sesión](evidencias/05-cierre-sesion.webp)

### Protección del panel privado

Tras intentar acceder directamente al panel privado sin sesión activa, se observó la página de inicio de sesión.

![Protección del panel privado](evidencias/06-proteccion-panel-privado.webp)

---

## 📚 Conceptos Aprendidos

* Firebase
* Firebase Authentication
* Backend as a Service (BaaS)
* Autenticación de usuarios
* Gestión de sesiones
* Protección de rutas
* Integración de APIs

---

## ✍️ Observaciones

La aplicación se ejecutó localmente mediante Live Server y se realizaron pruebas de registro, autenticación, acceso al panel privado, cierre de sesión y redirección. La gestión de sesión está implementada mediante `onAuthStateChanged`. Se verificó la persistencia de la sesión mediante la recarga de la página privada. La aplicación mantuvo la autenticación del usuario sin requerir nuevamente sus credenciales. Esta prueba se documenta por escrito, sin una captura adicional.

---

## 📄 Licencia

Proyecto desarrollado con fines académicos para prácticas de laboratorio.
