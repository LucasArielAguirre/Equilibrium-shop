// Función para obtener los comentarios desde el backend
async function obtenerComentarios() {
  try {
    const comentariosDiv = document.getElementById("comentarios");
    const productoId = comentariosDiv.getAttribute("data-producto-id");
    const res = await fetch(`/obtenerComentariosProducto/${productoId}`);
    if (!res.ok) throw new Error("Error al obtener los comentarios");
    const data = await res.json();

    comentariosDiv.innerHTML = "";

    if (data.comentarios.length === 0) {
      comentariosDiv.innerHTML = "<p class='text-gray-400 text-center italic font-light my-6'>No hay comentarios aún.</p>";
      return;
    }

    data.comentarios.forEach(comentario => {
      const comentarioDiv = document.createElement("div");
      comentarioDiv.className = "bg-zinc-50 flex flex-col relative mb-8 p-6 shadow-lg border-l-4 border-l-zinc-800 rounded-r-lg";

      comentarioDiv.innerHTML = `
        <div class="flex items-center mb-5">
          <div class="w-12 h-12 bg-zinc-900 text-white flex items-center justify-center rounded-full font-bold shadow-inner">
            ${comentario.nombre.charAt(0).toUpperCase()}
          </div>
          <div class="ml-4">
            <p class="text-lg font-medium text-zinc-800">${comentario.nombre}</p>
            <p class="text-xs text-zinc-400">Usuario</p>
          </div>
        </div>
        <p class="text-zinc-700 mb-6 font-light leading-relaxed pl-2 border-l border-l-zinc-200">${comentario.comentario}</p>
        <div class="flex justify-end gap-6 pt-2 border-t border-zinc-200">
          <form method="POST" action="/editarComentarioProducto/${comentario.id}/${productoId}">
            <button type="submit" class="text-zinc-500 hover:text-zinc-900 transition-colors duration-200 font-medium flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Editar
            </button>
          </form>
          <form method="POST" action="/eliminarComentarioProducto/${comentario.id}">
            <button type="submit" class="text-zinc-500 hover:text-red-600 transition-colors duration-200 font-medium flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m5-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3H6V4a1 1 0 011-1h2a1 1 0 011 1v3h5z" />
              </svg>
              Eliminar
            </button>
          </form>
        </div>
      `;

      comentariosDiv.appendChild(comentarioDiv);
    });
  } catch (error) {
    console.error("Error al obtener los comentarios:", error);
  }
}

document.addEventListener("DOMContentLoaded", obtenerComentarios);