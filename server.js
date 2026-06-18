const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("✅ Conectado a MongoDB Atlas"))
    .catch(err => console.error("❌ Error MongoDB:", err));

// Esquema de Tenis
const tenisSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    marca: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true
    }
});

const Tenis = mongoose.model("Tenis", tenisSchema);

// Obtener todos los tenis
app.get("/api/tenis", async (req, res) => {
    try {
        const tenis = await Tenis.find();
        res.json(tenis);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Agregar tenis
app.post("/api/tenis", async (req, res) => {
    try {
        const nuevoTenis = new Tenis({
            nombre: req.body.nombre,
            marca: req.body.marca,
            precio: req.body.precio
        });

        const guardado = await nuevoTenis.save();
        res.json(guardado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Editar tenis
app.put("/api/tenis/:id", async (req, res) => {
    try {
        const actualizado = await Tenis.findByIdAndUpdate(
            req.params.id,
            {
                nombre: req.body.nombre,
                marca: req.body.marca,
                precio: req.body.precio
            },
            { new: true }
        );

        res.json(actualizado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Eliminar tenis
app.delete("/api/tenis/:id", async (req, res) => {
    try {
        await Tenis.findByIdAndDelete(req.params.id);
        res.json({ mensaje: "Tenis eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor funcionando en puerto ${PORT}`);
});