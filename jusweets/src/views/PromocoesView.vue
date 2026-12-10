<script setup lang="ts">
import CardPromocao from '@/components/CardPromocao.vue'
import cupcake_docinhos_4 from '@/assets/css/Imagens/Promocoes/1 Cupcake + 4 Docinhos.jfif'
import brownies_2_docinhos_4 from '@/assets/css/Imagens/Promocoes/2 Brownies + 4 Docinhos.jpg'
import brownies_4 from '@/assets/css/Imagens/Promocoes/4 Brownies.jfif'
import cookies_4_brownies_4 from '@/assets/css/Imagens/Promocoes/4 Cookies + 4 Brownies.jfif'
import cupcakes_4 from '@/assets/css/Imagens/Promocoes/4 Cupcakes.jpg'
import fatias_4 from '@/assets/css/Imagens/Promocoes/4 Fatias.jfif'
import docinhos_6_bolo from '@/assets/css/Imagens/Promocoes/6 Docinhos + Bolo.jfif'
import docinhos_25_bolo from '@/assets/css/Imagens/Promocoes/25 Docinhos + Bolo.jfif'
import docinhos_30_bolo from '@/assets/css/Imagens/Promocoes/30 Docinhos + Bolo.jfif'

const produtos = [
    { nome: '4 Docinhos + Cupcakes', imagem: cupcake_docinhos_4, descricao: 'd', preco: '100,00' },
    { nome: '2 Brownies + 4 Docinhos', imagem: brownies_2_docinhos_4, descricao: '', preco: '110,00' },
    { nome: '4 Brownies', imagem: brownies_4, descricao: '', preco: '120,00' },
    { nome: '4 Cookies + 4 Brownies', imagem: cookies_4_brownies_4, descricao: '', preco: '130,00' },
    { nome: '4 Cupcakes', imagem: cupcakes_4, descricao: '', preco: '140,00' },
    { nome: '4 Fatias', imagem: fatias_4, descricao: '', preco: '150,00' },
    { nome: '6 Docinhos + Bentô Cake', imagem: docinhos_6_bolo, descricao: '', preco: '160,00' },
    { nome: '25 Docinhos + Bolo', imagem: docinhos_25_bolo, descricao: '', preco: '170,00' },
    { nome: '30 Docinhos + Bolo', imagem: docinhos_30_bolo, descricao: '', preco: '180,00' }
]
</script>
<template>
    <section class="promocoes">
        <h1>Promoções</h1>
        <div class="promos">
            <CardPromocao
                v-for="produto in produtos"
                :key="produto.nome"
                :nome="produto.nome"
                :imagem="produto.imagem"
                :descricao="produto.descricao"
                :preco="produto.preco"
            />
        </div>
    </section>
</template>
<style scoped>
.promocoes {
    background-color: #CEF0E9;
    padding: 80px;
    min-height: 100vh;
}

.promos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 30px;
    background-color: #FFF0B8;
    border-radius: 30px;
    padding: 40px;
}
</style>