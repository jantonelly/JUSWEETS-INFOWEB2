import { defineStore } from 'pinia'
import { ref } from 'vue'
import { promocoesIniciais } from '@/data/promocoes'
export const usePromocoesStore = defineStore('promocoes', () => {
    const promocoesSalvas = localStorage.getItem('promocoes')
    const promocoes = ref(
        promocoesSalvas ? JSON.parse(promocoesSalvas) : [...promocoesIniciais])
    function salvarPromocoes() {
        localStorage.setItem('promocoes', JSON.stringify(promocoes.value))}
    function listarPromocoes() {
        return promocoes.value}
    function adicionarPromocao(novaPromocao) {
        const novoId = Math.max(
            0,
            ...promocoes.value.map(promocao => promocao.id)) + 1
        promocoes.value.push({
            ...novaPromocao,
            id: novoId})
        salvarPromocoes()}
    function editarPromocao(id, dadosAtualizados) {
        const promocao = promocoes.value.find(
            promocao => promocao.id === id)
        if (promocao){
            Object.assign(promocao, dadosAtualizados)
            salvarPromocoes()}}
    function excluirPromocao(id){
        promocoes.value = promocoes.value.filter(
            promocao => promocao.id !== id
        )
        salvarPromocoes()}
    return {
        promocoes,
        listarPromocoes,
        adicionarPromocao,
        editarPromocao,
        excluirPromocao
    }
})
