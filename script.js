// Simulador de base de datos de chollos
const baseDeDatos = [
    { nombre: "Auriculares Bluetooth", antes: 59.99, ahora: 19.99, img: "🎧" },
    { nombre: "Reloj Inteligente", antes: 120.00, ahora: 45.00, img: "⌚" },
    { nombre: "Freidora de Aire", antes: 89.00, ahora: 62.00, img: "🍳" },
    { nombre: "Zapatillas Deportivas", antes: 75.00, ahora: 34.95, img: "👟" }
];

const contenedor = document.getElementById('contenedor-ofertas');
const boton = document.getElementById('btn-actualizar');

function mostrarChollos() {
    // Limpiamos el contenedor antes de mostrar
    contenedor.innerHTML = "";

    baseDeDatos.forEach(producto => {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta-chollo');

        tarjeta.innerHTML = `
            <div style="font-size: 3rem;">${producto.img}</div>
            <h3>${producto.nombre}</h3>
            <p class="precio-antes">${producto.antes}€</p>
            <p class="precio-ahora">${producto.ahora}€</p>
            <button style="background: #ff4500; padding: 5px 15px; font-size: 0.8rem;">Ver en Amazon</button>
        `;
        
        contenedor.appendChild(tarjeta);
    });
}

// Escuchar el click del botón
boton.addEventListener('click', () => {
    alert("¡Buscando ofertas frescas en Amazon!");
    mostrarChollos();
});

// Mostrar chollos al cargar la página por primera vez
mostrarChollos();