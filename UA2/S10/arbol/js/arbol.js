//arbol.js - Hijos del body, tagName de c/u, hijos -> lista, texto del 1er <li>, padre de lista

// document.body es el nodo <body>
const cuerpo = document.body;
const lista = document.querySelector("ul");

console.log("Cantidad de hijos:", cuerpo.children.length);
for (const h of cuerpo.children) {
  console.log("Hijo de <body>", h.tagName);
}

console.log("Talleres en la lista <ul>:", lista.children.length);

console.log("Primer taller:", lista.firstElementChild.textContent);

console.log("Padre de <ul>:", lista.parentElement.tagName);
