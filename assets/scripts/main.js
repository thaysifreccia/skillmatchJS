import { VagaFrontEnd, analisarCandidato, encontrarMelhorVaga, fazerRecomendacaoDeEstudos } from "./motor.js"
import { preencherFormulario, configurarFormulario, mostrarMelhorResultado, mostrarListaRecomendacoes, mostrarResultados, limparResultados } from "./ui.js"
import { carregarVagas, salvarCandidato, carregarCandidato } from "./dados.js"


async function executarAnalise(perfil) {
    const dados = await carregarVagas()

    const vagas = dados.map((item) => {
        return new VagaFrontEnd(
            item.id,
            item.empresa,
            item.cargo,
            item.area,
            item.requisitos,
            item.salario,
            item.modalidade,
            item.experienciaMeses,
            item.nivel
        )
    })

    const resultados = analisarCandidato(perfil, vagas)
    if (resultados.length === 0) {
        alert("Nenhum match encontrado :(")
        return
    }
    mostrarResultados(resultados)

    // Encontra melhor vaga
    const melhorVaga = encontrarMelhorVaga(resultados)
    mostrarMelhorResultado(melhorVaga)

    // Faz recomendação de estudos
    const recomendacoes = fazerRecomendacaoDeEstudos(resultados)
    mostrarListaRecomendacoes(recomendacoes)
}

// Execução

// Carrega perfil salvo
const perfilSalvo = carregarCandidato()
if (perfilSalvo != null) {
    preencherFormulario(perfilSalvo)
}

// Configura evento do formulario
configurarFormulario((perfil) => {
    salvarCandidato(perfil)
    limparResultados()
    executarAnalise(perfil)
})