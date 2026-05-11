// Inicializar usuarios si no existen
const initializeUsers = () => {
  if (!localStorage.getItem("usuarios")) {
    const usuariosDefault = [
      { usuario: "masha", correo: "masha@example.com", password: "123" }
    ];
    localStorage.setItem("usuarios", JSON.stringify(usuariosDefault));
  }
};

// Obtener todos los usuarios
const getUsuarios = () => {
  return JSON.parse(localStorage.getItem("usuarios")) || [];
};

// Registrar nuevo usuario
const registrarUsuario = (usuario, correo, password) => {
  const usuarios = getUsuarios();
  
  if (usuarios.find(u => u.usuario === usuario)) {
    return { success: false, mensaje: "El usuario ya existe" };
  }
  
  if (password.length < 4) {
    return { success: false, mensaje: "La contraseña debe tener al menos 4 caracteres" };
  }
  
  usuarios.push({ 
    usuario, 
    correo, 
    password,
    fechaRegistro: new Date().toLocaleDateString()
  });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  return { success: true, mensaje: "Usuario registrado exitosamente" };
};

// Validar login
const validarLogin = (usuario, password) => {
  const usuarios = getUsuarios();
  const user = usuarios.find(u => u.usuario === usuario && u.password === password);
  
  if (user) {
    localStorage.setItem("usuarioActual", usuario);
    return { success: true, mensaje: "Login exitoso" };
  }
  
  return { success: false, mensaje: "Usuario o contraseña incorrectos" };
};

// Obtener usuario actual
const getUsuarioActual = () => {
  return localStorage.getItem("usuarioActual");
};

// Cerrar sesión
const cerrarSesion = () => {
  localStorage.removeItem("usuarioActual");
};

// Inicializar la aplicación
initializeUsers();

// Eventos para formularios
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const usuario = document.getElementById("usuario").value;
      const password = document.getElementById("password").value;
      
      const resultado = validarLogin(usuario, password);
      alert(resultado.mensaje);
      
      if (resultado.success) {
        window.location.href = "index.html";
      }
    });
  }
  
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const usuario = document.getElementById("usuario").value;
      const correo = document.getElementById("correo").value;
      const password = document.getElementById("password").value;
      
      const resultado = registrarUsuario(usuario, correo, password);
      alert(resultado.mensaje);
      
      if (resultado.success) {
        window.location.href = "login.html";
      }
    });
  }
});