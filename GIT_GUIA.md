# 📚 Guía Git y GitHub para el Blog

Esta guía te ayudará a gestionar el proyecto en Git y GitHub siguiendo las mejores prácticas.

## 🔧 Configuración Inicial de Git

Si es tu primera vez usando Git, configura tu usuario:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.com"
```

## 📦 Inicializar el Repositorio

Si aún no has inicializado Git en el proyecto:

```bash
cd Blog
git init
git add .
git commit -m "feat: proyecto inicial del blog con autenticación"
```

## 🌳 Flujo de Ramas

El proyecto usa las siguientes ramas principales:

### 1. **main** (rama principal)
- Código estable y listo para producción
- Protegida para cambios mediante Pull Requests

### 2. **feature/auth** (rama de autenticación)
```bash
git checkout -b feature/auth
# Realiza cambios en autenticación
git add .
git commit -m "feat: mejorar sistema de autenticación"
git push origin feature/auth
# Luego crea un Pull Request en GitHub
```

### 3. **feature/blog** (rama de blog/posts)
```bash
git checkout -b feature/blog
# Realiza cambios en la gestión de posts
git add .
git commit -m "feat: agregar funcionalidad de edición de posts"
git push origin feature/blog
# Luego crea un Pull Request en GitHub
```

## 📝 Commits Recomendados

Aquí hay una lista de commits sugeridos (15+ commits):

### Para feature/auth:
```bash
git commit -m "feat: crear página de login"
git commit -m "feat: crear página de registro"
git commit -m "feat: implementar validación de credenciales"
git commit -m "feat: agregar gestión de sesiones con localStorage"
git commit -m "fix: mejorar validación de contraseñas"
```

### Para feature/blog:
```bash
git commit -m "feat: crear dashboard de publicaciones"
git commit -m "feat: implementar creación de posts"
git commit -m "feat: agregar vista detallada de posts"
git commit -m "feat: implementar edición de posts"
git commit -m "feat: implementar eliminación de posts"
git commit -m "feat: crear página de perfil de usuario"
```

### Para main:
```bash
git commit -m "style: mejorar estilos CSS responsive"
git commit -m "docs: crear README.md completo"
git commit -m "chore: agregar .gitignore"
git commit -m "style: agregar barra de navegación global"
git commit -m "fix: proteger rutas que requieren autenticación"
```

## 🔄 Crear y Hacer Merge de Pull Requests

### Checklist de Pull Request
- Descripción clara de los cambios.
- Validar que todos los enlaces funcionan.
- Confirmar que no hay errores en la consola del navegador.
- Verificar que los commits sean pequeños y descriptivos.

### Opción 1: Por GitHub (interfaz web)

1. Sube tu rama a GitHub:
```bash
git push origin feature/auth
```

2. Ve a tu repositorio en GitHub
3. Verás un botón "Compare & pull request" - haz clic
4. Escribe una descripción clara del cambio
5. Haz clic en "Create pull request"
6. Revisa y haz merge cuando esté listo

### Opción 2: Por línea de comandos

```bash
# Cambia a main
git checkout main

# Descarga los cambios
git pull origin main

# Haz merge de la rama de feature
git merge feature/auth

# Sube los cambios
git push origin main

# Elimina la rama localmente (opcional)
git branch -d feature/auth
```

## 📊 Ver Historial de Commits

```bash
# Ver commits de forma simple
git log --oneline

# Ver commits con más detalles
git log --graph --oneline --all

# Ver commits de una rama específica
git log origin/feature/auth --oneline
```

## 🚀 Configurar GitHub Pages

Para desplegar tu blog en GitHub Pages:

1. Abre "Settings" en tu repositorio
2. Baja a "Pages"
3. Selecciona "main" como rama
4. La carpeta puede ser "/" (raíz)
5. Haz clic en "Save"
6. Tu sitio estará disponible en: `https://tu-usuario.github.io/Blog`

**Acceso directo**: `https://tu-usuario.github.io/Blog/blog-auth/login.html`

## 📋 Checklist de Entregas

- [ ] Repositorio creado en GitHub
- [ ] Mínimo 15 commits
- [ ] Ramas creadas: feature/auth, feature/blog
- [ ] Pull Requests integrados (al menos 2)
- [ ] README.md documentado
- [ ] Código en GitHub Pages desplegado
- [ ] Proyectos cuidados y organizados

## 🔐 Proteger la rama main

Para evitar cambios directos a main:

1. Ve a Settings → Branches
2. Haz clic en "Add rule"
3. Selecciona "Require pull request reviews before merging"
4. Requiere al menos 1 review
5. Requiere que los estados pasen antes de mergear

## 💡 Consejos Útiles

```bash
# Ver estado actual
git status

# Ver cambios no guardados
git diff

# Deshacer cambios locales
git checkout -- archivo.txt

# Cambiar el mensaje del último commit
git commit --amend -m "nuevo mensaje"

# Ver quién cambió qué línea
git blame archivo.html

# Crear etiqueta para versión
git tag v1.0.0
git push origin v1.0.0
```

## ⚠️ Errores Comunes y Soluciones

### Error: "fatal: not a git repository"
Solución: Corre `git init` en la carpeta del proyecto

### Error: "conflict during merge"
Solución: 
```bash
# Ver conflictos
git status

# Edita los archivos en conflicto
# Luego corre:
git add .
git commit -m "fix: resolver conflictos de merge"
```

### Olvidé agregar archivos a un commit:
```bash
git add archivo-olvidado.txt
git commit --amend --no-edit
git push origin rama-nombre -f
```

---

¡Espero que esta guía te ayude a gestionar tu proyecto exitosamente! 🎉