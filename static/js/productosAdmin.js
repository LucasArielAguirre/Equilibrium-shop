let allProducts = [];
let currentPage = 1;
let productosFiltrados = [];
const productosPorPagina = 9;

let selectedMarca = null;
let selectedSubcategoria = null;
let selectedTalle = null;
let selectedGenero = null;
let searchQuery = "";

async function loadProductos() {
  try {
    const res = await fetch("/pedirProductos");
    if (!res.ok) throw new Error("Error al cargar productos");
    const data = await res.json();
    allProducts = Object.entries(data.productos).map(([key, product]) => ({ id: key, ...product }));
    productosFiltrados = allProducts;
    renderFilters();
    renderProducts();
  } catch (err) {
    console.error("Error al cargar productos:", err);
  }
}

function renderProducts() {
  const productosDiv = document.getElementById("productos");
  productosDiv.innerHTML = "";

  const start = (currentPage - 1) * productosPorPagina;
  const end = start + productosPorPagina;
  const productsToShow = productosFiltrados.slice(start, end);

  if (productsToShow.length === 0) {
    productosDiv.innerHTML = "<p class='text-center text-zinc-500 py-8 italic'>No se encontraron productos.</p>";
    return;
  }

  productsToShow.forEach(product => {
    const card = document.createElement("div");
    card.className =
      "rounded-lg flex flex-col items-center mb-6 bg-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden";

    const nombre = product.nombre;
    const img = product.img || "https://via.placeholder.com/150x150?text=Sin+Imagen";
    const marca = product.marca;
    const subcat = product["sub-clase"];
    const precio = product.precio;
    const talle = product.talles;
    const genero = product.genero;

    card.innerHTML = `
      <div class="relative w-full overflow-hidden">
        <img src='${img}' alt='${nombre}' class='w-full h-64 object-cover transition-transform duration-700 hover:scale-105'/>
        <div class="absolute top-3 right-3 bg-white shadow-sm px-2 py-1 rounded text-xs font-medium text-zinc-900">
          ${talle}
        </div>
      </div>
<<<<<<< HEAD
      <span class='text-base text-green-400 font-semibold'>${precio} USD</span>
      <div class="flex justify-between items-center mt-4 w-full">
        <a href='/editarProducto/${product.id}' class='text-blue-500 hover:text-blue-600 flex items-center'>
          <i data-feather="edit" class="mr-2"></i> Editar
        </a>
        <form method="GET" action="/borrarProducto/${product.id}" onsubmit="return confirm('¿Estás seguro de que deseas eliminar este producto?');">
          <button type="submit" class="text-red-500 hover:text-red-600 flex items-center">
            <i data-feather="trash-2" class="mr-2"></i> Eliminar
          </button>
        </form>
=======
      <div class='flex gap-2 justify-center flex-wrap my-3 w-full'>
        <span class='px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium shadow-sm'>${marca}</span>
        <span class='px-3 py-1 bg-purple-800 text-purple-100 rounded-full text-xs font-medium shadow-sm'>${subcat}</span>
        <span class='px-3 py-1 bg-amber-900 text-amber-100 rounded-full text-xs font-medium shadow-sm'>${genero}</span>
      </div>
      <div class="p-5 flex flex-col items-center w-full">
       
        <h3 class='text-xl font-light text-zinc-800 text-center mb-3 tracking-tight border-b border-zinc-100 pb-2 w-full'>${nombre}</h3>
        
        <span class='text-xl font-semibold text-zinc-800 my-3 bg-zinc-100 px-5 py-1.5 rounded-md shadow-inner'>
          ${precio} <span class="text-sm font-normal text-zinc-500">USD</span>
        </span>
        
        <div class="flex justify-between items-center mt-4 w-full">
          <a href='/editarProducto/${product.id}' class='px-4 py-2 bg-zinc-500 text-white rounded hover:bg-zinc-600 transition flex items-center'>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Editar
          </a>
          <form method="GET" action="/borrarProducto/${product.id}" onsubmit="return confirm('¿Estás seguro de que deseas eliminar este producto?');">
            <button type="submit" class="px-4 py-2 bg-zinc-800 text-white rounded hover:bg-zinc-900 transition flex items-center cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m5-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3H6V4a1 1 0 011-1h2a1 1 0 011 1v3h5z" />
              </svg>
              Eliminar
            </button>
          </form>
        </div>
>>>>>>> 2b3b2ba2cafe4cfdc1954f67c93441dbc88b566a
      </div>
    `;

    productosDiv.appendChild(card);
  });

  renderPaginacion();
}

function renderFilters() {
  const marcas = [...new Set(allProducts.map(p => p.marca))];
  const categorias = [...new Set(allProducts.map(p => p["sub-clase"]))];
  const talles = [...new Set(allProducts.map(p => p.talles))];
  const generos = [...new Set(allProducts.map(p => p.genero))];

  const marcasDiv = document.getElementById("categorias-container");
  const categoriasDiv = document.getElementById("subcategorias-container");
  const tallesDiv = document.getElementById("talle-container");
  const generosDiv = document.getElementById("genero-container");

  marcasDiv.innerHTML = "";
  categoriasDiv.innerHTML = "";
  tallesDiv.innerHTML = "";
  generosDiv.innerHTML = "";

  renderFilterCategory(marcas, marcasDiv, "marca");
  renderFilterCategory(categorias, categoriasDiv, "subcategoria");
  renderFilterCategory(talles, tallesDiv, "talle");
  renderFilterCategory(generos, generosDiv, "genero");
}

function renderFilterCategory(items, container, type) {
  items.forEach(item => {
    const span = document.createElement("span");
    span.textContent = item;
    span.className = "filter-span";
    span.dataset.type = type;
    span.dataset.value = item;

    span.onclick = () => toggleFilter(span);
    container.appendChild(span);
  });
}

function toggleFilter(span) {
  const type = span.dataset.type;
  const value = span.dataset.value;

  if (span.classList.contains("active")) {
    span.classList.remove("active");
    clearSelectedFilter(type);
  } else {
    clearSelectedFilter(type);
    span.classList.add("active");
    setSelectedFilter(type, value);
  }

  applyFilters();
}

function clearSelectedFilter(type) {
  if (type === "marca") selectedMarca = null;
  if (type === "subcategoria") selectedSubcategoria = null;
  if (type === "talle") selectedTalle = null;
  if (type === "genero") selectedGenero = null;

  const container = document.querySelector(`[data-type="${type}"]`);
  const spans = document.querySelectorAll(`.filter-span[data-type="${type}"]`);
  spans.forEach(span => span.classList.remove("active"));
}

function setSelectedFilter(type, value) {
  if (type === "marca") selectedMarca = value;
  if (type === "subcategoria") selectedSubcategoria = value;
  if (type === "talle") selectedTalle = value;
  if (type === "genero") selectedGenero = value;
}

function applyFilters() {
  productosFiltrados = allProducts.filter(product => {
    return (
      (!selectedMarca || product.marca === selectedMarca) &&
      (!selectedSubcategoria || product["sub-clase"] === selectedSubcategoria) &&
      (!selectedTalle || product.talles === selectedTalle) &&
      (!selectedGenero || product.genero === selectedGenero) &&
      (!searchQuery || product.nombre.toLowerCase().includes(searchQuery))
    );
  });

  currentPage = 1;
  renderProducts();
}

function renderPaginacion() {
  const paginationDiv = document.getElementById("paginacion");
  paginationDiv.innerHTML = "";

  const totalPages = Math.ceil(productosFiltrados.length / productosPorPagina);
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.className = `pagination-btn ${i === currentPage ? "active" : ""}`;
    btn.onclick = () => {
      currentPage = i;
      renderProducts();
    };
    paginationDiv.appendChild(btn);
  }
}

function handleSearch() {
  searchQuery = document.getElementById("buscador").value.toLowerCase();
  applyFilters();
}

function viewProduct(id) {
  window.location.href = `/productos/${id}`;
}

loadProductos();
