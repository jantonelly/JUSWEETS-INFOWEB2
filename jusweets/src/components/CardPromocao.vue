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
    descricao: {
        type: String,
    },
    preco: {
        type: String,
    }
})
function adicionar(){
    carrinho.adicionarProduto({
        nome: props.nome,
        imagem: props.imagem,
        descricao: props.descricao,
        preco: Number(props.preco.replace(',', '.')),
        tipo: 'promocao'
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
            <p>{{ descricao }}</p>
            <p>R$ {{preco}} </p>
        </div>
    </div>
</template>

<style scoped>
.card{
    display: flex;
    align-items: center;
    width: 100%;
    background-color: #FFF0B8;
    border-radius: 28px;
    overflow: hidden;
}

.card img{
    width: 44%;
    height: 356px;
    object-fit: cover;
    display: block;
}

.produto_info{
    flex: 1;
    padding: 50px;
    color: #60354B;
}
.produto_cabecalho{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
}
.produto_info h3{
    font-size: 38px;
    font-weight: normal;
    margin-bottom: 18px;
}
.produto_info p{
    font-size: 17px;
    line-height: 1.6;
}
.botao_adicionar{
    background-color: #F3B2DE;
    color: #60354B;
    border: none;
    border-radius: 50%;
    width: 42px;
    height: 42px;
    font-size: 30px;
    cursor: pointer;
    flex-shrink: 0;
}
.botao_adicionar:hover{
    background-color: #FCEAFF;
}
</style>