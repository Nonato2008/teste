import produtoController from "../controllers/produto.controller.js";
import { Router } from "express";

const produtoRoutes = Router();

produtoRoutes.post('/produtos/cadatro ', produtoController.cadastrarProduto)
produtoRoutes.get('/produtos', produtoController.selecionarProdutos)
produtoRoutes.get('/produtos', produtoController.deletarProduto)

export default produtoRoutes