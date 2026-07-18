import { Vaga, VagaFrontEnd, calcularClassificacao, calcularCompatibilidade, calcularHabilidadesEncontradas, calcularHabilidadesFaltantes, listaResultado, encontrarMelhorVaga, fazerRecomendacaoDeEstudos } from "./motor.js"

// Criação do candidato utlizando objeto

const perfilCandidato = {
    nome: "Thaysi Freccia",
    idade: 33,
    cidade: "Florianópolis",
    email: "frecciathayse@gmail.com",
    area: "Front-End Jr",
    habilidades: ["Html", "CSS", "JavaScript", "Git", "GitHub", "Comunicação", "Trabalho em equipe", "Inglês"],
    experienciaMeses: 3,
    modalidadeDesejada: "Remoto",

    // Exibe informações do candidato
    exibeInfo: function () {
        console.log("Informações do candidato:")
        console.log(`Candidato: ${this.nome}`)
        console.log(`Idade: ${this.idade}`)
        console.log(`Cidade: ${this.cidade}`)
        console.log(`Email: ${this.email}`)
        console.log(`Area: ${this.area}`)
        console.log(`Habilidades: ${this.habilidades.join(", ")}`)
        console.log(`Meses de experiência: ${this.experienciaMeses} meses`)
        console.log(`Modalidade desejada: ${this.modalidadeDesejada}`)
        console.log(" -------------------------- ")
    }
}

// Array com as vagas a serem analisadas
const vagas = [
    new VagaFrontEnd(1, "SCTEC", "Estagio Front-End", ["JavaScript", "GitHub", "Kanban"], 2000, "Remoto", 0, "Junior"),
    new VagaFrontEnd(2, "CodeLab", "Desenvolvedor Front-End", ["JavaScript", "HTML", "Git"], 3500, "Híbrido", 12, "Pleno"),
    new VagaFrontEnd(3, "WebSolutions", "Programador JavaScript Jr", ["JavaScript", "CSS", "Inglês"], 5000, "Presencial", 6, "Junior")
]

// Execução

// Exibe informações do candidato
perfilCandidato.exibeInfo()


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
