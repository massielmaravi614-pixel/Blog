const post = {
  titulo: "Mi primer post",
  contenido: "Hola mundo"
};

let posts = [];

posts.push(post);

localStorage.setItem("posts", JSON.stringify(posts));

document.getElementById()