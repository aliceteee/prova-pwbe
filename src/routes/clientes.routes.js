const express = require("express");
const router = express.Router();

const ClientesController = require("../controllers/clientes.controllers")

router.get("/clientes", ClientesController.listar);
router.get("/cliente/:cpf", ClientesController.buscar);
router.post("/cliente", ClientesController.cadastrar);
router.delete("/cliente/:id", ClientesController.apagar);
router.put("/cliente", ClientesController.alterar);
router.patch("/cliente/:id", ClientesController.atualizar);

module.exports = router;
