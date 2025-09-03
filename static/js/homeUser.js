document.addEventListener('DOMContentLoaded', function() {
    // Feather icons
    feather.replace();
    
    // Swiper
    var swiper = new Swiper(".mySwiper", {
        loop: true,
        autoplay: { 
            delay: 4000,
            disableOnInteraction: false
        },
        pagination: { 
            el: ".swiper-pagination", 
            clickable: true 
        },
        navigation: { 
            nextEl: ".swiper-button-next", 
            prevEl: ".swiper-button-prev" 
        },
        effect: 'fade',
        fadeEffect: { crossFade: true }
    });

    // --- Menú usuario ---
    const userButton = document.getElementById('userButton');
    const userMenu = document.getElementById('userMenu');

    if (userButton && userMenu) {
        userButton.addEventListener('click', function(e) {
            e.stopPropagation(); // importante para que no lo cierre inmediatamente
            userMenu.classList.toggle('hidden');
            userMenu.classList.toggle('opacity-0');
            userMenu.classList.toggle('scale-95');
            userMenu.classList.toggle('opacity-100');
            userMenu.classList.toggle('scale-100');
        });

        // Cerrar al hacer clic fuera
        document.addEventListener('click', function(e) {
            if (!userButton.contains(e.target) && !userMenu.contains(e.target)) {
                userMenu.classList.add('hidden', 'opacity-0', 'scale-95');
                userMenu.classList.remove('opacity-100', 'scale-100');
            }
        });
    }


    loadFeaturedProducts();
});

async function loadFeaturedProducts() {
    try {
        const res = await fetch("/pedirProductos");
        if (!res.ok) throw new Error("Error al cargar productos");
        const data = await res.json();
        
        const allProducts = Object.entries(data.productos).map(([key, product]) => ({ id: key, ...product }));
        renderFeaturedProducts(allProducts.slice(0, 3));
    } catch (err) {
        console.error("Error al cargar productos destacados:", err);
    }
}

function renderFeaturedProducts(products) {
    const productsContainer = document.querySelector('#featured-products');
    if (!productsContainer) return;
    
    productsContainer.innerHTML = "";
    
    products.forEach(product => {
        const nombre = product.nombre || "Producto sin nombre";
        const img = product.img || "https://via.placeholder.com/300x400?text=Sin+Imagen";
        const precio = product.precio || "Consultar";
        const id = product.id;
        const marca = product.marca || "Sin marca";
        const subcat = product["sub-clase"] || "General";
        const talle = product.talles || "-";
        
        const productElement = document.createElement('div');
        productElement.className = "bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full";
        
        productElement.innerHTML = `
            <div class="relative overflow-hidden">
                <img src="${img}" alt="${nombre}" class="w-full h-64 object-cover transition-transform duration-700 hover:scale-105">
                <div class="absolute top-3 right-3 bg-white bg-opacity-80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-zinc-900">
                    ${talle}
                </div>
            </div>
            <div class="p-5 flex flex-col flex-grow">
                <div class="flex items-center gap-2 mb-2">
                    <span class="px-2 py-1 bg-zinc-100 text-zinc-800 rounded-full text-xs font-medium">${marca}</span>
                    <span class="px-2 py-1 bg-zinc-900 text-white rounded-full text-xs font-medium">${subcat}</span>
                </div>
                <h3 class="text-lg font-medium text-zinc-800 mb-3">${nombre}</h3>
                <div class="flex justify-between items-center mt-auto pt-3 border-t border-zinc-100">
                    <span class="text-lg font-semibold text-zinc-900">
                        ${precio} <span class="text-sm font-normal text-zinc-500">USD</span>
                    </span>
                    <a href="/productos/${encodeURIComponent(id)}" class="px-4 py-2 bg-zinc-800 text-white rounded-md hover:bg-zinc-900 transition-colors text-sm font-medium flex items-center">
                        Ver detalle
                    </a>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productElement);
    });
}