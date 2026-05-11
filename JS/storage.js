// Funciones para gestión de posts en localStorage

// Inicializar posts si no existen
const initializePosts = () => {
  if (!localStorage.getItem("posts")) {
    const postsDefault = [
      {
        id: 1,
        usuario: "masha",
        titulo: "Mi primer post",
        contenido: "Hola mundo",
        fecha: new Date().toLocaleDateString()
      }
    ];
    localStorage.setItem("posts", JSON.stringify(postsDefault));
  }
};

// Obtener todos los posts
const getPosts = () => {
  return JSON.parse(localStorage.getItem("posts")) || [];
};

// Crear nuevo post
const crearPost = (usuario, titulo, contenido) => {
  const posts = getPosts();
  
  if (!titulo.trim() || !contenido.trim()) {
    return { success: false, mensaje: "El título y contenido son requeridos" };
  }
  
  const nuevoPost = {
    id: Date.now(),
    usuario,
    titulo,
    contenido,
    fecha: new Date().toLocaleDateString()
  };
  
  posts.unshift(nuevoPost);
  localStorage.setItem("posts", JSON.stringify(posts));
  return { success: true, mensaje: "Post creado exitosamente", post: nuevoPost };
};

// Obtener posts de un usuario
const getPostsPorUsuario = (usuario) => {
  return getPosts().filter(post => post.usuario === usuario);
};

// Eliminar post
const eliminarPost = (postId) => {
  const posts = getPosts();
  const postsActualizados = posts.filter(post => post.id !== postId);
  localStorage.setItem("posts", JSON.stringify(postsActualizados));
  return { success: true, mensaje: "Post eliminado" };
};

// Actualizar post existente
const actualizarPost = (postId, titulo, contenido) => {
  const posts = getPosts();
  const post = posts.find(p => p.id === postId);
  
  if (!post) {
    return { success: false, mensaje: "Post no encontrado" };
  }
  
  post.titulo = titulo;
  post.contenido = contenido;
  post.fechaActualizacion = new Date().toLocaleDateString();
  
  localStorage.setItem("posts", JSON.stringify(posts));
  return { success: true, mensaje: "Post actualizado", post };
};

// Actualizar contraseña de usuario
const actualizarContrasena = (usuario, nuevaContrasena) => {
  const usuarios = getUsuarios();
  const user = usuarios.find(u => u.usuario === usuario);
  
  if (!user) {
    return { success: false, mensaje: "Usuario no encontrado" };
  }
  
  user.password = nuevaContrasena;
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  return { success: true, mensaje: "Contraseña actualizada" };
};

// Eliminar usuario y sus posts
const eliminarUsuario = (usuario) => {
  const usuarios = getUsuarios();
  const usuariosActualizados = usuarios.filter(u => u.usuario !== usuario);
  localStorage.setItem("usuarios", JSON.stringify(usuariosActualizados));
  
  const posts = getPosts();
  const postsActualizados = posts.filter(p => p.usuario !== usuario);
  localStorage.setItem("posts", JSON.stringify(postsActualizados));
  
  cerrarSesion();
  return { success: true, mensaje: "Usuario eliminado" };
};

// Inicializar al cargar
initializePosts();