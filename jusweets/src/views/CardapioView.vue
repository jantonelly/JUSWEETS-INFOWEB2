<script setup>
import docinhos from '@/assets/css/Imagens/Inicio/Docinhos.jpeg'
import bolo from '@/assets/css/Imagens/Inicio/Bolo.jpeg'
import cupcakes from '@/assets/css/Imagens/Inicio/Cupcakes.jpeg'
</script>
<template>
    <section class="categorias">
        <router-link to="/docinhos" class="categoria">
            <img :src="docinhos" alt="Docinhos">
            <h2>Docinhos</h2>
        </router-link>
        <router-link to="/bolos" class="categoria">
            <img :src="bolo" alt="Bolos">
            <h2>Bolos</h2>
        </router-link>
        <router-link to="/cupcakes" class="categoria">
            <img :src="cupcakes" alt="Cupcakes">
            <h2>Cupcakes</h2>
        </router-link>
    </section>
</template>

<style scoped>
.categorias{
    background-color: #FBE9FC;
    display: flex;
    justify-content: space-between;
    padding: 70px 5%;
    gap: 65px;
    min-height: 650px;
}
.categoria{
    width: 33.33%;
    background-color: #CC5680;
    border-radius: 28px;
    overflow: hidden;
    text-align: center;
    text-decoration: none;
}
.categoria img{
    width: 100%;
    height: 520px;
    object-fit: cover;
    display: block;
}
.categoria h2{
    color: white;
    font-size: 36px;
    font-weight: normal;
    padding: 35px;
}
.categoria:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 20px rgba(150, 50, 100, 0.20);
}
</style>