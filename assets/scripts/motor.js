// Criação das Vagas

// Classe que representa uma vaga
export class Vaga {
    constructor(id, empresa, cargo, area, requisitos, salario, modalidade, experienciaMeses) {
        this.id = id
        this.empresa = empresa
        this.cargo = cargo
        this.area = area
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
        console.log(`Area: ${this.area}`)
        console.log(`Requisitos: ${this.requisitos.join(", ")}`)
        console.log(`Salário: ${this.salario}`)
        console.log(`Modalidade: ${this.modalidade}`)
        console.log(`Experiência: ${this.experienciaMeses} meses`)
    }
}

// Classe representando uma vaga de front-end
// Herda da classe Vaga e acrescenta o nivel
export class VagaFrontEnd extends Vaga {
    constructor(id, empresa, cargo, area, requisitos, salario, modalidade, experienciaMeses, nivel) {
        super(id, empresa, cargo, area, requisitos, salario, modalidade, experienciaMeses)
        this.nivel = nivel
    }

    // Exibe informações da vaga front-end incluindo nível
    exibeInfo() {
        super.exibeInfo()
        console.log(`Nivel: ${this.nivel}`)
    }
}

// Funções

// Retorna array com as habilidades do candidato que estão incluídas nos requisitos da vaga
export function calcularHabilidadesEncontradas(candidato, vaga) {
    const habilidades = candidato.habilidades.filter((item) => {
        return vaga.requisitos.includes(item)
    })
    return habilidades
}

// Calcula a compatibildade entre o cadidato e a vaga baseado nas habilidades e requisitos
export function calcularCompatibilidade(candidato, vaga) {
    const requisitosCompativeis = candidato.habilidades.filter((item) => {
        return vaga.requisitos.includes(item)
    })

    const compatibilidade = (requisitosCompativeis.length / vaga.requisitos.length) * 100

    return compatibilidade
}

// Retorna a classificação com base na compatibilidade
export function calcularClassificacao(compatibilidade) {
    if (compatibilidade >= 90) {
        return "💘 Foi match! Essa vaga parece feita para você!"
    } else if (compatibilidade >= 70) {
        return "❤️ Rolou química! Vale muito a pena tentar essa vaga."
    } else if (compatibilidade >= 50) {
        return "😊 Tem potencial! Falta só desenvolver algumas habilidades."
    } else if (compatibilidade >= 30) {
        return "🤝 É um começo! Um pouco mais de estudo e você chega lá."
    } else {
        return "💔 Ainda não foi dessa vez... mas não desista!"
    }
}

// Retornar array com os requisitos da vaga que não estão incluídos nas habilidades do candidato
export function calcularHabilidadesFaltantes(candidato, vaga) {
    const faltantes = vaga.requisitos.filter((item) => {
        return !candidato.habilidades.includes(item)
    })
    return faltantes
}

// Listar resultados no console
export function listaResultado(vaga, compatibilidade, habilidadesEncontrada, habilidadesFaltantes, classificacao) {
    vaga.exibeInfo()
    console.log(`Compatibilidade: ${compatibilidade}`)
    console.log(`Habilidades Encontradas: ${habilidadesEncontrada.join(", ")}`)
    console.log(`Habilidades Faltantes: ${habilidadesFaltantes.join(", ")}`)
    console.log(`Classificação: ${classificacao}`)
    console.log(" -------------------------- ")
}

// Realiza a analise de um candidato
export function analisarCandidato(perfilCandidato, listaVagas) {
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

    // Filtrando por area
    let resultadosFiltrados = resultados.filter((res) => {
        return perfilCandidato.area.includes(res.vaga.area)
    })

    // Filtrando por nivel
    resultadosFiltrados = resultadosFiltrados.filter((res) => {
        return perfilCandidato.nivel === res.vaga.nivel
    })

    // Filtra por tempo de experiência
    resultadosFiltrados = resultadosFiltrados.filter((res) => {
        return perfilCandidato.experienciaMeses >= res.vaga.experienciaMeses
    })

    return resultadosFiltrados
}


// Listar a melhor vaga encontrada no console com base nos resultados
export function encontrarMelhorVaga(resultados) {
    const melhorResultado = resultados.reduce((melhor, atual) => {
        if (atual.compatibilidade > melhor.compatibilidade) {
            return atual
        } else {
            return melhor
        }
    }, resultados[0])

    console.log(`Melhor vaga encontrada: ${melhorResultado.vaga.empresa}`)

    return melhorResultado
}


// Listar recomendações de estudo no console com base nos resultados
export function fazerRecomendacaoDeEstudos(resultados) {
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

    return listaRecomendacoes
}
