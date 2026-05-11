# 📝 Blog con Autenticación Básica

Una aplicación web completa de Blog Personal con sistema de autenticación de usuarios, persistencia local de datos y gestión completa de publicaciones (CRUD).

## 🎯 Características

✅ **Autenticación de Usuarios**
- Registro de nuevos usuarios
- Inicio de sesión seguro
- Cierre de sesión
- Validación de contraseñas

✅ **Gestión de Publicaciones (CRUD)**
- Crear nuevas publicaciones
- Leer/Ver publicaciones detalladas
- Editar publicaciones propias
- Eliminar publicaciones propias

✅ **Características Adicionales**
- Perfil de usuario con estadísticas
- Cambio de contraseña
- Eliminación de cuenta
- Interfaz responsiva
- Prevención de XSS
- Navegación global intuitiva

## 📁 Estructura del Proyecto

```
Blog/
├── blog-auth/           # Páginas de autenticación
│   ├── login.html       # Página de inicio de sesión
│   └── register.html    # Página de registro
├── pages/               # Páginas principales
│   ├── dashboard.html   # Panel de control (lista de posts)
│   ├── edit-post.html   # Crear/editar publicación
│   ├── view-post.html   # Ver publicación detallada
│   └── profile.html     # Perfil del usuario
├── CSS/
│   └── styles.css       # Estilos globales
├── JS/
│   ├── auth.js          # Lógica de autenticación
│   ├── storage.js       # Gestión de localStorage
│   ├── post.js          # Funciones de posts
│   └── navbar.js        # Navegación global
├── ASSETS/
│   └── img/             # Imágenes del proyecto
└── README.md            # Este archivo
```

## 🚀 Cómo Empezar

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere instalación de dependencias

### GitHub Pages
- Configura Pages en la rama `main` y publica desde la raíz.
- Accede a tu sitio en `https://tu-usuario.github.io/Blog`.
- Usa Live Server o un servidor local para evitar problemas de rutas relativas.

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/blog.git
cd blog
```

2. Abre `blog-auth/login.html` en tu navegador o carga con un servidor local:
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
http-server

# Con Live Server en VS Code
Abre la carpeta en VS Code y usa la extensión Live Server
```

3. ¡Accede a `http://localhost:8000/blog-auth/login.html` en tu navegador!

## 📖 Guía de Uso

### Registro
1. Ve a la página de registro
2. Ingresa un nombre de usuario (mínimo 3 caracteres)
3. Proporciona tu correo electrónico
4. Crea una contraseña (mínimo 4 caracteres)
5. Haz clic en "Registrarse"

### Iniciar Sesión
1. Ingresa tu usuario y contraseña
2. Haz clic en "Ingresar"
3. Serás redirigido al dashboard

### Crear un Post
1. En el dashboard, haz clic en "+ Crear Nuevo Post"
2. Completa el título y contenido
3. Haz clic en "Guardar Post"

### Ver Post Detallado
1. En el dashboard, haz clic en "Leer Más" en cualquier post
2. Verás el contenido completo del post
3. Si es tu post, podrás editarlo o eliminarlo

### Editar Post
1. Ve a la vista detallada del post
2. Haz clic en "Editar"
3. Modifica el contenido
4. Haz clic en "Actualizar Post"

### Eliminar Post
1. Desde la vista detallada del post, haz clic en "Eliminar"
2. Confirma la acción

### Mi Perfil
1. Haz clic en "Mi Perfil" en la navbar
2. Visualiza tus estadísticas de posts
3. Cambia tu contraseña o elimina tu cuenta

## 🔐 Seguridad

- ✅ Protección contra XSS (escapado de HTML)
- ✅ Validación de campos en frontend
- ✅ Autenticación requerida para acceder a páginas protegidas
- ✅ Solo los autores pueden editar/eliminar sus posts

**Nota**: Esta es una implementación frontend. Para producción, se recomienda:
- Usar un backend con base de datos
- Implementar hash de contraseñas (bcrypt)
- Usar HTTPS
- Implementar tokens JWT

## 💾 Persistencia de Datos

Los datos se almacenan en **localStorage** del navegador:
- `usuarios`: Lista de usuarios registrados
- `posts`: Lista de publicaciones
- `usuarioActual`: Usuario actualmente autenticado

**Información guardada:**
- **Usuarios**: username, email, password, fecha de registro
- **Posts**: id, titulo, contenido, usuario, fecha, fecha de actualización

## 🎨 Tecnologías Utilizadas

- HTML5
- CSS3 (con variables CSS)
- JavaScript Vanilla
- LocalStorage API

## 📱 Responsive Design

La aplicación es completamente responsiva:
- ✅ Desktop
- ✅ Tablet
- ✅ Mobile

## 📝 Ejemplo de Uso

### Usuario de Prueba
Puedes crear tu cuenta o usar este usuario de prueba:
- **Usuario**: masha
- **Contraseña**: 123

## 🐛 Conocidos / Limitaciones

- Los datos se pierden si se limpia el localStorage del navegador
- No hay sincronización entre pestañas
- Los emails no se validan realmente (aceptan cualquier formato)

## 🤝 Contribuir

Si encuentras bugs o tienes sugerencias, por favor abre un issue o PR.

## 📄 Licencia

Este proyecto es de código abierto bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado como proyecto educativo de Blog Personal.

## 📞 Soporte

Para preguntas o problemas, abre un issue en el repositorio.

---

**¡Disfruta usando tu Blog Personal!** 📚✨