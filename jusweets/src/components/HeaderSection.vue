<template>
    <header>
        <!-- <img :src="" alt="" class="" /> -->
        <h1>Ju Sweets</h1>
            <nav>
                <ul>
                    <li><router-link to="/">Início</router-link></li>
                    <li><router-link to="/promocoes">Promoções</router-link></li>
                    <li><router-link to="/cardapio">Cardápio</router-link></li>
                    <li><router-link to="/unidades">Unidades</router-link></li>
                    <li><router-link to="/carrinho">Carrinho</router-link></li>
                </ul>
            </nav>
    </header>
</template>

<style scoped>
.header {
  background-color: #FFFCF7;
  width: 100%;
}

.header-conteudo {
  max-width: 1200px;
  margin: auto;
  padding: 20px 50px;

  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;

  text-decoration: none;
  color: #562C3B;
  font-family: Georgia, serif;
  font-size: 24px;
}

.logo img {
  width: 45px;
  height: 45px;
  object-fit: contain;
}

.menu {
  display: flex;
  align-items: center;
  gap: 30px;
}

.menu a {
  text-decoration: none;
  color: #562C3B;
  font-size: 12px;
}

.menu .link-carrinho {
  background-color: #F9DCE5;
  border-radius: 20px;
  padding: 12px 40px;
  color: #562C3B;
}

.menu a:hover {
  opacity: 0.75;
}

</style>