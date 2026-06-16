const API = "/api/tenis";

async function cargar() {

    const res = await fetch(API);
    const datos = await res.json();

    let html = "";

    datos.forEach(t => {

        html += `
        <div class="card">
            <h3>${t.nombre}</h3>
            <p>Marca: ${t.marca}</p>
            <p>Precio: $${t.precio}</p>

            <button onclick="eliminar('${t._id}')">
                Eliminar
            </button>
        </div>
        `;
    });

    document.getElementById("lista").innerHTML = html;
}

async function agregar() {

    const nombre = document.getElementById("nombre").value;
    const marca = document.getElementById("marca").value;
    const precio = document.getElementById("precio").value;

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre,
            marca,
            precio
        })
    });

    document.getElementById("nombre").value = "";
    document.getElementById("marca").value = "";
    document.getElementById("precio").value = "";

    cargar();
}

async function eliminar(id) {

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    cargar();
}

cargar();