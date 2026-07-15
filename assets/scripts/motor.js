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

// Criação das Vagas

// Classe que representa uma vaga
class Vaga {
    constructor(id, empresa, cargo, requisitos, salario, modalidade, experienciaMeses) {
        this.id = id
        this.empresa = empresa
        this.cargo = cargo
        this.requisitos = requisitos
        this.salario = salario
        this.modalidade = modalidade
        this.experienciaMeses = experienciaMeses
    }

    // Exibe informações da vaga
    exibeInfo() {
        console.log(`Id: ${this.id}`)
        console.log(`Empresa: ${this.empresa}`)
        console.log(`Cargo: ${this.cargo}`)
        console.log(`Requisitos: ${this.requisitos.join(", ")}`)
        console.log(`Salário: ${this.salario}`)
        console.log(`Modalidade: ${this.modalidade}`)
        console.log(`Experiência: ${this.experienciaMeses} meses`)
    }
}

// Classe representando uma vaga de front-end
// Herda da classe Vaga e acrescenta o nivel
class VagaFrontEnd extends Vaga {
    constructor(id, empresa, cargo, requisitos, salario, modalidade, experienciaMeses, nivel)
    {
        super(id, empresa, cargo, requisitos, salario, modalidade, experienciaMeses)
        this.nivel = nivel
    }

    // Exibe informações da vaga front-end incluindo nível
    exibeInfo() {
        super.exibeInfo()
        console.log(`Nivel: ${this.nivel}`)
    }
}

// Array com as vagas a serem analisadas
const vagas = [
    new VagaFrontEnd(1, "SCTEC", "Estagio Front-End", ["JavaScript", "GitHub", "Kanban"], 2000, "Remoto", 0, "Junior"),
    new VagaFrontEnd(2, "CodeLab", "Desenvolvedor Front-End", ["JavaScript", "HTML", "Git"], 3500, "Híbrido", 12, "Pleno"),
    new VagaFrontEnd(3, "WebSolutions", "Programador JavaScript Jr", ["JavaScript", "CSS", "Inglês"], 5000, "Presencial", 6, "Junior")
]

// Funções

// Retorna array com as habilidades do candidato que estão incluídas nos requisitos da vaga
function calcularHabilidadesEncontradas(candidato, vaga) {
    const habilidades = candidato.habilidades.filter((item) => {
        return vaga.requisitos.includes(item)
    })
    return habilidades
}

// Calcula a compatibildade entre o cadidato e a vaga baseado nas habilidades e requisitos
function calcularCompatibilidade(candidato, vaga) {
    const requisitosCompativeis = candidato.habilidades.filter((item) => {
        return vaga.requisitos.includes(item)
    })

    const compatibilidade = (requisitosCompativeis.length / vaga.requisitos.length) * 100

    return compatibilidade
}

// Retorna a classificação com base na compatibilidade
function calcularClassificacao(compatibilidade) {
    if (compatibilidade >= 80) {
        return "Alta compatibilidade"
    }
    else if (compatibilidade >= 50 && compatibilidade <= 79)
        return "Média compatibilidade"
    else {
        return "Baixa compatibilidade"
    }
}

// Retornar array com os requisitos da vaga que não estão incluídos nas habilidades do candidato
function calcularHabilidadesFaltantes(candidato, vaga) {
    const faltantes = vaga.requisitos.filter((item) => {
        return !candidato.habilidades.includes(item)
    })
    return faltantes
}

// Listar resultados no console
function listaResultado(vaga, compatibilidade, habilidadesEncontrada, habilidadesFaltantes, classificacao) {
    vaga.exibeInfo()
    console.log(`Compatibilidade: ${compatibilidade}`)
    console.log(`Habilidades Encontradas: ${habilidadesEncontrada.join(", ")}`)
    console.log(`Habilidades Faltantes: ${habilidadesFaltantes.join(", ")}`)
    console.log(`Classificação: ${classificacao}`)
    console.log(" -------------------------- ")
}

// Listar a melhor vaga encontrada no console com base nos resultados
function encontrarMelhorVaga(resultados) {
    const melhorResultado = resultados.reduce((melhor, atual) => {
        if (atual.compatibilidade > melhor.compatibilidade) {
            return atual
        } else {
            return melhor
        }
    }, resultados[0])

    console.log(`Melhor vaga encontrada: ${melhorResultado.vaga.empresa}`)
}


// Listar recomendações de estudo no console com base nos resultados
function fazerRecomendacaoDeEstudos(resultados) {
    let listaRecomendacoes = []
    for (const resultado of resultados) {
        for (const habilidade of resultado.habilidadesFaltantes) {
            if (!listaRecomendacoes.includes(habilidade)) {
                listaRecomendacoes.push(habilidade)
            }
        }
    }

    console.log("Recomendação de estudos:")
    if (listaRecomendacoes.length === 0) {
        console.log("O candidato atende todos os requisitos!")
    } else {
        console.log(`Foque em estudar: ${listaRecomendacoes.join(", ")}`)
    }
}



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
