const express = require("express");
const router = express.Router();

const ProdutosController = require("../controllers/produtos.controllers");

router.get("/produtos", ProdutosController.listar);
router.get("/produto/:id", ProdutosController.buscar);
router.post("/produto", ProdutosController.cadastrar);
router.delete("/produto/:id", ProdutosController.apagar);
router.put("/produto", ProdutosController.alterar);
router.patch("/produto/:id", ProdutosController.atualizar);

module.exports = router;