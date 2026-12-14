<script setup lang="ts">
import HeaderSection from './components/HeaderSection.vue'
import FooterSection from './components/FooterSection.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="pagina">
    <HeaderSection />

    <main class="conteudo">
      <RouterView />
    </main>

    <FooterSection />
  </div>
</template>

