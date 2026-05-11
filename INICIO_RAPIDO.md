# 🎯 Guía Rápida - Primeros Pasos

Aquí está todo lo que necesitas saber para empezar con tu Blog Personal.

## ⚡ Inicio Rápido (5 minutos)

### 1️⃣ Descarga/Abre el Proyecto
```bash
cd Blog
```

### 2️⃣ Abre el Navegador
- Opción A: Doble-click en `blog-auth/login.html`
- Opción B: Usa Live Server en VS Code
- Opción C: Python: `python -m http.server 8000`

### 3️⃣ Prueba la App
- Crea una cuenta nueva
- Crea algunos posts
- Edita y elimina posts
- Visita tu perfil

## 🎨 Páginas Principales

> Nota: abre el proyecto con Live Server o un servidor local para evitar problemas con rutas relativas.

| Página | URL | Descripción | Requiere Login |
|--------|-----|-------------|---|
| Login | `blog-auth/login.html` | Inicia sesión | ❌ |
| Registro | `blog-auth/register.html` | Crea cuenta | ❌ |
| Dashboard | `pages/dashboard.html` | Tus posts | ✅ |
| Ver Post | `pages/view-post.html?id=123` | Leer post | ✅ |
| Crear Post | `pages/edit-post.html` | Nuevo post | ✅ |
| Editar Post | `pages/edit-post.html?id=123` | Editar post | ✅ |
| Perfil | `pages/profile.html` | Tu perfil | ✅ |

## 📝 Usuarios de Prueba

Ya hay un usuario registrado:
- **Usuario**: masha
- **Contraseña**: 123

O crea tu propio usuario registrándote.

## 🗂️ Archivos Importantes

```
JS/
├── auth.js          ← Gestiona usuarios y login
├── storage.js       ← Guarda/recupera posts
├── post.js          ← Muestra posts en pantalla
└── navbar.js        ← Menú superior

CSS/
└── styles.css       ← Todos los estilos
```

## 💾 Dónde se Guardan los Datos

Todo se guarda en el localStorage de tu navegador:
- `usuarios` - Lista de usuarios
- `posts` - Tus publicaciones
- `usuarioActual` - Usuario en sesión

**Para borrar todo**: F12 → Application → LocalStorage → Blog → Delete

## 🐛 Solución de Problemas

### "No aparece nada"
- Abre la consola (F12)
- Busca errores en rojo
- Verifica que todos los archivos JS se cargan

### "No funciona el login"
- Verifica que escribiste bien usuario/contraseña
- Crea un usuario nuevo
- Limpia el navegador

### "Desapareció mi cuenta"
- Reinicia el navegador (no es necesario)
- Los datos se guardan localmente
- Si limpias caché/cookies, se pierden

## 📚 Documentación Completa

- `README.md` - Guía completa
- `GIT_GUIA.md` - Cómo usar Git/GitHub
- `ARQUITECTURA.md` - Detalles técnicos

## 🚀 Próximos Pasos

1. **Git Setup** (si es necesario):
   ```bash
   git init
   git add .
   git commit -m "feat: proyecto blog completo"
   ```

2. **Push a GitHub**:
   ```bash
   git remote add origin https://github.com/tu-usuario/blog.git
   git push -u origin main
   ```

3. **Crear Ramas**:
   ```bash
   git checkout -b feature/auth
   git checkout -b feature/blog
   ```

4. **Deploy en GitHub Pages**:
   - Settings → Pages
   - Selecciona `main` branch
   - ¡Listo! Tu blog estará en internet 🌐

## 🎓 Lo que Aprendiste

✅ Autenticación sin backend  
✅ CRUD de datos (Create, Read, Update, Delete)  
✅ localStorage y persistencia  
✅ Manipulación del DOM  
✅ Diseño responsivo  
✅ Buenas prácticas de seguridad  
✅ Git y versionado de código  

## 💡 Ideas para Mejorar

- [ ] Backend con Node/Express
- [ ] Base de datos real
- [ ] Comentarios en posts
- [ ] Sistema de likes/favoritos
- [ ] Búsqueda de posts
- [ ] Temas (dark mode)
- [ ] Exportar posts a PDF
- [ ] Compartir en redes sociales

---

**¡Felicidades! Tu blog está listo para usar.** 🎉

Para más ayuda, lee `ARQUITECTURA.md` o `GIT_GUIA.md`