🏍️ SBK–SuperBikes

Aplicación web modular desarrollada con Vue 3 y Bootstrap 5.3, inspirada en el estilo visual de sitios de motociclismo como ds2m2.com.
Proyecto académico del Segundo Parcial – Desarrollo de Aplicaciones Web.

🚀 Descripción General

SBK–SuperBikes es una aplicación tipo catálogo de protecciones (cascos, guantes, chaquetas, etc.) que permite:

Iniciar sesión con validación educativa desde un JSON local.

Visualizar una lista de productos obtenidos desde una API propia creada en MockAPI.

Consultar los detalles de cada producto en una vista dedicada.

Simular la compra a través de un enlace directo a WhatsApp.

Proteger el acceso: solo los usuarios autenticados pueden acceder a las rutas del dashboard.

🧩 Estructura y Modularización
src/
 ┣ assets/
 ┃ ┗ css/theme.css              → paleta de colores y estilos globales
 ┣ components/
 ┃ ┣ NavbarComponent.vue        → encabezado con menú dinámico y logout
 ┃ ┣ FooterComponent.vue        → pie de página
 ┃ ┗ ProductCardComponent.vue   → tarjeta de producto reutilizable
 ┣ views/
 ┃ ┣ HomeView.vue               → landing page
 ┃ ┣ LoginView.vue              → validación de usuario (JSON local)
 ┃ ┣ DashboardView.vue          → layout principal con router-view
 ┃ ┣ ProductView.vue            → listado de protecciones (API)
 ┃ ┗ ProductDetailView.vue      → detalle de producto + botón WhatsApp
 ┣ services/
 ┃ ┣ apiService.js              → conexión CRUD con MockAPI
 ┃ ┗ auth.js                    → manejo de sesión (localStorage)
 ┗ router/
   ┗ index.js                   → rutas + guardias de autenticación

🌐 API Externa – MockAPI

Endpoint base:
https://6913a61ef34a2ff1170cbe84.mockapi.io/api/v1/protecciones

Estructura de datos:

{
  "id": "1",
  "nombre": "Casco K1",
  "marca": "AGV",
  "precio": 1000000,
  "imagen": "https://..."
}


Archivo de conexión: src/services/apiService.js
Incluye métodos:

getProtecciones() → listar productos

getProteccionById(id) → detalle

createProteccion(data) → crear

updateProteccion(id, data) → actualizar

deleteProteccion(id) → eliminar

🔐 Login y Autenticación

Se valida contra public/usuarios.json

Si las credenciales son correctas, se guarda sesión en localStorage

Las rutas /dashboard/* están protegidas con guardia de Vue Router

Navbar muestra u oculta opciones según el estado de sesión

Botón “Cerrar sesión” limpia localStorage y redirige al login

💬 Comunicación entre Componentes

ProductView.vue pasa cada producto como prop al ProductCardComponent.vue.

Los clics en las tarjetas usan eventos de enrutamiento ($router.push) para abrir el detalle.

El Navbar detecta los cambios de sesión mediante un watch de $route y eventos storage.

🎨 Diseño y Estilos

Basado en Bootstrap 5.3 con personalización propia (theme.css).

Paleta oscura con acentos rojos y cian, tipografía moderna.

Tarjetas con sombras suaves, efecto “glass” en la navbar, y diseño responsivo.

🧠 Competencias Evaluadas
Criterio	Descripción	Peso
Estructura modular y trabajo colaborativo	Organización del proyecto en Vue	15%
Login funcional con JSON local	Validación básica y redirección	10%
Gestión de productos con API externa	CRUD funcional (GET principal)	20%
Componentes y vistas reutilizables	Navbar, Footer, Cards, Detalle	15%
Integración visual con Bootstrap	Diseño coherente y responsivo	10%
Buenas prácticas de código	Legibilidad, modularización, semántica	10%
Sustentación técnica	Explicación y funcionamiento del proyecto	20%
👥 Autores

Andrés Carrascal
Franklin Hernandez
<<<<<<< HEAD

=======
>>>>>>> ef88fb00e523b43df53f3e3445a08bad3489d603

Repositorio público en GitHub:
📦 https://github.com/Andres141106/SBK-Protecion.git
