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

            <button onclick="editar('${t._id}','${t.nombre}','${t.marca}','${t.precio}')">
                Editar
            </button>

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

    limpiar();
    cargar();
}

function editar(id, nombre, marca, precio) {
    document.getElementById("idEditar").value = id;
    document.getElementById("nombre").value = nombre;
    document.getElementById("marca").value = marca;
    document.getElementById("precio").value = precio;
}

async function actualizar() {
    const id = document.getElementById("idEditar").value;

    if (!id) {
        alert("Selecciona un tenis para editar");
        return;
    }

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: document.getElementById("nombre").value,
            marca: document.getElementById("marca").value,
            precio: document.getElementById("precio").value
        })
    });

    limpiar();
    cargar();
}

async function eliminar(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    cargar();
}

function limpiar() {
    document.getElementById("idEditar").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("marca").value = "";
    document.getElementById("precio").value = "";
}

cargar();