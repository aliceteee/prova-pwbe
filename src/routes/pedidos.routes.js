const express = require("express");
const router = express.Router();

const PedidosController = require("../controllers/pedidos.controllers")

router.get("/pedidos", PedidosController.listar);
router.get("/pedido/:id", PedidosController.buscar);
router.post("/pedido", PedidosController.registrar);
router.delete("/pedido/:id", PedidosController.apagar);
router.put("/pedido", PedidosController.alterar);
router.patch("/pedido/:id", PedidosController.atualizar);

module.exports = router;
