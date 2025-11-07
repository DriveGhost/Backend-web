const mongoose = require("mongoose");

const MensajeSchema = new mongoose.Schema({
    mensaje:String
}, { collection: 'Mensajes' });

mongoose.model("Mensajes", MensajeSchema)