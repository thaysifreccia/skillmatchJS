// Criação do candidato

const perfilCandidato = {
    nome: "Thaysi Freccia",
    idade: 33,
    cidade: "Florianópolis",
    email: "frecciathayse@gmail.com",
    area: "Front-End Jr",
    habilidades: ["Html", "CSS", "JavaScript", "Git", "GitHub", "Comunicação", "Trabalho em equipe", "Inglês"],
    experienciaMeses: 3,
    modalidadeDesejada: "Remoto"

}

// Criação das Vagas

const vagas = [{
    id: 1,
    empresa: "SCTEC",
    cargo: "Estagio Front-End",
    requisitos: ["JavaScript", "GitHub", "Kanban"],
    salario: 2000,
    modalidade: "Remoto",
    experienciaMeses: 0,
},
{
    id: 2,
    empresa: "CodeLab",
    cargo: "Desenvolvedor Front-End Jr",
    requisitos: ["JavaScript", "HTML", "Git"],
    salario: 3500,
    modalidade: "Híbrido",
    experienciaMeses: 12,
},
{
    id: 3,
    empresa: "WebSolutions",
    cargo: "Programador JavaScript Jr",
    requisitos: ["JavaScript", "CSS", "Inglês"],
    salario: 5000,
    modalidade: "Presencial",
    experienciaMeses: 6,
}
]

// função compatibilidade

//compatibilidade: requisitos satisfeitos / total req x 100
// classificar a compatibilidade 
// listar as habilidades faltantes

// encontrar a vaga com maior compatibilidade
// recomendação de estudos

function calcularHabilidadesEncontradas(candidato, vaga) {
    const habilidades = candidato.habilidades.filter((item) => {
        return vaga.requisitos.includes(item)
    })
    return habilidades
}

function calcularCompatibilidade(candidato, vaga) {
    const requisitosCompativeis = candidato.habilidades.filter((item) => {
        return vaga.requisitos.includes(item)
    })

    const compatibilidade = (requisitosCompativeis.length / vaga.requisitos.length) * 100

    return compatibilidade
}

function calcularClassificacao(compatibilidade) {
    if (compatibilidade >= 80) {
        return "Alta compatibilidade"
    }
    else if (compatibilidade > 50 && compatibilidade < 79)
        return "Média compatibilidade"
    else {
        return "Baixa compatibilidade"
    }
}

function calcularHabilidadesFaltantes(candidato, vaga) {
    const faltantes = vaga.requisitos.filter((item) => {
        return !candidato.habilidades.includes(item)
    })
    return faltantes
}

function listaResultadoVaga(vaga, compatibilidade, habilidadesEncontrada, habilidadesFaltantes, classificacao) {
    console.log(`Empresa: ${vaga.empresa}`)
    console.log(`Cargo: ${vaga.cargo}`)
    console.log(`Compatibilidate: ${compatibilidade}`)
    console.log(`Habilidades Encontradas: ${habilidadesEncontrada}`)
    console.log(`Habilidades Faltantes: ${habilidadesFaltantes}`)
    console.log(`Classificação: ${classificacao}`)
    console.log(" -------------------------- ")
}

function listaCandidato(candidato) {
    console.log("Informações do candidato:")
    console.log(`Candidato: ${candidato.nome}`)
    console.log(`Idade: ${candidato.idade}`)
    console.log(`Cidade: ${candidato.cidade}`)
    console.log(`Email: ${candidato.email}`)
    console.log(`Area: ${candidato.area}`)
    console.log(`Habilidades: ${candidato.habilidades}`)
    console.log(`Meses de experiência: ${candidato.experienciaMeses}`)
    console.log(`Modalidade desejada: ${candidato.modalidadeDesejada}`)
    console.log(" -------------------------- ")
}

function encontrarMelhorVaga(resultados) {
    const melhorResultado = resultados.reduce((melhor, atual) => {
        if (atual.resultado.compatibilidade > melhor.resultado.compatibilidade) {
            return atual
        } else {
            return melhor
        }
    }, resultados[0])
    
    console.log(`Melhor vaga encontrada: ${melhorResultado.vaga.empresa}`)
}



function fazerRecomendacaoDeEstudos(resultados) {
    let listaRecomendacoes = []
    for (const resultado of resultados){
        for (const habilidade of resultado.resultado.habilidadesFaltantes){
            if (!listaRecomendacoes.includes(habilidade)) {
                listaRecomendacoes.push(habilidade)
            }
        }
    }

    if (listaRecomendacoes.length === 0) {
        console.log("Recomendação de estudos: O candidato atende todos os requisitos!")
    } else {
        console.log(`Recomendação de estudos: : ${listaRecomendacoes.join(", ")}`)
    }
}



// Execução

listaCandidato(perfilCandidato)


console.log("\nAnalise das vagas:\n\n")
let resultados = vagas.map((vaga) => {

    let compat = calcularCompatibilidade(perfilCandidato, vaga)
    let clasCompat = calcularClassificacao(compat)
    let habEncontradas = calcularHabilidadesEncontradas(perfilCandidato, vaga)
    let habFaltantes = calcularHabilidadesFaltantes(perfilCandidato, vaga)
    
    listaResultadoVaga(vaga, compat, habEncontradas, habFaltantes, clasCompat)

    let resultado = {
        compatibilidade: compat,
        classificacao: clasCompat,
        habilidadesEncontradas: habEncontradas,
        habilidadesFaltantes: habFaltantes
    }

    return {
        vaga,
        resultado
    }
})

encontrarMelhorVaga(resultados)

fazerRecomendacaoDeEstudos(resultados)