<script setup>
import { computed } from 'vue'
import CardPadrao from '@/components/CardPadrao.vue'
import { useProdutosStore } from '@/stores/produtos'
const produtosStore = useProdutosStore()
const bolos = computed(() => {
    return produtosStore.listarProdutos('bolos')
})
</script>
<template>
    <section class="opcoes_bolos">
        <h1>Nossos Bolos</h1>
        <div class="bolos">
            <CardPadrao
                v-for="bolo in bolos"
                :key="bolo.id"
                :nome="bolo.nome"
                :imagem="bolo.imagem"
                :preco="bolo.preco"
            />
        </div>
    </section>
</template>
<style scoped>
.opcoes_bolos{
    background-color: #FCEAFF;
    padding: 50px;
}
.opcoes_bolos h1{
    color: #60354B;
    text-align: center;
    font-size: 36px;
    font-weight: normal;
    margin-bottom: 40px;
}
.bolos{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 35px;
}
</style>
