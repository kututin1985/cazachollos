// 1. Tu ID oficial de Afiliado (¡No la toques, es tu firma!)
const MI_ID_AFILIADO = "cazachollos19-21";

// 2. Nuestra lista de chollos (Aquí iremos añadiendo más cada día)
const chollos = [
    {
        titulo: "Echo Dot (5.ª generación) - Altavoz inteligente",
        precio: "34.99€",
        precioOriginal: "64.99€",
        asin: "B09B8V1LZ3", // El código interno de Amazon
        imagen: "https://m.media-amazon.com/images/I/71Y6pYx-f9L._AC_SL1500_.jpg",
        categoria: "Tecnología"
    },
    {
        titulo: "Freidora de Aire Cecotec 5.5L",
        precio: "69.00€",
        precioOriginal: "89.90€",
        asin: "B09G3B6X6T",
        imagen: "https://m.media-amazon.com/images/I/61Nl8A7M+7L._AC_SL1500_.jpg",
        categoria: "Hogar"
    },
    {
        titulo: "Sartenes BRA Prior (Set de 3)",
        precio: "45.99€",
        precioOriginal: "105.00€",
        asin: "B0091XOXUK",
        imagen: "https://m.media-amazon.com/images/I/6168-9+787L._AC_SL1200_.jpg",
        categoria: "Hogar"
    }
];

const contenedor = document.getElementById('contenedor-ofertas');
const buscador = document.getElementById('input-busqueda');

// 3. Función para pintar los chollos en la web
function mostrarChollos(lista) {
    contenedor.innerHTML = ''; 
    
    lista.forEach(chollo => {
        // Construimos el enlace de afiliado real
        const linkAfiliado = `https://www.amazon.es/dp/${chollo.asin}?tag=${MI_ID_AFILIADO}`;
        
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${chollo.imagen}" alt="${chollo.titulo}">
            <div class="info">
                <span class="categoria">${chollo.categoria}</span>
                <h3>${chollo.titulo}</h3>
                <p class="precio">${chollo.precio} <span class="original">${chollo.precioOriginal}</span></p>
                <a href="${linkAfiliado}" target="_blank" class="btn-ver">Ver Chollo en Amazon</a>
            </div>
        `;
        contenedor.appendChild(card);
    });
}

// 4. Lógica del buscador en tiempo real
buscador.addEventListener('input', (e) => {
    const texto = e.target.value.toLowerCase();
    const filtrados = chollos.filter(c => 
        c.titulo.toLowerCase().includes(texto) || 
        c.categoria.toLowerCase().includes(texto)
    );
    mostrarChollos(filtrados);
});

// Arrancar la web
mostrarChollos(chollos);