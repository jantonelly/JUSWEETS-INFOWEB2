<script setup>
import CardPadrao from '@/components/CardPadrao.vue'
import bentocake from '@/assets/css/Imagens/Bolos/Bento Cake.jfif'
import andar1 from '@/assets/css/Imagens/Bolos/Bolo 1 Andar.jfif'
import andar2 from '@/assets/css/Imagens/Bolos/Bolo 2 Andares.jfif'
import andar3 from '@/assets/css/Imagens/Bolos/Bolo 3 Andares.jfif'
import amendoim from '@/assets/css/Imagens/Bolos/Bolo Amendoim.jfif'
import amora from '@/assets/css/Imagens/Bolos/Bolo Amora.jfif'
import brigadeiro from '@/assets/css/Imagens/Bolos/Bolo Brigadeiro.jfif'
import caramelo from '@/assets/css/Imagens/Bolos/Bolo Caramelo e Brigadeiro.jfif'
import cenoura from '@/assets/css/Imagens/Bolos/Bolo Cenoura.jfif'
import chocolate_amargo from '@/assets/css/Imagens/Bolos/Bolo Chocolate Meio Amargo.jfif'
import chocolate_leite from '@/assets/css/Imagens/Bolos/Bolo Chocolate ao Leite.jfif'
import kinder from '@/assets/css/Imagens/Bolos/Bolo Kinder.jfif'
import limao from '@/assets/css/Imagens/Bolos/Bolo Limão.jfif'
import maracuja from '@/assets/css/Imagens/Bolos/Bolo Maracujá.jfif'
import ninho_nutella from '@/assets/css/Imagens/Bolos/Bolo Ninho Nutella.jfif'
import ninho_morango from '@/assets/css/Imagens/Bolos/Bolo Ninho e Morango.jfif'
import nutella_ferrero from '@/assets/css/Imagens/Bolos/Bolo Nutella e Ferrero.jfif'
import pudim from '@/assets/css/Imagens/Bolos/Bolo Pudim.jfif'
const bolos = [
    { nome: 'Bento Cake', imagem: bentocake, preco: '100,00' },
    { nome: 'Bolo 1 Andar', imagem: andar1, preco: '100,00' },
    { nome: 'Bolo 2 Andares', imagem: andar2, preco: '100,00' },
    { nome: 'Bolo 3 Andares', imagem: andar3, preco: '100,00' },
    { nome: 'Bolo Amendoim', imagem: amendoim, preco: '100,00' },
    { nome: 'Bolo Amora', imagem: amora, preco: '100,00' },
    { nome: 'Bolo Brigadeiro', imagem: brigadeiro, preco: '100,00' },
    { nome: 'Bolo Caramelo e Brigadeiro', imagem: caramelo, preco: '100,00' },
    { nome: 'Bolo Cenoura', imagem: cenoura, preco: '100,00' },
    { nome: 'Bolo Chocolate Meio Amargo', imagem: chocolate_amargo, preco: '100,00' },
    { nome: 'Bolo Chocolate ao Leite', imagem: chocolate_leite, preco: '100,00' },
    { nome: 'Bolo Kinder', imagem: kinder, preco: '100,00' },
    { nome: 'Bolo Limão', imagem: limao, preco: '100,00' },
    { nome: 'Bolo Maracujá', imagem: maracuja, preco: '100,00' },
    { nome: 'Bolo Ninho Nutella', imagem: ninho_nutella, preco: '100,00' },
    { nome: 'Bolo Ninho e Morango', imagem: ninho_morango, preco: '100,00' },
    { nome: 'Bolo Nutella e Ferrero', imagem: nutella_ferrero, preco: '100,00' },
    { nome: 'Bolo Pudim', imagem: pudim, preco: '100,00' }
]
</script>

<template>
    <section class="opcoes_bolos">
        <h1>Nossos Bolos</h1>
        <div class="bolos">
            <CardPadrao
                v-for="bolo in bolos"
                :key="bolo.nome"
                :nome="bolo.nome"
                :imagem="bolo.imagem"
                :preco="bolo.preco"
            />
        </div>
    </section>
</template>
<style scoped>
.opcoes_bolos{
    background-color: #FBE9FC;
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
