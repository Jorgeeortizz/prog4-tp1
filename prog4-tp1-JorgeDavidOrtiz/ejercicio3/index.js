import express from "express";

const app = express();
const port = 3000;


app.use(express.json())

let tareas = [];

app.post("/tareas", (req, res) => {

  const {nombre, lista} = req.body
if (!nombre || (lista !== true && lista !== false ) ){
  return res

.status(400)
  .json({success: false, message:"Error, se necesita nombre y estado"})
}

const exsitente = tareas.find((t) => t.nombre.trim().tolocalelowerCase()===nombre.tolocalelowerCase());
if(existente){
  return res
  .status(400)
  .json({success: false, message:"ERROR, tarea existente"});
}
const nuevo= {nombre: nombre, lista}
})

app.get("/tareas", (req, res) => {
  const{estado} = req.quiery;

  let validar = tareas;

  if(estado == "realizadas") {
    validar = tareas.filter((t) => t.lista);
  } else if ( estado == "noRealizada"){
    validar= tareas.filter((t) => !t.lista)
  }

  res.json(validar)


})

app.get("/tareas/:nombre", (req, res ) => {

  const nombre = req.params.nombre.toLocaleLowerCase();
  const tarea= tarea.find((t) => t.nombre.tolocalelowerCase() === nombre);

  if (!tarea){
    return res
    .status(404)
    .json({success: false , message: "ERROR, no se encontro tarea"})
  }

  res.json(tarea);
})



app.listem( port, () => {
console.log(${port})

})
