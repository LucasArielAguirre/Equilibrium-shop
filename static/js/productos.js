let allProducts = [];
let currentPage = 1;
let productosFiltrados = [];
const productosPorPagina = 9;
let selectedMarca = null;
let selectedSubcategoria = null;
let searchQuery = "";

function safeField(obj, ...keys) {
  for (const k of keys) {
    if (obj && Object.prototype.hasOwnProperty.call(obj, k)) return obj[k];
  }
  return undefined;
}

async function loadProductos() {
  try {
    const res = await fetch('/pedirProductos');
    if (!res.ok) {
      console.error('Fetch /pedirProductos failed:', res.status, res.statusText);
      return loadFromStatic();
    }
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) {
      console.error('Expected JSON but got:', ct);
      const txt = await res.text();
      console.error(txt.slice(0, 1000));
      return loadFromStatic();
    }
    const data = await res.json();
    const productos = Array.isArray(data) ? data : (Array.isArray(data.productos) ? data.productos : []);
    allProducts = productos || [];
    populateFiltersAndRender(allProducts);
  } catch (err) {
    console.error('Error loading productos:', err);
    return loadFromStatic();
  }
}

async function loadFromStatic() {
  try {
    const res = await fetch('/static/data/productos.json');
    if (!res.ok) return;
    const data = await res.json();
    const productos = Array.isArray(data) ? data : (Array.isArray(data.productos) ? data.productos : []);
    allProducts = productos || [];
    populateFiltersAndRender(allProducts);
  } catch (err) {
    console.error('Error loading static productos:', err);
  }
}

function populateFiltersAndRender(productos) {
  const principal = document.getElementById("categorias-container");
  const subcategorias = document.getElementById("subcategorias-container");
  if (principal) principal.innerHTML = "";
  if (subcategorias) subcategorias.innerHTML = "";

  const marcas = [...new Set(productos.map(p => safeField(p, 'marca', 'Marca')).filter(Boolean))];
  const subcategory = [...new Set(productos.map(p => safeField(p, 'subcategoria', 'sub-clase', 'sub_clase')).filter(Boolean))];

  marcas.forEach(marca=>{
    const span = document.createElement("span");
    span.className = "flex flex-wrap w-auto p-2 text-gray-700 border rounded hover:bg-gray-200 cursor-pointer";
    span.textContent = marca;
    principal && principal.appendChild(span);
  });

  subcategory.forEach(subcat=>{
    const span = document.createElement("span");
    span.className = "text-primary border p-2 rounded hover:bg-black-200 hover:bg-white cursor-pointer";
    span.textContent = subcat;
    subcategorias && subcategorias.appendChild(span);
  });

  renderProducts(productos);
}

function renderProducts(productos){
    productosFiltrados = productos || [];
    const productosDiv = document.getElementById("productos");
    if (!productosDiv) return;
    productosDiv.innerHTML = "";
    if (!productos || productos.length === 0){
        productosDiv.innerHTML = "<p>No se encontraron productos.</p>";
        renderPaginacion(0);
        return;
    }

    const start = (currentPage - 1) * productosPorPagina;
    const end = start + productosPorPagina;
    const productosPagina = productos.slice(start, end);
    productosPagina.forEach(producto => {
        const card = document.createElement("div");
        card.className ="rounded-lg p-4 flex flex-col items-start mb-4 cursor-pointer bg-white border-border hover:scale-105 transition-all border  hover:shadow-lg h-90";
        const nombre = safeField(producto, 'nombre') || "";
        const img = safeField(producto, 'img') || safeField(producto, 'imagen') || "https://via.placeholder.com/150x150?text=Sin+Imagen";
        const marca = safeField(producto, 'marca') || "";
        const subcat = safeField(producto, 'subcategoria', 'sub-clase', 'sub_clase') || "";
        const precio = safeField(producto, 'precio') ?? "";
        // toma id del producto desde la key o id
        const productId = safeField(producto, 'key', 'id') || "";
        const href = productId ? `/producto/${encodeURIComponent(productId)}` : '/producto';

        card.innerHTML = ` 
      <img src='${img}' alt='${nombre}' class='w-full h-55 object-cover rounded mb-2 text-black'/>
      <span class='text-lg font-light mb-2 text-black text-xl'>${nombre}</span>
      <div class='flex gap-2 mb-2'>
        <span class='px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-light'>#${marca}</span>
        <span class='px-2 py-1 bg-black text-white rounded text-xs font-light'>#${subcat}</span>
      </div>
      <span class='text-base text-green-400 font-semibold'>${precio} USD</span>
      <a href='${href}' class='py-2 px-4 border border-gray-200 rounded mt-auto hover:bg-gray-100 text-black'>Ver producto</a>
    `;
        productosDiv.appendChild(card);
    });
    renderPaginacion(Math.ceil(productos.length / productosPorPagina));
}

function renderPaginacion(total) {
  const paginacionDiv = document.getElementById("paginacion");
  if (!paginacionDiv) return;
  paginacionDiv.innerHTML = "";
  if (total <= 1) return;
  for (let i = 1; i <= total; i++) {
    const btn = document.createElement("button");
    btn.className = `px-3 py-1 rounded ${i === currentPage ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`;
    btn.textContent = i;
    btn.onclick = function () {
      currentPage = i;
      renderProducts(productosFiltrados);
    };
    paginacionDiv.appendChild(btn);
  }
}

function applyFilters() {
    let filtrados = allProducts.slice();
    if (selectedMarca){
        filtrados = filtrados.filter(p=> safeField(p,'marca') === selectedMarca);
    }
    if (selectedSubcategoria) {
        filtrados = filtrados.filter(p => safeField(p,'subcategoria','sub-clase','sub_clase') === selectedSubcategoria);
    }
    if (searchQuery) {
        filtrados = filtrados.filter(p =>
            (safeField(p,'nombre') || "").toLowerCase().includes(searchQuery) ||
            (safeField(p,'marca') || "").toLowerCase().includes(searchQuery) ||
            (safeField(p,'subcategoria','sub-clase','sub_clase') || "").toLowerCase().includes(searchQuery)
        );
    }
    currentPage = 1;
    renderProducts(filtrados);
}

function handleCategoryClick(event) {
    if (event.target.tagName === "SPAN") {
        const clickedMarca = event.target.textContent;
        if (selectedMarca === clickedMarca) {
            selectedMarca = null;
            event.target.classList.remove("active");
        } else {
            selectedMarca = clickedMarca;
            document.querySelectorAll("#categorias-container span").forEach(span => span.classList.remove("active"));
            event.target.classList.add("active");
        }
        applyFilters();
    }
}

function handleSubcategoryClick(event) {
    if (event.target.tagName === "SPAN") {
        const clickedSubcat = event.target.textContent;
        if (selectedSubcategoria === clickedSubcat) {
            selectedSubcategoria = null;
            event.target.classList.remove("active");
        } else {
            selectedSubcategoria = clickedSubcat;
            document.querySelectorAll("#subcategorias-container span").forEach(span => span.classList.remove("active"));
            event.target.classList.add("active");
        }
        applyFilters();
    }
}

function handleSearch() {
    searchQuery = (document.getElementById('buscador')?.value || "").toLowerCase();
    applyFilters();
}

loadProductos();
