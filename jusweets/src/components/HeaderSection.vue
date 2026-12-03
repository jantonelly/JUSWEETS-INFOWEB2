<template>
    <header>
        <div class="conteudo_header">
            <router-link to="/" class="logo">
                <img src="../assets/css/Imagens/Inicio/Logo.png" alt="Logo JuSweets">
                <h1>JuSweets</h1>
            </router-link>
            <nav>
                <ul class="menu">
                    <li><router-link to="/">Início</router-link></li>
                    <li><router-link to="/promocoes">Promoções</router-link></li>
                    <li><router-link to="/cardapio">Cardápio</router-link></li>
                    <li><router-link to="/unidades">Unidades</router-link></li>
                    <li><router-link to="/carrinho" class="link-carrinho">Carrinho</router-link></li>
                </ul>
            </nav>
        </div>
    </header>
</template>

<style scoped>
header{
    background-color: #FFFCF7;
    width: 100%;
}
.conteudo_header{
    max-width: 1200px;
    margin: auto;
    padding: 15px 50px;
    display: flex;
    align-items: center;
    /* justify-content: space-between; */
}
.logo{
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: #562C3B;
    font-family: Georgia, serif;
    font-size: 24px;
}
.logo img{
    width: 45px;
    height: 45px;
    /* object-fit: contain; */
}
.menu{
    display: flex;
    align-items: center;
    gap: 30px;
    list-style-type: none;
    margin: 0;
    padding: 0;
}
.menu a{
    text-decoration: none;
    color: #562C3B;
    font-size: 12px;
}
.menu .link-carrinho{
    background-color: #F9DCE5;
    border-radius: 20px;
    padding: 12px 40px;
    color: #562C3B;
}
.menu a:hover{
    color: #562C3B;
}
</style>
