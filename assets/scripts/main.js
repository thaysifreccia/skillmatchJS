import { Vaga, VagaFrontEnd, calcularClassificacao, calcularCompatibilidade, calcularHabilidadesEncontradas, calcularHabilidadesFaltantes, listaResultado, encontrarMelhorVaga, fazerRecomendacaoDeEstudos } from "./motor.js"
import { obterPerfilCandidato, configurarFormulario } from "./ui.js"

// Array com as vagas a serem analisadas
const vagas = [
    new VagaFrontEnd(1, "SCTEC", "Estagio Front-End", ["JavaScript", "GitHub", "Kanban"], 2000, "Remoto", 0, "Junior"),
    new VagaFrontEnd(2, "CodeLab", "Desenvolvedor Front-End", ["JavaScript", "HTML", "Git"], 3500, "Híbrido", 12, "Pleno"),
    new VagaFrontEnd(3, "WebSolutions", "Programador JavaScript Jr", ["JavaScript", "CSS", "Inglês"], 5000, "Presencial", 6, "Junior")
]

// Execução

function analisarCandidato(perfilCandidato) {
    console.log("Perfil do Candidato: ", perfilCandidato)
    // Inicia analise das vagas
    console.log("\nAnalise das vagas:\n\n")
    let resultados = vagas.map((vaga) => {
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

configurarFormulario((perfil) => {
    analisarCandidato(perfil)
})