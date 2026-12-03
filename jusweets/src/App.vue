<script setup lang="ts">
import HeaderSection from './components/HeaderSection.vue'
import FooterSection from './components/FooterSection.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <HeaderSection />

  <main>
    <RouterView />
  </main>

  <FooterSection />
</template>

<style>
.pagina {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.conteudo {
  flex: 1;
}
</style>
