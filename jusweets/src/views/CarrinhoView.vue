<script setup>
import { useCarrinhoStore } from '@/stores/carrinho'
const carrinho = useCarrinhoStore()
function formatarPreco(valor) {
    return Number(valor).toFixed(2).replace('.', ',')
}
</script>
<template>
    <section class="pagina_carrinho">
        <div class="conteudo_carrinho">
            <h1>Meu Carrinho</h1>
            <p class="subtitulo">Suas sobremesas escolhidas estão aqui!</p>
            <div v-if="carrinho.produtos.length > 0" class="area_carrinho">
                <div class="lista_produtos">
                    <div
                        v-for="produto in carrinho.produtos"
                        :key="produto.nome + produto.tipo"
                        class="produto_carrinho"
                    >
                        <img :src="produto.imagem" :alt="produto.nome">
                        <div class="informacoes_produto">
                            <h2>{{ produto.nome }}</h2>
                            <p v-if="produto.descricao"> {{ produto.descricao }} </p>
                            <span>R$ {{ formatarPreco(produto.preco) }}</span>
                        </div>
                        <div class="controle_quantidade">
                            <button
                                @click="carrinho.atualizarQuantidade(
                                    produto.nome,
                                    produto.tipo,
                                    produto.quantidade - 1
                                )"
                                :disabled="produto.quantidade <= 1"
                            > − </button>
                            <span>{{ produto.quantidade }}</span>
                            <button
                                @click="carrinho.atualizarQuantidade(
                                    produto.nome,
                                    produto.tipo,
                                    produto.quantidade + 1
                                )"
                            > + </button>
                        </div>
                        <button
                            class="remover_produto"
                            @click="carrinho.removerProduto(produto.nome, produto.tipo)"
                        > Remover </button>
                    </div>
                </div>
                <div class="resumo_pedido">
                    <h2>Resumo do pedido</h2>
                    <div class="linha_resumo">
                        <span>Subtotal</span>
                        <span>R$ {{ formatarPreco(carrinho.total) }}</span>
                    </div>
                    <div class="linha_total">
                        <strong>Total</strong>
                        <strong>R$ {{ formatarPreco(carrinho.total) }}</strong>
                    </div>
                </div>
            </div>
            <div v-else class="carrinho_vazio">
                <h2>Seu carrinho está vazio!</h2>
                <p>Que tal escolher alguns docinhos para alegrar seu dia?</p>
                <RouterLink to="/cardapio">Explorar cardápio</RouterLink>
            </div>
        </div>
    </section>
</template>

<style scoped>
.pagina_carrinho{
    width: 100%;
    min-height: 600px;
    background-color: #FFF0B9;
    padding: 60px 8%;
}
.conteudo_carrinho{
    max-width: 1100px;
    margin: auto;
}
h1{
    color: #562C3B;
    font-size: 36px;
    margin-bottom: 10px;
}
.subtitulo{
    color: #562C3B;
    margin-bottom: 40px;
}
.area_carrinho{
    display: flex;
    align-items: flex-start;
    gap: 35px;
}
.lista_produtos{
    flex: 2;
}
.produto_carrinho{
    display: flex;
    align-items: center;
    gap: 20px;
    background-color: #F9DCE5;
    padding: 20px;
    border-radius: 16px;
    margin-bottom: 20px;
    color: #C05D82;
}
.produto_carrinho img{
    width: 110px;
    height: 110px;
    object-fit: cover;
    border-radius: 12px;
}
.informacoes_produto{
    flex: 1;
}
.informacoes_produto h2{
    font-size: 20px;
    margin-bottom: 8px;
}
.informacoes_produto p{
    font-size: 13px;
    margin-bottom: 8px;
}
.informacoes_produto span{
    font-weight: bold;
}
.controle_quantidade{
    display: flex;
    align-items: center;
    gap: 12px;
}
.controle_quantidade button{
    width: 28px;
    height: 28px;
    border: none;
    border-radius: 50%;
    background-color: #C05D82;
    color: white;
    font-size: 18px;
    cursor: pointer;
}
.controle_quantidade button:disabled{
    opacity: 0.4;
    cursor: not-allowed;
}
.remover_produto{
    border: none;
    background: none;
    color: #C05D82;
    text-decoration: underline;
    cursor: pointer;
}
.resumo_pedido{
    flex: 1;
    background-color: #F9DCE5;
    color: #C05D82;
    padding: 25px;
    border-radius: 16px;
}
.resumo_pedido h2{
    font-size: 22px;
    margin-bottom: 25px;
}
.linha_resumo, .linha_total{
    display: flex;
    justify-content: space-between;
    margin-bottom: 18px;
}
.linha_total{
    border-top: 1px solid #C05D82;
    padding-top: 18px;
    font-size: 19px;
}
.carrinho_vazio{
    text-align: center;
    padding: 70px 20px;
    background-color: #F9DCE5;
    border-radius: 16px;
    color: #C05D82;
}
.carrinho_vazio h2{
    margin-bottom: 15px;
}
.carrinho_vazio p{
    margin-bottom: 25px;
}
.carrinho_vazio a{
    display: inline-block;
    background-color: #C05D82;
    color: white;
    text-decoration: none;
    padding: 12px 25px;
    border-radius: 20px;
}
</style>
