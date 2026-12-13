<script setup>
import { computed } from 'vue'
import CardPromocao from '@/components/CardPromocao.vue'
import { useProdutosStore } from '@/stores/produtos'
const produtosStore = useProdutosStore()
const promocoes = computed(() => {
    return produtosStore.listarProdutos('promocoes')
})
</script>
<template>
    <section class="promocoes">
        <h1>Promoções da JuSweets!</h1>
        <div class="promos">
            <CardPromocao
                v-for="promocao in promocoes"
                :key="promocao.id"
                :nome="promocao.nome"
                :imagem="promocao.imagem"
                :descricao="promocao.descricao"
                :preco="promocao.preco"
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
.promos {
    display: flex;
    flex-direction: column;
    gap: 30px;
}
</style>