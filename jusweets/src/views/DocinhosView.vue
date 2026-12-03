<script setup>
import CardPadrao from '@/components/CardPadrao.vue'
import beijinho from '@/assets/css/Imagens/Docinhos/Beijinho.jfif'
import brigadeiro_branco from '@/assets/css/Imagens/Docinhos/Brigadeiro Branco.jfif'
import caramelo from '@/assets/css/Imagens/Docinhos/Brigadeiro Caramelo Salgado.jfif'
import churros from '@/assets/css/Imagens/Docinhos/Brigadeiro Churros.jfif'
import ferrero from '@/assets/css/Imagens/Docinhos/Brigadeiro Ferrero.jfif'
import limao from '@/assets/css/Imagens/Docinhos/Brigadeiro Limão.jfif'
import mm from '@/assets/css/Imagens/Docinhos/Brigadeiro MM.jfif'
import maracuja from '@/assets/css/Imagens/Docinhos/Brigadeiro Maracujá.jfif'
import napolitano from '@/assets/css/Imagens/Docinhos/Brigadeiro Napolitano.jfif'
import ninho_nutella from '@/assets/css/Imagens/Docinhos/Brigadeiro Ninho Nutella.jfif'
import oreo from '@/assets/css/Imagens/Docinhos/Brigadeiro Oreo.jfif'
import pistache from '@/assets/css/Imagens/Docinhos/Brigadeiro Pistache.jfif'
import romeu_julieta from '@/assets/css/Imagens/Docinhos/Brigadeiro Romeu e Julieta.jfif'
import brigadeiro from '@/assets/css/Imagens/Docinhos/Brigadeiro.jfif'
import camafeu from '@/assets/css/Imagens/Docinhos/Camafeus de Nozes.jfif'
import uva from '@/assets/css/Imagens/Docinhos/Surpresa de Uva.jfif'
import tartelete from '@/assets/css/Imagens/Docinhos/Tartelete de Limão.jfif'
import trufa from '@/assets/css/Imagens/Docinhos/Trufa Chocolate.jfif'
const docinhos = [
    { nome: 'Beijinho', imagem: beijinho, preco: '6,00' },
    { nome: 'Brigadeiro Branco', imagem: brigadeiro_branco, preco: '6,00' },
    { nome: 'Brigadeiro Caramelo Salgado', imagem: caramelo, preco: '6,00' },
    { nome: 'Brigadeiro Churros', imagem: churros, preco: '6,00' },
    { nome: 'Brigadeiro Ferrero', imagem: ferrero, preco: '6,00' },
    { nome: 'Brigadeiro Limão', imagem: limao, preco: '6,00' },
    { nome: 'Brigadeiro MM', imagem: mm, preco: '6,00' },
    { nome: 'Brigadeiro Maracujá', imagem: maracuja, preco: '6,00' },
    { nome: 'Brigadeiro Napolitano', imagem: napolitano, preco: '6,00' },
    { nome: 'Brigadeiro Ninho Nutella', imagem: ninho_nutella, preco: '6,00' },
    { nome: 'Brigadeiro Oreo', imagem: oreo, preco: '6,00' },
    { nome: 'Brigadeiro Pistache', imagem: pistache, preco: '6,00' },
    { nome: 'Brigadeiro Romeu e Julieta', imagem: romeu_julieta, preco: '6,00' },
    { nome: 'Brigadeiro Tradicional', imagem: brigadeiro, preco: '6,00' },
    { nome: 'Camafeus de Nozes', imagem: camafeu, preco: '6,00' },
    { nome: 'Surpresa de Uva', imagem: uva, preco: '6,00' },
    { nome: 'Tartelete de Limão', imagem: tartelete, preco: '6,00' },
    { nome: 'Trufa de Chocolate', imagem: trufa, preco: '6,00' }
]
</script>
<template>
    <section class="opcoes_docinhos">
        <h1>Nossos Docinhos</h1>
        <div class="docinhos">
            <CardPadrao
                v-for="docinho in docinhos"
                :key="docinho.nome"
                :nome="docinho.nome"
                :imagem="docinho.imagem"
                :preco="docinho.preco"
            />
        </div>
    </section>
</template>

<style scoped>
.opcoes_docinhos{
    background-color: #FBE9FC;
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
