<script setup>
defineProps({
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
</script>
<template>
    <div class="card">
        <img v-if="imagem" :src="imagem" alt="">
        <div class="produto_info">
            <h3>{{ nome }}</h3>
            <p> R$ {{ preco }}</p>
        </div>
    </div>
</template>

<style scoped>
.card{
    width: 185px;
    background-color: #F3B2DE;
    border-radius: 16px;
    overflow: hidden;
}
.card img{
    width: 100%;
    height: 150px;
    object-fit: cover;
    display: block;
}
.produto_info{
    padding: 12px;
    color: #60354B;
}
.produto_info h3{
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 5px;
}
.produto_info p{
    font-size: 17px;
    font-weight: 600;
}
</style>