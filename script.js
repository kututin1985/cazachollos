// 1. Nuestra "Base de Datos" de chollos (Aquí es donde luego conectaremos la automatización)
const chollos = [
    {
        titulo: "Auriculares Inalámbricos Sony",
        precio: "49.99€",
        precioOriginal: "89.99€",
        enlace: "https://amazon.es", // Aquí irá tu link de referido
        imagen: "https://via.placeholder.com/150",
        categoria: "Tecnología"
    },
    {
        titulo: "Zapatillas Nike Air Max",
        precio: "75.00€",
        precioOriginal: "120.00€",
        enlace: "https://amazon.es",
        imagen: "https://via.placeholder.com/150",
        categoria: "Moda"
    },
    {
        titulo: "Cafetera Nespresso Cápsulas",
        precio: "59.00€",
        precioOriginal: "99.00€",
        enlace: "https://amazon.es",
        imagen: "https://via.placeholder.com/150",
        categoria: "Hogar"
    }
];

const contenedor = document.getElementById('contenedor-ofertas');
const buscador = document.getElementById('input-busqueda');

// 2. Función para mostrar los chollos en pantalla
function mostrarChollos(lista) {
    contenedor.innerHTML = ''; // Limpiamos la web
    
    lista.forEach(chollo => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${chollo.imagen}" alt="${chollo.titulo}">
            <div class="info">
                <span class="categoria">${chollo.categoria}</span>
                <h3>${chollo.titulo}</h3>
                <p class="precio">${chollo.precio} <span class="original">${chollo.precioOriginal}</span></p>
                <a href="${chollo.enlace}" target="_blank" class="btn-ver">Ver Chollo en Amazon</a>
            </div>
        `;
        contenedor.appendChild(card);
    });
}

// 3. Lógica del Buscador
buscador.addEventListener('input', (e) => {
    const texto = e.target.value.toLowerCase();
    const filtrados = chollos.filter(chollo => 
        chollo.titulo.toLowerCase().includes(texto) || 
        chollo.categoria.toLowerCase().includes(texto)
    );
    mostrarChollos(filtrados);
});

// Arrancar la web mostrando todo al principio
mostrarChollos(chollos);