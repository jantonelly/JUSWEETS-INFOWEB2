<script setup>
import { computed } from 'vue'
import CardPadrao from '@/components/CardPadrao.vue'
import { useProdutosStore } from '@/stores/produtos'
const produtosStore = useProdutosStore()
const cupcakes = computed(() => {
    return produtosStore.listarProdutos('cupcakes')
})

const lembrancinhas = computed(() => {
    return produtosStore.listarProdutos('lembrancinhas')
})
</script>
<template>
    <section class="opcoes_cupcakes">
        <h1>Cupcakes & Lembrancinhas</h1>
        <div class="cupcakes">
            <CardPadrao
                v-for="cupcake in cupcakes"
                :key="cupcake.id"
                :nome="cupcake.nome"
                :imagem="cupcake.imagem"
                :preco="cupcake.preco"
            />
        </div>
        <div class="lembrancinhas">
            <CardPadrao
                v-for="lembrancinha in lembrancinhas"
                :key="lembrancinha.id"
                :nome="lembrancinha.nome"
                :imagem="lembrancinha.imagem"
                :preco="lembrancinha.preco"
            />
        </div>
    </section>
</template>

<style scoped>
.opcoes_cupcakes{
    background-color: #FCEAFF;
    padding: 50px;
}
.opcoes_cupcakes h1{
    color: #562C3B;
    text-align: center;
    font-size: 36px;
    font-weight: normal;
    margin-bottom: 40px;
}

.cupcakes, .lembrancinhas{
    margin-bottom: 40px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 35px;
}
/* .lembrancinhas {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 35px;
} */
 /* YAS PFVR LEMBRA DE TESTAR E CORRIGIR ISSO!!! */
</style>
