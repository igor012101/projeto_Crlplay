const Cliente = require("../models/cliente");

const createCliente = async (req, res) => {
 try {
   const { nome, sobrenome, genero, CPF, senha} = req.body;
   const newCliente = new Cliente({ nome, sobrenome, genero, CPF, senha});
   await newCliente.save();
   res.status(201).json(newCliente);
 } catch (err) {
   res.status(500).json({ error: "Erro ao cadastrar Cliente" });
 }
};

module.exports = { createCliente };

