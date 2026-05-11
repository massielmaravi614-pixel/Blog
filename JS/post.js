// Funciones para gestión de la interfaz de posts

// Mostrar todos los posts
const mostrarPosts = () => {
  const posts = getPosts();
  const usuarioActual = getUsuarioActual();
  const postsContainer = document.getElementById("postsContainer");
  
  if (!postsContainer) return;
  
  postsContainer.innerHTML = "";
  
  if (posts.length === 0) {
    postsContainer.innerHTML = "<div class='no-posts'><p>No hay posts aún. ¡Crea uno ahora!</p></div>";
    return;
  }
  
  postsContainer.innerHTML = posts.map(post => {
    const esAutor = post.usuario === usuarioActual;
    return `
      <article class="post-card">
        <div class="post-card-header">
          <h3>${escapeHtml(post.titulo)}</h3>
          ${esAutor ? '<span class="badge-autor">Mi Post</span>' : ''}
        </div>
        <p class="post-author">Por <strong>${escapeHtml(post.usuario)}</strong></p>
        <p class="post-date">📅 ${post.fecha}</p>
        <p class="post-excerpt">${escapeHtml(post.contenido.substring(0, 150))}...</p>
        <div class="post-card-acciones">
          <a href="./view-post.html?id=${post.id}" class="btn-secondary">Leer Más</a>
          ${esAutor ? `
            <a href="./edit-post.html?id=${post.id}" class="btn-warning">Editar</a>
          ` : ''}
        </div>
      </article>
    `;
  }).join("");
};

// Eliminar post desde UI
const eliminarPostUI = (postId) => {
  if (confirm("¿Estás seguro de que quieres eliminar este post?")) {
    eliminarPost(postId);
    mostrarPosts();
  }
};

// Escapar HTML para prevenir XSS
const escapeHtml = (text) => {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
};