import { defineStore } from 'pinia'
import { ref } from 'vue'
import { produtosIniciais } from '@/data/produtos'

export const useProdutosStore = defineStore('produtos', () => {
    const produtosSalvos = localStorage.getItem('produtos')
    const produtos = ref(
        produtosSalvos ? JSON.parse(produtosSalvos) : [...produtosIniciais])
    function salvarProdutos() {
        localStorage.setItem('produtos', JSON.stringify(produtos.value))}
    function listarProdutos(categoria = null) {
        if (categoria) {
            return produtos.value.filter(
                produto => produto.categoria === categoria)}
        return produtos.value}
    function adicionarProduto(novoProduto) {
        const novoId = Math.max(
            0,
            ...produtos.value.map(produto => produto.id)) + 1
        produtos.value.push({
            ...novoProduto,
            id: novoId})
        salvarProdutos()}
    function editarProduto(id, dadosAtualizados) {
        const produto = produtos.value.find(
            produto => produto.id === id)
        if (produto){
            Object.assign(produto, dadosAtualizados)
            salvarProdutos()}}
    function excluirProduto(id){
        produtos.value = produtos.value.filter(
            produto => produto.id !== id)
        salvarProdutos()}
    return {
        produtos,
        listarProdutos,
        adicionarProduto,
        editarProduto,
        excluirProduto
    }
})
