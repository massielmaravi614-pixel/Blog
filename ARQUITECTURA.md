# 🏗️ Arquitectura del Blog

Documento que explica la arquitectura técnica del proyecto Blog Personal.

## 🗂️ Estructura de Archivos

```
Blog/
│
├── 📄 index.html                 # Página inicial (redirige a login)
├── 📄 README.md                  # Documentación principal
├── 📄 GIT_GUIA.md                # Guía de Git y GitHub
├── 📄 ARQUITECTURA.md            # Este archivo
├── 📄 _config.yml                # Configuración GitHub Pages
├── 📄 .gitignore                 # Archivos ignorados por Git
│
├── 📁 blog-auth/                 # Páginas de Autenticación
│   ├── login.html                # Formulario de login
│   └── register.html             # Formulario de registro
│
├── 📁 pages/                     # Páginas principales (requieren autenticación)
│   ├── dashboard.html            # Panel de control (lista de posts)
│   ├── edit-post.html            # Crear/Editar publicación
│   ├── view-post.html            # Ver publicación detallada
│   └── profile.html              # Perfil del usuario
│
├── 📁 CSS/                       # Estilos
│   └── styles.css                # Estilos globales (responsive)
│
├── 📁 JS/                        # JavaScript
│   ├── auth.js                   # Lógica de autenticación
│   ├── storage.js                # Gestión de datos (localStorage)
│   ├── post.js                   # Funciones de interfaz de posts
│   └── navbar.js                 # Navegación global
│
└── 📁 ASSETS/                    # Recursos
    └── 📁 img/                   # Imágenes del proyecto
```

## 🔄 Flujo de la Aplicación

### Estructura de páginas

- `blog-auth/` para páginas de autenticación.
- `pages/` para pantallas protegidas del blog.
- `JS/` guarda la lógica de autenticación y posts.
- `CSS/` contiene los estilos globales.

### 1. **Flujo de Autenticación**

```
Usuario
   ↓
index.html (redirige)
   ↓
login.html o register.html
   ↓
[¿Nuevo usuario?]
   ├─ NO → login.html → validarLogin() → dashboard.html
   └─ SÍ → register.html → registrarUsuario() → login.html
   
dashboard.html (autenticado)
   ↓
requireAuth() [verifica si hay usuario]
   ├─ SÍ → Carga página
   └─ NO → Redirige a login.html
```

### 2. **Flujo de Gestión de Posts**

```
dashboard.html (lista de posts)
   ├─ Ver post → view-post.html (lee URL params)
   │   ├─ Si es autor → Editar/Eliminar
   │   └─ Si no es autor → Solo lectura
   │
   ├─ Crear nuevo → edit-post.html
   │   └─ Guardar → crearPost() → Volver a dashboard
   │
   └─ Editar post → edit-post.html (con ID en URL)
       └─ Guardar → actualizarPost() → Volver a view-post
```

### 3. **Flujo de Perfil**

```
profile.html
   ├─ Ver estadísticas (total posts, fecha registro)
   ├─ Listar mis posts
   │   ├─ Ver → view-post.html
   │   ├─ Editar → edit-post.html
   │   └─ Eliminar → eliminarPost()
   │
   ├─ Cambiar contraseña → actualizarContrasena()
   └─ Eliminar cuenta → eliminarUsuario()
```

## 📚 Módulos de JavaScript

### **auth.js** - Autenticación

**Funciones principales:**
- `getUsuarios()` - Obtiene lista de usuarios
- `registrarUsuario(usuario, correo, password)` - Registra nuevo usuario
- `validarLogin(usuario, password)` - Valida credenciales
- `getUsuarioActual()` - Obtiene usuario activo
- `cerrarSesion()` - Cierra sesión actual
- `actualizarContrasena(usuario, password)` - Cambia contraseña
- `eliminarUsuario(usuario)` - Elimina usuario y sus posts

**Datos guardados en localStorage:**
```json
{
  "usuarios": [
    {
      "usuario": "masha",
      "correo": "masha@example.com",
      "password": "123",
      "fechaRegistro": "10/5/2026"
    }
  ],
  "usuarioActual": "masha"
}
```

### **storage.js** - Gestión de Datos

**Funciones principales:**
- `initializePosts()` - Inicializa posts por defecto
- `getPosts()` - Obtiene todos los posts
- `crearPost(usuario, titulo, contenido)` - Crea nuevo post
- `getPostsPorUsuario(usuario)` - Obtiene posts de usuario específico
- `actualizarPost(postId, titulo, contenido)` - Actualiza post existente
- `eliminarPost(postId)` - Elimina post

**Estructura de datos:**
```json
{
  "posts": [
    {
      "id": 1234567890,
      "usuario": "masha",
      "titulo": "Mi primer post",
      "contenido": "Contenido del post...",
      "fecha": "10/5/2026",
      "fechaActualizacion": "10/5/2026"
    }
  ]
}
```

### **post.js** - Interfaz de Posts

**Funciones principales:**
- `mostrarPosts()` - Renderiza lista de posts
- `eliminarPostUI(postId)` - UI para eliminar post
- `escapeHtml(text)` - Previene XSS

**Características:**
- Muestra badge "Mi Post" si el usuario es autor
- Solo autores pueden ver botones de editar/eliminar
- Trunca contenido a 150 caracteres en lista

### **navbar.js** - Navegación Global

**Funciones principales:**
- `crearNavbar()` - Crea barra de navegación dinámica
- `logout()` - Maneja cierre de sesión
- `requireAuth()` - Verifica autenticación y redirige

**Características:**
- Se inyecta automáticamente en todas las páginas
- Muestra opciones diferentes si está autenticado
- Navegación responsiva en mobile

## 🔐 Seguridad

### Medidas Implementadas:

1. **Protección contra XSS**
   - Función `escapeHtml()` escapa HTML en outputs
   - Evita inyección de scripts maliciosos

2. **Autenticación de Rutas**
   - `requireAuth()` verifica usuario autenticado
   - Redirige a login si no hay sesión

3. **Control de Acceso**
   - Solo autor puede editar su post
   - Solo autor puede eliminar su post
   - Validación en frontend (mejorarse con backend)

4. **Validación de Datos**
   - Campos requeridos en formularios
   - Longitud mínima/máxima de contraseña
   - Validación de email en form (no de verdad)

### Limitaciones (Frontend Only):

⚠️ **IMPORTANTE**: Esta es una implementación frontend. Para producción se necesita:
- Backend con autenticación JWT
- Base de datos (no localStorage)
- Hash de contraseñas (bcrypt)
- HTTPS obligatorio
- Validación de servidor

## 🎨 Diseño y Estilos

### **CSS Variables (Variables de Color)**

```css
--primary-color: #3498db
--primary-dark: #2980b9
--secondary-color: #95a5a6
--success-color: #27ae60
--warning-color: #f39c12
--danger-color: #e74c3c
--light-bg: #f5f5f5
```

### **Responsive Breakpoints**

```css
@media (max-width: 768px) {
  /* Estilos mobile */
}
```

### **Componentes Reutilizables**

- `.btn-primary`, `.btn-secondary`, `.btn-warning`, `.btn-danger`
- `.form-group` para estructura de formularios
- `.post-card` para tarjetas de posts
- `.container` para ancho máximo

## 📊 Flujo de Datos

### Lectura de Datos:
```
localStorage 
  ↓
JSON.parse() (en JavaScript)
  ↓
Arrays/Objects en memoria
  ↓
Renderizado en DOM
```

### Escritura de Datos:
```
Evento (submit, click)
  ↓
Validación
  ↓
Modificar datos en memoria
  ↓
JSON.stringify()
  ↓
localStorage.setItem()
```

## 🚀 Performance

- **Single Page Application** (SPA) - No hay recargas completas
- **localStorage** - Acceso rápido a datos locales
- **Grid CSS** - Layout eficiente
- **Event Delegation** - Menor uso de listeners

## 🔄 Ciclo de Vida de Página

```
1. Cargar HTML
2. Cargar CSS
3. Cargar JS (auth.js, storage.js, navbar.js, post.js)
4. DOMContentLoaded
   ├─ createNavbar() → inyecta navbar
   ├─ requireAuth() → verifica autenticación
   ├─ mostrarPosts() → renderiza contenido
   └─ Agregar event listeners
5. Usuario interactúa
```

## 🧪 Testing Manual

### Checklist de Funcionalidades:

- [ ] Registro funciona correctamente
- [ ] Login valida credenciales
- [ ] Session persiste en localStorage
- [ ] Crear post funciona
- [ ] Ver post detallado funciona
- [ ] Editar post propio funciona
- [ ] No puedo editar post de otros
- [ ] Eliminar post funciona
- [ ] Perfil muestra posts correctos
- [ ] Cerrar sesión borra usuarioActual
- [ ] Cambiar contraseña funciona
- [ ] Interfaz responsive en mobile
- [ ] XSS está prevenido
- [ ] URLs sin autenticación redirigen

---

**Última actualización**: May 10, 2026