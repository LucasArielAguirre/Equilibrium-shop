document.addEventListener('DOMContentLoaded', function() {
   
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
    
   
    cargarComentarios();
});

async function cargarComentarios() {
    const comentariosContainer = document.getElementById('comentarios');
    const contadorElement = document.getElementById('comentarios-count');
    
    if (!comentariosContainer) {
        console.error('No se encontró el contenedor de comentarios');
        return;
    }
    

    comentariosContainer.innerHTML = `
        <div class="flex justify-center items-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-zinc-800"></div>
        </div>
    `;
    
    try {
        const res = await fetch("/obtenerComentarios");
        const data = await res.json();
        
        if (!res.ok) throw new Error(data.error || "Error al cargar comentarios");
        
        console.log("Datos recibidos:", data); 
        
      
        let comentariosArray = [];
        
        if (data.comentarios) {
     
            if (typeof data.comentarios === 'object' && !Array.isArray(data.comentarios)) {
                comentariosArray = Object.entries(data.comentarios).map(([id, comentario]) => {
                    return { ...comentario, id };
                });
            } 
           
            else if (Array.isArray(data.comentarios)) {
                comentariosArray = data.comentarios;
            }
        }
        
        console.log("Array de comentarios:", comentariosArray); // Depuración
        
        // Actualizar contador
        if (contadorElement) {
            contadorElement.textContent = `${comentariosArray.length} comentarios`;
        }
        
       
        if (comentariosArray.length === 0) {
            comentariosContainer.innerHTML = `
                <div class="p-6 text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-zinc-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <p class="text-zinc-500">No hay comentarios disponibles.</p>
                </div>
            `;
            return;
        }
        
        
        comentariosContainer.innerHTML = "";
        
       
        comentariosArray.forEach((comentario) => {
            const elemento = document.createElement('div');
            elemento.className = "p-6 hover:bg-zinc-100 transition-colors border-b border-zinc-100";
            
            const nombreUser = comentario.nombre_user || comentario.nombre_usuario || "Anónimo";
            const iniciales = nombreUser
                .split(' ')
                .map(n => n[0] || '')
                .join('')
                .toUpperCase()
                .substring(0, 2) || "AN";
            
            
            const comentarioId = comentario.id || comentario._id;
            
            elemento.innerHTML = `
                <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0 bg-zinc-200 h-12 w-12 rounded-full flex items-center justify-center">
                        <span class="text-zinc-600 font-semibold text-lg">${iniciales}</span>
                    </div>
                    <div class="flex-grow">
                        <div class="flex justify-between items-start">
                            <h3 class="font-medium text-zinc-900">${nombreUser}</h3>
                        </div>
                        <p class="text-zinc-600 mt-2">${comentario.comentario || ''}</p>
                    </div>
                </div>
                <div class="mt-4 flex justify-end space-x-3">
                    <button class="px-3 py-1 bg-red-50 text-red-600 rounded-md text-sm hover:bg-red-100 transition-colors" 
                            onclick="eliminarComentario('${comentarioId}')">
                        <i data-feather="trash-2" class="w-4 h-4 inline-block mr-1"></i>
                        Eliminar
                    </button>
                    <button class="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm hover:bg-blue-100 transition-colors"
                            onclick="responderComentario('${comentario.id_user || ''}', '${nombreUser}')">
                        <i data-feather="mail" class="w-4 h-4 inline-block mr-1"></i>
                        Responder
                    </button>
                </div>
            `;
            
            comentariosContainer.appendChild(elemento);
        });
        
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
        
    } catch (err) {
        console.error("Error al cargar comentarios:", err);
        comentariosContainer.innerHTML = `
            <div class="p-6 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p class="text-zinc-500">Error al cargar los comentarios: ${err.message}</p>
                <button class="mt-4 px-4 py-2 bg-zinc-200 hover:bg-zinc-300 rounded-lg text-sm font-medium" onclick="cargarComentarios()">
                    Intentar nuevamente
                </button>
            </div>
        `;
    }
}

function eliminarComentario(comentarioId) {
    if (!comentarioId || typeof comentarioId !== 'string') {
        alert('ID de comentario inválido');
        return;
    }
    
    if (confirm('¿Estás seguro de que deseas eliminar este comentario?')) {
        fetch(`/eliminarComentario/${comentarioId}`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    cargarComentarios();
                } else {
                    alert('Error al eliminar el comentario: ' + (data.message || 'Error desconocido'));
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error al eliminar el comentario');
            });
    }
}

function responderComentario(userId, nombreUsuario) {

    const correo = prompt(`Ingresa el correo para responder a ${nombreUsuario}:`);
    if (correo) {
        window.open(`mailto:${correo}?subject=Re: Tu consulta en Equilibrium Shop`);
    }
}