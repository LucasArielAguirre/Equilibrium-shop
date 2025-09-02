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
    // Convertir las claves del objeto en una propiedad `id` dentro de cada producto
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
    productosDiv.innerHTML = "<p>No se encontraron productos.</p>";
    return;
  }

  productsToShow.forEach(product => {
    const card = document.createElement("div");
    card.className =
      "rounded-lg p-4 flex flex-col items-start mb-4 cursor-pointer bg-white border-border transition-all border hover:shadow-lg h-100";

    const nombre = product.nombre;
    const img = product.img || "https://via.placeholder.com/150x150?text=Sin+Imagen";
    const marca = product.marca;
    const subcat = product["sub-clase"];
    const precio = product.precio;
    const talle = product.talles;
    const genero = product.genero;

    card.innerHTML = `
      <img src='${img}' alt='${nombre}' class='w-full h-55 object-cover rounded mb-2 text-black'/>
      <span class='text-lg font-light mb-2 text-black text-xl'>${nombre}</span>
      <div class='flex gap-2 mb-2 flex-wrap'>
        <span class='px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-light'>#${marca}</span>
        <span class='px-2 py-1 bg-black text-white rounded text-xs font-light'>#${subcat}</span>
        <span class='px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-light'>#${talle}</span>
        <span class='px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-light'>#${genero}</span>
      </div>
      <span class='text-base text-green-400 font-semibold'>${precio} USD</span>
      <div class="flex justify-between items-center mt-4 w-full">
        <a href='/editarProducto/${product.id}' class='text-blue-500 hover:text-blue-600 flex items-center'>
          <i data-feather="edit" class="mr-2"></i> Editar
        </a>
        <form method="POST" action="/borrarProducto/${product.id}" onsubmit="return confirm('¿Estás seguro de que deseas eliminar este producto?');">
          <button type="submit" class="text-red-500 hover:text-red-600 flex items-center">
            <i data-feather="trash-2" class="mr-2"></i> Eliminar
          </button>
        </form>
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
