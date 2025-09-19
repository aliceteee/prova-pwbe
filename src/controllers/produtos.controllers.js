const produtos = require("../data/produtos.data");

//req -> Request(Requisição)
//res -> Response(Resposta)

const listar = (req, res) => {
    res.status(200).send(produtos).end();
};

const buscar = (req, res) => {
    // /produtos/id
    const idProduto = req.params.id;

    var prod = "Não encontrado";

    produtos.forEach((produto, index) => {
        if(produto.id === idProduto){
            prod = produto;
        }
    });

    res.send(prod).end();
};

const cadastrar = (req, res) => {
    const novoProduto = req.body;
    professores.push(novoProduto);
    res.status(201).send("Cadastrado com Sucesso!").end();
};

const apagar = (req, res) => {
    // /produtos/id => parametro
    const idProduto = req.params.id;

    var indice = -1;

    produtos.forEach((produto, index) => {
        if(produto.id === idProduto) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        produtos.splice(indice, 1);
        res.status(204).end();
    }
};

const alterar = (req, res) => {
    const produtoAlterado = req.body;

    var encontrei = false;

    produtos.forEach((produto, index) => {
        if(produto.id === produtoAlterado.id) {
            produtos[index] = produtoAlterado;
            encontrei = true;
        }
    });

    if(encontrei === false) {
        res.status(404).end();
    }else {
        res.status(201).end();
    }
};

const atualizar = (req, res) => {
    const idProduto = req.params.id;
    const novosDados = req.body;

    var indice = -1;

    produtos.forEach((produto, index) => {
        if(produto.id === idProduto) indice = index;
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        Object.keys(novosDados).forEach((key) => {
            produtos[indice][key] = novosDados[key];
        });
        res.status(204).end();
  }
};
 
module.exports = {
    listar,
    buscar,
    cadastrar,
    apagar,
    alterar,
    atualizar
};