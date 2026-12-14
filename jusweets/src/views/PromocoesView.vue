<script setup>
import { computed } from 'vue'
import CardPromocao from '@/components/CardPromocao.vue'
import { usePromocoesStore } from '@/stores/promocoes'
const promocoesStore = usePromocoesStore()
const promocoes = computed(() => {
    return promocoesStore.listarPromocoes()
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
    background-color: #FCEAFF;
    padding: 80px;
    min-height: 100vh;
}
.promocoes h1 {
    color: #562C3B;
    font-size: 52px;
    text-align: center;
    font-weight: normal;
    margin-bottom: 40px;
}
.promos {
    display: flex;
    flex-direction: column;
    gap: 30px;
}
</style>