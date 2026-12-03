<script setup>
import CardPadrao from '@/components/CardPadrao.vue'
import baunilha from '@/assets/css/Imagens/Cupcakes/Cupcake Baunilha.jfif'
import biscoff from '@/assets/css/Imagens/Cupcakes/Cupcake Biscoff.jfif'
import cenoura from '@/assets/css/Imagens/Cupcakes/Cupcake Cenoura.jfif'
import chocolate from '@/assets/css/Imagens/Cupcakes/Cupcake Chocolate.jfif'
import churros from '@/assets/css/Imagens/Cupcakes/Cupcake Churros.jfif'
import ferrero from '@/assets/css/Imagens/Cupcakes/Cupcake Ferrero.jfif'
import lavanda from '@/assets/css/Imagens/Cupcakes/Cupcake Lavanda.jfif'
import limao from '@/assets/css/Imagens/Cupcakes/Cupcake Limão.jfif'
import morango from '@/assets/css/Imagens/Cupcakes/Cupcake Morango.jfif'
import oreo from '@/assets/css/Imagens/Cupcakes/Cupcake Oreo.jfif'
import pistache from '@/assets/css/Imagens/Cupcakes/Cupcake Pistache.jfif'
import redelverty from '@/assets/css/Imagens/Cupcakes/Cupcake RedElverty.jfif'
import macarons15 from '@/assets/css/Imagens/Lembrancinhas/15_Macarons.jfif'
import macarons5 from '@/assets/css/Imagens/Lembrancinhas/5_Macarons.jfif'
import alfajor from '@/assets/css/Imagens/Lembrancinhas/Alfajor.jfif'
import bem_casados from '@/assets/css/Imagens/Lembrancinhas/Bem Casados.jfif'
import biscoitos from '@/assets/css/Imagens/Lembrancinhas/Biscoitos Natalinos.jfif'
import cookies from '@/assets/css/Imagens/Lembrancinhas/Cookies.jfif'
import banoffee from '@/assets/css/Imagens/Lembrancinhas/Mini Banoffee.jfif'
import brownie from '@/assets/css/Imagens/Lembrancinhas/Mini Brownie.jfif'
import cheesecake from '@/assets/css/Imagens/Lembrancinhas/Mini Cheesecake.jfif'
import mini_churros from '@/assets/css/Imagens/Lembrancinhas/Mini Churros.jfif'
import pudim from '@/assets/css/Imagens/Lembrancinhas/Mini Pudim.jfif'
import torta from '@/assets/css/Imagens/Lembrancinhas/Mini Torta.jfif'
import pipoca from '@/assets/css/Imagens/Lembrancinhas/Pipoca Doce.jfif'
import suspiros from '@/assets/css/Imagens/Lembrancinhas/Suspiros.jfif'

const produtos = [
    { nome: 'Cupcake Baunilha', imagem: baunilha, preco: '15,00' },
    { nome: 'Cupcake Biscoff', imagem: biscoff, preco: '15,00' },
    { nome: 'Cupcake Cenoura', imagem: cenoura, preco: '15,00' },
    { nome: 'Cupcake Chocolate', imagem: chocolate, preco: '15,00' },
    { nome: 'Cupcake Churros', imagem: churros, preco: '15,00' },
    { nome: 'Cupcake Ferrero', imagem: ferrero, preco: '15,00' },
    { nome: 'Cupcake Lavanda', imagem: lavanda, preco: '15,00' },
    { nome: 'Cupcake Limão', imagem: limao, preco: '15,00' },
    { nome: 'Cupcake Morango', imagem: morango, preco: '15,00' },
    { nome: 'Cupcake Oreo', imagem: oreo, preco: '15,00' },
    { nome: 'Cupcake Pistache', imagem: pistache, preco: '15,00' },
    { nome: 'Cupcake Red Elverty', imagem: redelverty, preco: '15,00' },
    { nome: '15 Macarons', imagem: macarons15, preco: '60,00' },
    { nome: '5 Macarons', imagem: macarons5, preco: '20,00' },
    { nome: 'Alfajor', imagem: alfajor, preco: '15,00' },
    { nome: 'Bem-casados', imagem: bem_casados, preco: '15,00' },
    { nome: 'Biscoitos Natalinos', imagem: biscoitos, preco: '15,00' },
    { nome: 'Cookies', imagem: cookies, preco: '15,00' },
    { nome: 'Mini Banoffee', imagem: banoffee, preco: '15,00' },
    { nome: 'Mini Brownie', imagem: brownie, preco: '15,00' },
    { nome: 'Mini Cheesecake', imagem: cheesecake, preco: '15,00' },
    { nome: 'Mini Churros', imagem: mini_churros, preco: '15,00' },
    { nome: 'Mini Pudim', imagem: pudim, preco: '15,00' },
    { nome: 'Mini Torta', imagem: torta, preco: '15,00' },
    { nome: 'Pipoca Doce', imagem: pipoca, preco: '15,00' },
    { nome: 'Suspiros', imagem: suspiros, preco: '15,00' }
]
</script>
<template>
    <section class="opcoes_cupcakes">
        <h1>Cupcakes & Lembrancinhas</h1>
        <div class="cupcakes">
            <CardPadrao
                v-for="produto in produtos"
                :key="produto.nome"
                :nome="produto.nome"
                :imagem="produto.imagem"
                :preco="produto.preco"
            />
        </div>
    </section>
</template>

<style scoped>
.opcoes_cupcakes{
    background-color: #FBE9FC;
    padding: 50px;
}
.opcoes_cupcakes h1{
    color: #60354B;
    text-align: center;
    font-size: 36px;
    font-weight: normal;
    margin-bottom: 40px;
}
.cupcakes{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 35px;
}
</style>
