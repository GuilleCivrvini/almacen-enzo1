const STORAGE_KEY = 'mercaderia_almacen_enzo';

const formMercaderia = document.getElementById('form-mercaderia');
const inputProducto = document.getElementById('producto');
const inputMarca = document.getElementById('marca');
const inputPrecio = document.getElementById('precio');
const feedback = document.getElementById('form-feedback');

const tablaBody = document.getElementById('tabla-mercaderia-body');
const tableWrapper = document.querySelector('.table-wrapper');
const estadoVacio = document.getElementById('estado-vacio');
const contadorItems = document.getElementById('contador-items');

let listaMercaderia = [];

const formateadorMoneda = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 2,
});

function obtenerMercaderiaStorage() {
  try {
    const datosGuardados = localStorage.getItem(STORAGE_KEY);
    if (!datosGuardados) return [];
    const parseados = JSON.parse(datosGuardados);
    return Array.isArray(parseados) ? parseados : [];
  } catch (error) {
    console.error('Error al leer localStorage:', error);
    return [];
  }
}

function guardarMercaderiaStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listaMercaderia));
}

function generarId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function actualizarContador() {
  const total = listaMercaderia.length;
  contadorItems.textContent = total === 1 ? '1 producto' : `${total} productos`;
}

function renderizarTabla() {
  tablaBody.innerHTML = '';
  actualizarContador();

  if (listaMercaderia.length === 0) {
    tableWrapper.classList.add('hidden');
    estadoVacio.classList.remove('hidden');
    return;
  }

  tableWrapper.classList.remove('hidden');
  estadoVacio.classList.add('hidden');

  listaMercaderia.forEach((item) => {
    const fila = document.createElement('tr');

    const celdaProducto = document.createElement('td');
    celdaProducto.textContent = item.producto;

    const celdaMarca = document.createElement('td');
    celdaMarca.textContent = item.marca;

    const celdaPrecio = document.createElement('td');
    celdaPrecio.className = 'col-precio precio-valor';
    celdaPrecio.textContent = formateadorMoneda.format(item.precio);

    const celdaAcciones = document.createElement('td');
    celdaAcciones.className = 'col-acciones';

    const botonEliminar = document.createElement('button');
    botonEliminar.type = 'button';
    botonEliminar.className = 'btn-delete';
    botonEliminar.textContent = 'Eliminar';
    botonEliminar.setAttribute('aria-label', `Eliminar ${item.producto}`);
    botonEliminar.addEventListener('click', () => eliminarProducto(item.id));

    celdaAcciones.appendChild(botonEliminar);
    fila.append(celdaProducto, celdaMarca, celdaPrecio, celdaAcciones);
    tablaBody.appendChild(fila);
  });
}

function agregarProducto(evento) {
  evento.preventDefault();
  feedback.textContent = '';

  const producto = inputProducto.value.trim();
  const marca = inputMarca.value.trim();
  const precio = Number.parseFloat(inputPrecio.value);

  if (!producto || !marca || Number.isNaN(precio) || precio < 0) {
    feedback.textContent = 'Completá producto, marca y un precio válido mayor o igual a 0.';
    return;
  }

  const nuevoItem = {
    id: generarId(),
    producto,
    marca,
    precio,
  };

  listaMercaderia.push(nuevoItem);
  guardarMercaderiaStorage();
  renderizarTabla();

  formMercaderia.reset();
  inputProducto.focus();
}

function eliminarProducto(id) {
  listaMercaderia = listaMercaderia.filter((item) => item.id !== id);
  guardarMercaderiaStorage();
  renderizarTabla();
}

document.addEventListener('DOMContentLoaded', () => {
  listaMercaderia = obtenerMercaderiaStorage();
  renderizarTabla();
  formMercaderia.addEventListener('submit', agregarProducto);
});