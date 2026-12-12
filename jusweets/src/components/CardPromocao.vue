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
            <p>R$ {{preco}} </p>
            <p>{{ descricao }}</p>
        </div>
    </div>
</template>

<style scoped>
.card {
    display: flex;
    align-items: center;
    width: 100%;
    background-color: #FFF0B8;
    border-radius: 28px;
    overflow: hidden;
}

.card img {
    width: 44%;
    height: 356px;
    object-fit: cover;
    display: block;
}

.produto_info {
    flex: 1;
    padding: 50px;
    color: #60354B;
}

.produto_info h2 {
    font-size: 38px;
    font-weight: normal;
    margin-bottom: 18px;
}

.produto_info h3 {
    font-size: 27px;
    font-weight: normal;
    margin-bottom: 15px;
}

.produto_info p {
    font-size: 17px;
    line-height: 1.6;
}
</style>