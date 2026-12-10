<script setup lang="ts">
import docinhos from '@/assets/css/Imagens/Inicio/Docinhos.jpeg'
import bolo from '@/assets/css/Imagens/Inicio/Bolo.jpeg'
import cupcakes from '@/assets/css/Imagens/Inicio/Cupcakes.jpeg'
import caixadocinhos from '@/assets/css/Imagens/Inicio/Caixa Docinhos + Bem Casado.png'
import caixamacarons from '@/assets/css/Imagens/Inicio/Caixa Brownie + Macarons.png'
import macarons from '@/assets/css/Imagens/Inicio/Macarons.png'
</script>
<template>
    <section class="cardapio">
        <div class="texto_cardapio">
            <h1>Seu dia merece um lado mais doce.</h1>
            <p>Uma pausa, um doce.<br> Escolha o que mais combina com o seu momento.</p>
            <router-link to="/cardapio">Explorar cardápio →</router-link>
        </div>
        <div class="imagem_cardapio">
            <img :src="macarons" alt="">
        </div>
    </section>
    <section class="caixamacarons">
        <div class="macarons">
            <img :src="caixamacarons" alt="">
            <div class="texto_macarons">
                <h2>Caixa de Macarons com Cupcake e Brownie - 135,00</h2>
                <p>Nossos produtos são feitos de maneira artesanal, com ingredientes nobres e de qualidade. Sinta o sabor único de nossas delícias.</p>
            </div>
        </div>
        </section>
    <section class="opcoes_cardapio">
            <div class="categoria">
                <router-link to="/docinhos" class="categoria">
                    <img :src="docinhos" alt="">
                    <h2>Docinhos</h2>
                </router-link>
                    
            </div>
            <div class="categoria">
                <router-link to="/bolos" class="categoria"> 
                    <img :src="bolo" alt="">
                    <h2>Bolos</h2>
                </router-link>
            </div>
            <div class="categoria">
                <router-link to="/cupcakes" class="categoria">
                    <img :src="cupcakes" alt="">
                    <h2>Cupcakes</h2>
                </router-link>
            </div>
    </section>
    <section class="promocoes">
        <div class="promos">
            <div class="texto_promo">
                <h2>Conheça os favoritos em promoção</h2>
                <router-link to="/promocoes"> Explorar promoções → </router-link>
            </div>
            <img :src="caixadocinhos" alt="">
        </div>
    </section>
</template>

<style scoped>
.cardapio {
    background-color: #F8DCE5;
    height: 667px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 35px 5.6% 82px;
}
.texto_cardapio{
    width: 48%;
}
.texto_cardapio h1{
    color: #60354B;
    font-size: 76px;
    line-height: 1.08;
    font-weight: normal;
    margin-bottom: 20px;
}
.texto_cardapio p{
    color: #60354B;
    font-size: 17px;
    margin-bottom: 28px;
}
.texto_cardapio a{
    display: inline-block;
    background-color: #C65B85;
    color: white;
    text-decoration: none;
    padding: 18px 35px;
    border-radius: 18px;
    font-size: 15px;
}
.imagem_cardapio{
    width: 42%;
}
.imagem_cardapio img{
    width: 100%;
    height: 550px;
    object-fit: cover;
    border-radius: 22px;
    display: block;
}
.caixamacarons{
    background-color: #CEF0E9;
    padding: 160px;
}
.macarons{
    display: flex;
    align-items: center;
    background-color: #FFF0B8;
    border-radius: 30px;
}
.macarons img{
    width: 44%;
    height: 356px;
    object-fit: cover;
    border-radius: 28px;
}
.texto_macarons{
    padding: 50px;
}
.texto_macarons h2{
    color: #60354B;
    font-size: 42px;
    font-weight: normal;
    margin-bottom: 15px;
}
.texto_macarons p{
    color: #60354B;
    font-size: 16px;
}
.opcoes_cardapio{
    background-color: #FBE9FC;
    display: flex;
    justify-content: space-between;
    padding: 60px 5%;
    gap: 65px;
}
.categoria{
    width: 33.33%;
    background-color: #CC5680;
    border-radius: 28px;
    overflow: hidden;
    text-align: center;
}
.categoria img{
    width: 100%;
    height: 466px;
    object-fit: cover;
    display: block;
}
.categoria h2{
    color: white;
    font-size: 36px;
    font-weight: normal;
    padding: 35px;
}
.categoria a {
    text-decoration: none;
}
.categoria a h2 {
    color: white;
}
.promocoes{
    padding: 60px 5%;
}
.promos{
    display: flex;
    align-items: center;
    background-color: #FFF0B8;
    border-radius: 28px;
}
.texto_promo{
    width: 58%;
    padding: 50px;
}
.texto_promo h2{
    color: #60354B;
    font-size: 42px;
    font-weight: normal;
    margin-bottom: 28px;
}
.texto_promo a{
    display: inline-block;
    background-color: #CC5680;
    color: white;
    text-decoration: none;
    padding: 18px 32px;
    border-radius: 20px;
    font-size: 16px;
}
.promos img {
    width: 42%;
    height: 356px;
    object-fit: cover;
    border-radius: 28px;
}

</style>
