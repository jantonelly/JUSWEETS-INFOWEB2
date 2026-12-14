<script setup lang="ts">
import rosa from "../assets/css/Imagens/Unidades/Unidade Rosa.jpg";
import verde from "../assets/css/Imagens/Unidades/Unidade Verde.jpg";
import branca from "../assets/css/Imagens/Unidades/Unidade Branca.jpg"
</script>

<template>
    <section class="unidades">
        <div class="unidade">
            <img :src="rosa" alt="">
            <h2>Ju Sweets Centro - Unidade I</h2>
            <p>Rua das Flores, 125 – Centro</p>
        </div>
        <div class="unidade">
            <img :src="verde" alt="">
            <h2>Ju Sweets Jardim Encantado - Unidade II</h2>
            <p>Avenida dos Doces, 250 – Jardim Primavera</p>
        </div>
        <div class="unidade">
            <img :src="branca" alt="">
            <h2>Ju Sweets Vila Doce - Unidade III</h2>
            <p>Avenida das Palmeiras, 450 – Tirol</p>
        </div>
    </section>
</template>


<style scoped>
.unidades {
    /* display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 60px;
    width: 100%;
    padding: 60px 30px;
    background-color: #FCEAFF;
    height: 900px; */
    background-color: #FCEAFF;
    display: flex;
    justify-content: space-between;
    padding: 70px 5%;
    gap: 65px;
    min-height: 650px;
}

.unidade {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 25px;
    background-color: #C05D82;
}

.unidade:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 20px rgba(150, 50, 100, 0.20);
}

.unidade img {
    width: 100%;
    height: 560px;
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
    font-size: 15px;
    text-align: center;
    padding: 5px 15px 22px;
    margin: 0;
}

</style>
