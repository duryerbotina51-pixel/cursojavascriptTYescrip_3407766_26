console.log("=== EXPLORANDO EL DOM ===");

const titulo = document.querySelector("#titulo");
const descripcion = document.querySelector(".descripcion");
const catalogo = document.getElementById("catalogo");
const productos = document.querySelectorAll(".producto");

console.log(titulo.textContent);
console.log("Cantidad de productos: " + productos.length);

productos.forEach((producto, index) => {
  const nombre = producto.querySelector("h2").textContent;
  console.log("Producto " + (index + 1) + ": " + nombre);
});

console.log("=== NAVEGANDO POR EL DOM ===");

const primerProducto = productos[0];
const nombreProducto = primerProducto.firstElementChild;
const precioProducto = nombreProducto.nextElementSibling;
const botonProducto = precioProducto.nextElementSibling;
const padreProducto = primerProducto.parentElement;
const hijosProducto = primerProducto.children;

console.log("Nombre: " + nombreProducto.textContent);
console.log("Precio: " + precioProducto.textContent);
console.log("Boton: " + botonProducto.textContent);
console.log("Padre: " + padreProducto.id);
console.log(hijosProducto);

titulo.textContent = "TechStore — Tecnología para todos";
descripcion.textContent = "3 productos disponibles";

const segundoProducto = productos[1];
segundoProducto.firstElementChild.textContent = "Monitor LG UltraWide";

console.log("=== ATRIBUTOS ===");

productos.forEach((producto) => {
  console.log(producto.dataset.id);
});

productos.forEach((producto) => {
  producto.dataset.stock = "10";
});

function destacarProducto(producto) {
  producto.classList.add("destacado");
  producto.style.backgroundColor = "#fff8e1";
  producto.style.border = "2px solid #f5a623";
}

destacarProducto(primerProducto);
destacarProducto(productos[2]);

console.log("=== RESPUESTAS ===");
console.log("1. children devuelve los elementos hijos de un elemento, sin contar textos ni comentarios.");
console.log("2. textContent solo trae o cambia el texto. innerHTML trae o cambia el texto y tambien el HTML.");
console.log("3. dataset permite leer y escribir los atributos data- de forma facil, como si fueran propiedades.");
console.log("4. style cambia el estilo directo del elemento. classList sirve para agregar o quitar clases CSS.");
