import { Router } from "express";

const TareasRouter = Router();

const tareas = [
    {
        id: 1,
        titulo: "tarea 1",
        completada: false
    }
];

let siguienteId = 2;

TareasRouter.get("/", (req, res)=>{
    // res
    // status para modificar el status de la respuesta
    // json para enviar informacion en el body de la respuesta
    res.status(200).json(tareas);
});

TareasRouter.get("/:id", (req, res)=>{
    const id = req.params.id;

    if(!Number.isInteger(Number(id)) || Number(id) <= 0){
        return res.status(400).json({error: "El ID debe ser un numero valido"});
    }

    // LOGICA
    // find
    const tarea = tareas.find(tarea => tarea.id === parseInt(id));

    if(!tarea){
        return res.status(404).json({error: "Tarea no encontrada"});
    }

    res.status(200).json(tarea);
});

TareasRouter.post("/", (req, res)=>{
    const { titulo } = req.body;

    if(typeof titulo !== "string" || titulo.trim() === ""){
        return res.status(400).json({error: "El titulo es obligatorio y debe ser texto"});
    }

    const nuevaTarea = {
        id: siguienteId,
        titulo: titulo.trim(),
        completada: false
    };

    tareas.push(nuevaTarea);
    siguienteId++;

    res.status(201).json(nuevaTarea);
});

TareasRouter.patch("/:id", (req, res)=>{
    // obtener el id de la ruta
    const id = req.params.id;

    // obtener informacion del body
    const { titulo, completada } = req.body;

    if(!Number.isInteger(Number(id)) || Number(id) <= 0){
        return res.status(400).json({error: "El ID debe ser un numero valido"});
    }

    if(typeof titulo !== "string" || titulo.trim() === ""){
        return res.status(400).json({error: "El titulo es obligatorio y debe ser texto"});
    }

    if(typeof completada !== "boolean"){
        return res.status(400).json({error: "Completada debe ser true o false"});
    }

    const tarea = tareas.find(tarea => tarea.id === parseInt(id));

    if(!tarea){
        return res.status(404).json({error: "Tarea no encontrada"});
    }

    // actualizar tarea
    tarea.titulo = titulo.trim();
    tarea.completada = completada;

    // mandar respuesta
    res.status(200).json({message: "Tarea actualizada correctamente", tarea});
});

TareasRouter.delete("/:id", (req, res)=>{
    const id = req.params.id;

    if(!Number.isInteger(Number(id)) || Number(id) <= 0){
        return res.status(400).json({error: "El ID debe ser un numero valido"});
    }

    const indice = tareas.findIndex(tarea => tarea.id === parseInt(id));

    if(indice === -1){
        return res.status(404).json({error: "Tarea no encontrada"});
    }

    tareas.splice(indice, 1);

    res.status(200).json({message: "Tarea eliminada correctamente"});
});

export default TareasRouter;
