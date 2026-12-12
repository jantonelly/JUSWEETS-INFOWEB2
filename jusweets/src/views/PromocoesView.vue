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
    { nome: '4 Docinhos + Cupcakes', imagem: cupcake_docinhos_4, descricao: 'Uma combinação de quatro docinhos artesanais e um cupcake RedElverty, para alegrar seu momento!', preco: '50,00' },
    { nome: '2 Brownies + 4 Docinhos', imagem: brownies_2_docinhos_4, descricao: 'Dois brownies deliciosos acompanhados de quatro docinhos artesanais, feitos com material da mais alta qualidade!', preco: '70,00' },
    { nome: '4 Brownies', imagem: brownies_4, descricao: 'Uma combinação de quatro brownies maravilhosos para se deliciar: compartilhe ou aproveite sozinho!', preco: '80,00' },
    { nome: '4 Cookies + 4 Brownies', imagem: cookies_4_brownies_4, descricao: 'Uma caixa especial com quatro cookies e quatro brownies da JuSweets: para comer com quem você ama.', preco: '130,00' },
    { nome: '4 Cupcakes', imagem: cupcakes_4, descricao: 'Quatro cupcakes de diferentes sabores para adoçar qualquer ocasião.', preco: '60,00' },
    { nome: '4 Fatias', imagem: fatias_4, descricao: 'Quatro fatias de bolo para degustar diferentes momentos e sensações.', preco: '90,00' },
    { nome: '6 Docinhos + Bentô Cake', imagem: docinhos_6_bolo, descricao: 'Um bentô cake JuSweets acompanhado de 6 docinhos artesanais, para aproveitar seu momento!', preco: '160,00' },
    { nome: '25 Docinhos + Bolo', imagem: docinhos_25_bolo, descricao: 'Uma combinação especial de bolo com vinte e cinco docinhos: perfeito para comemorações.', preco: '220,00' },
    { nome: '30 Docinhos + Bolo', imagem: docinhos_30_bolo, descricao: 'Um combo de bolo JuSweets acompanhado de trinta docinhos: para arrasar no seu aniversário.', preco: '250,00' }
]
</script>
<template>
    <section class="promocoes">
        <h1>Promoções da JuSweets!</h1>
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

.promocoes h1 {
    color: #60354B;
    font-size: 52px;
    font-weight: normal;
    margin-bottom: 40px;
}
</style>