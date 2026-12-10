<script setup>
defineProps({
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
</script>
<template>
    <div class="card">
        <img v-if="imagem" :src="imagem" alt="">
        <div class="produto_info">
            <h3>{{ nome }}</h3>
            <p> {{descricao}} </p>
            <p> R$ {{ preco }}</p>
        </div>
    </div>
</template>

<style scoped>
.card{
    width: 200px;
    background-color: #C05D82;
    border-radius: 16px;
    overflow: hidden;
}
.card img{
    width: 100%;
    height: 185px;
    object-fit: cover;
    display: block;
}
.produto_info{
    padding: 15px;
    color: white;
}
.produto_info h3{
    font-size: 18px;
    margin-bottom: 5px;
}
.produto_info p{
    font-size: 17px;
    font-weight: 400;
}
</style>