// Gestión de navegación global

const crearNavbar = () => {
  const usuarioActual = getUsuarioActual();
  
  const navHTML = `
    <nav class="navbar">
      <div class="container-nav">
        <div class="logo">
          <a href="../pages/dashboard.html">📝 Mi Blog</a>
        </div>
        <div class="nav-menu">
          ${usuarioActual ? `
            <span class="usuario-info">👤 ${escapeHtml(usuarioActual)}</span>
            <a href="../pages/profile.html">Mi Perfil</a>
            <a href="../pages/dashboard.html">Mis Posts</a>
            <button class="btn-logout" onclick="logout()">Cerrar Sesión</button>
          ` : `
            <a href="../blog-auth/login.html">Login</a>
            <a href="../blog-auth/register.html">Registro</a>
          `}
        </div>
      </div>
    </nav>
  `;
  
  const navbar = document.querySelector("body");
  if (navbar) {
    navbar.insertAdjacentHTML("afterbegin", navHTML);
  }
};

const logout = () => {
  if (confirm("¿Deseas cerrar sesión?")) {
    cerrarSesion();
    window.location.href = "../blog-auth/login.html";
  }
};

const requireAuth = () => {
  const usuarioActual = getUsuarioActual();
  if (!usuarioActual) {
    window.location.href = "../blog-auth/login.html";
  }
};

const escapeHtml = (text) => {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
};

// Crear navbar al cargar
document.addEventListener("DOMContentLoaded", crearNavbar);