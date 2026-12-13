import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import PromocoesView from '@/views/PromocoesView.vue'
import CardapioView from '@/views/CardapioView.vue'
import UnidadesView from '@/views/UnidadesView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import BolosView from '@/views/BolosView.vue'
import DocinhosView from '@/views/DocinhosView.vue'
import CupcakesView from '@/views/CupcakesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/promocoes',
      name: 'promocoes',
      component: PromocoesView
    },
    {
      path: '/cardapio',
      name: 'cardapio',
      component: CardapioView
    },
    {
      path: '/unidades',
      name: 'unidades',
      component: UnidadesView
    },
    {
      path: '/carrinho',
      name: 'carrinho',
      component: CarrinhoView
    },
    {
      path: '/bolos',
      name: 'bolos',
      component: BolosView
    },
    {
      path: '/docinhos',
      name: 'docinhos',
      component: DocinhosView
    },
    {
      path: '/cupcakes',
      name: 'cupcakes',
      component: CupcakesView
    }
  ],
})

export default router
