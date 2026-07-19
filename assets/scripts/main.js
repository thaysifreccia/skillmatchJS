import { Vaga, VagaFrontEnd, calcularClassificacao, calcularCompatibilidade, calcularHabilidadesEncontradas, calcularHabilidadesFaltantes, listaResultado, encontrarMelhorVaga, fazerRecomendacaoDeEstudos } from "./motor.js"
import { obterPerfilCandidato, preencherFormulario, configurarFormulario } from "./ui.js"
import { carregarVagas, salvarCandidato, carregarCandidato } from "./dados.js"


async function executarAnalise(perfil) {
    const dados = await carregarVagas()

    const vagas = dados.map((item) => {
        return new VagaFrontEnd(
            item.id,
            item.empresa,
            item.cargo,
            item.requisitos,
            item.salario,
            item.modalidade,
            item.experienciaMeses,
            item.nivel
        )
    })

    analisarCandidato(perfil, vagas)
}



function analisarCandidato(perfilCandidato, listaVagas) {
    console.log("Perfil do Candidato: ", perfilCandidato)
    // Inicia analise das vagas
    console.log("\nAnalise das vagas:\n\n")
    let resultados = listaVagas.map((vaga) => {
        // Calcula resultados da vaga
        let compat = calcularCompatibilidade(perfilCandidato, vaga)
        let clasCompat = calcularClassificacao(compat)
        let habEncontradas = calcularHabilidadesEncontradas(perfilCandidato, vaga)
        let habFaltantes = calcularHabilidadesFaltantes(perfilCandidato, vaga)

        // Exibe resultados
        listaResultado(vaga, compat, habEncontradas, habFaltantes, clasCompat)

        // Agrega a vaga e seus resultados em um objeto
        return {
            vaga,
            compatibilidade: compat,
            classificacao: clasCompat,
            habilidadesEncontradas: habEncontradas,
            habilidadesFaltantes: habFaltantes
        }
    })

    // Encontra melhor vaga
    encontrarMelhorVaga(resultados)

    // Faz recomendação de estudos
    fazerRecomendacaoDeEstudos(resultados)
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
    executarAnalise(perfil)
})