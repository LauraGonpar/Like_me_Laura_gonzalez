import express from "express";
import cors from "cors";
import { agregarPost, obtenerPosts } from "./consultas.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.get("/posts", async (req, res) => {
  const posts = await obtenerPosts();
  res.json(posts);
});

app.post("/posts", async (req, res) => {
  try {
    const { titulo, img, descripcion } = req.body;

    await agregarPost(titulo, img, descripcion);

    res.send("Post agregado con éxito");
  } catch (error) {
    console.error("Error en el servidor:", error.message);
    res.status(500).send(error.message);
  }
});

app.listen(PORT, () => console.log(`Servidor encendido en el puerto ${PORT}`));
