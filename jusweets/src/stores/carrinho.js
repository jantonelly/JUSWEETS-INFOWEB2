import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
export const useCarrinhoStore = defineStore('carrinho', () => {
    const produtos = ref(
        JSON.parse(localStorage.getItem('carrinho')) || []
    )

    function adicionarProduto(produto) {
        const existente = produtos.value.find(
            item => item.nome === produto.nome && item.tipo === produto.tipo
        )
        if (existente) { existente.quantidade++} 
        else {
            produtos.value.push({
                ...produto,
                quantidade: 1
            })
        }

        salvarCarrinho()
    }

    function removerProduto(nome, tipo) {
        produtos.value = produtos.value.filter(
            item => item.nome !== nome || item.tipo !== tipo
        )
        salvarCarrinho()
    }

    function atualizarQuantidade(nome, tipo, quantidade) {
        const produto = produtos.value.find(
            item => item.nome === nome && item.tipo === tipo
        )
        if (produto && quantidade > 0) {
            produto.quantidade = quantidade
        }
        salvarCarrinho()
    }

    const total = computed(() => {
        return produtos.value.reduce((soma, produto) => {
            return soma + produto.preco * produto.quantidade
        }, 0)
    })

    function salvarCarrinho() {
        localStorage.setItem('carrinho', JSON.stringify(produtos.value))
    }

    return {
        produtos,
        total,
        adicionarProduto,
        removerProduto,
        atualizarQuantidade
    }
})