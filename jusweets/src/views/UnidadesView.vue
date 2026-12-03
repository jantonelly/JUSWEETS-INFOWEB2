<script setup lang="ts">
import rosa from "../assets/css/Imagens/Unidades/Unidade Rosa.png";
import azul from "../assets/css/Imagens/Unidades/Unidade Azul.png";
import amarela from "../assets/css/Imagens/Unidades/Unidade Amarela.png"
</script>

<template>
    <section class="unidades">
        <div class="unidade">
            <img :src="rosa" alt="">
            <h2>Ju Sweets Centro - Unidade I</h2>
            <p>Rua das Flores, 125 – Centro</p>
        </div>
        <div class="unidade">
            <img :src="azul" alt="">
            <h2>Ju Sweets Jardim Encantado - Unidade II</h2>
            <p>Avenida dos Doces, 250 – Jardim Primavera</p>
        </div>
        <div class="unidade">
            <img :src="amarela" alt="">
            <h2>Ju Sweets Vila Doce - Unidade III</h2>
            <p>Avenida das Palmeiras, 450 – Tiro</p>
        </div>
    </section>
</template>


<style scoped>
.unidades {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 60px;
    width: 100%;
    padding: 60px 30px;
    background-color: #FBE9FC;
}

.unidade {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 25px;
    background-color: #C65B85;

    /* transition: transform 0.3s ease, box-shadow 0.3s ease; */
}

.unidade:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 20px rgba(150, 50, 100, 0.20);
}

.unidade img {
    width: 100%;
    height: 350px;
    object-fit: cover;
    display: block;
}

.unidade h2 {
    color: white;
    font-family: Georgia, serif;
    font-size: 25px;
    font-weight: normal;
    text-align: center;
    padding: 20px 15px 5px;
    margin: 0;
}

.unidade p {
    color: #FFFFFF;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 5;
    text-align: center;
    padding: 5px 15px 22px;
    margin: 0;
}

</style>
