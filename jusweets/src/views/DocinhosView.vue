<script setup>
import { computed } from 'vue'
import CardPadrao from '@/components/CardPadrao.vue'
import { useProdutosStore } from '@/stores/produtos'
const produtosStore = useProdutosStore()
const docinhos = computed(() => {
    return produtosStore.listarProdutos('docinhos')
})
</script>
<template>
    <section class="opcoes_docinhos">
        <h1>Nossos Docinhos</h1>
        <div class="docinhos">
            <CardPadrao
                v-for="docinho in docinhos"
                :key="docinho.id"
                :nome="docinho.nome"
                :imagem="docinho.imagem"
                :preco="docinho.preco"
            />
        </div>
    </section>
</template>

<style scoped>
.opcoes_docinhos{
    background-color: #FCEAFF;
    padding: 50px;
}
.opcoes_docinhos h1{
    color: #60354B;
    text-align: center;
    font-size: 36px;
    font-weight: normal;
    margin-bottom: 40px;
}
.docinhos{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 35px;
}
</style>
