<script setup>
import { useCarrinhoStore } from '@/stores/carrinho'
const carrinho = useCarrinhoStore()
const props = defineProps({
    nome: {
        type: String,
        required: true
    },
    imagem: {
        type: String,
    },
    preco: {
        type: String,
    }
})
function adicionar() {
    carrinho.adicionarProduto({
        nome: props.nome,
        imagem: props.imagem,
        preco: Number(props.preco.replace(',', '.')),
        tipo: 'produto'
    })
}
</script>
<template>
    <div class="card">
        <img v-if="imagem" :src="imagem" alt="">
        <div class="produto_info">
            <div class="produto_cabecalho">
                <h3>{{ nome }}</h3>
                <button class="botao_adicionar" @click="adicionar"> + </button>
            </div>
            <p> R$ {{ preco }}</p>
        </div>
    </div>
</template>

<style scoped>
.card{
    width: 200px;
    background-color: #C05D82;
    border-radius: 16px;
    overflow: hidden;
}
.card img{
    width: 100%;
    height: 185px;
    object-fit: cover;
    display: block;
}
.produto_info{
    padding: 15px;
    color: white;
}
.produto_cabecalho{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}
.produto_info h3{
    font-size: 18px;
    margin-bottom: 5px;
}
.produto_info p{
    font-size: 17px;
    font-weight: 400;
}
.botao_adicionar{
    background-color: #F3B2DE;
    color: #60354B;
    border: none;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    font-size: 25px;
    cursor: pointer;
    flex-shrink: 0;
}
.botao_adicionar:hover{
    background-color: #FCEAFF;
}
</style>