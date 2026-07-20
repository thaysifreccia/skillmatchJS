
// Formulario

// Obtem perfil do candidato com dados do formulario
export function obterPerfilCandidato() {
    const formCadastro = document.querySelector("#formCadastro")

    const dadosCadastro = new FormData(formCadastro)

    const perfilCandidato = {
        nome: dadosCadastro.get("nome"),
        dataNascimento: dadosCadastro.get("dataNascimento"),
        telefone: dadosCadastro.get("telefone"),
        cidade: dadosCadastro.get("cidade"),
        email: dadosCadastro.get("email"),
        area: dadosCadastro.getAll("area"),
        habilidades: dadosCadastro.getAll("habilidades"),
        experienciaMeses: Number(dadosCadastro.get("experienciaMeses")),
        modalidadeDesejada: dadosCadastro.get("modalidadeDesejada"),
        nivel: dadosCadastro.get("nivel")
    }

    if (!perfilCandidato.telefone.match("^[0-9]+$")) {
        throw new Error("Telefone inválido, deve conter apenas numeros!")
    }

    return perfilCandidato
}

// Preenche formulario com dados do perfil passado
export function preencherFormulario(perfilCandidato) {
    document.querySelector("#nome").value = perfilCandidato.nome;
    document.querySelector("#dataNascimento").value = perfilCandidato.dataNascimento;
    document.querySelector("#telefone").value = perfilCandidato.telefone;
    document.querySelector("#cidade").value = perfilCandidato.cidade;
    document.querySelector("#email").value = perfilCandidato.email;

    document.querySelector("#experienciaMeses").value = perfilCandidato.experienciaMeses;
    document.querySelector("#modalidadeDesejada").value = perfilCandidato.modalidadeDesejada;
    document.querySelector("#nivel").value = perfilCandidato.nivel;


    document.querySelectorAll('input[name="area"]').forEach((checkbox) => {
        checkbox.checked = perfilCandidato.area.includes(checkbox.value);
    });

    document.querySelectorAll('input[name="habilidades"]').forEach((checkbox) => {
        checkbox.checked = perfilCandidato.habilidades.includes(checkbox.value);
    });
}

// Configura o evento do formulário com o callback tratando o perfil de candidato
export function configurarFormulario(callback) {
    const formCadastro = document.querySelector("#formCadastro")

    formCadastro.addEventListener("submit", (evento) => {
        evento.preventDefault()

        let perfilCandidato

        try {
            perfilCandidato = obterPerfilCandidato()
        } catch (erro) {
            alert(erro.message)
            return
        }

        callback(perfilCandidato)

    })
}

// Cria card para uma vaga
export function criarCardVaga(resultado) {
    const card = document.createElement("article")
    card.classList.add("card-vaga")

    card.innerHTML = `
        <h3>${resultado.vaga.empresa}</h3>
        <p><strong>${resultado.vaga.cargo}</strong></p>
        <p>💰 Salário: R$ ${resultado.vaga.salario}</p>
        <p>📍 Modalidade: ${resultado.vaga.modalidade}</p>
        <p>📊 Compatibilidade: ${resultado.compatibilidade.toFixed(2)}%</p>
        <p class="classificacao">${resultado.classificacao}!</p>
    `

    return card
}

// Mostra a lista de resultados
export function mostrarResultados(resultados) {
    const listaMatches = document.querySelector("#listaVagas")
    resultados.forEach((resultado) => {
        const card = criarCardVaga(resultado)
        listaMatches.appendChild(card)
    });
}

// Cria card para a melhor vaga
export function criarCardMelhorMatch(resultado) {
    const card = document.createElement("article")
    card.classList.add("card-melhor-vaga")

    card.innerHTML = `
        <h3 class="match">❤️ Melhor Match!</h3>
        <h3>${resultado.vaga.empresa}</h3>
        <p><strong>${resultado.vaga.cargo}</strong></p>
        <p>💰 Salário: R$ ${resultado.vaga.salario}</p>
        <p>📍 Modalidade: ${resultado.vaga.modalidade}</p>
        <p>📊 Compatibilidade: ${resultado.compatibilidade.toFixed(2)}%</p>
        <p class="classificacao">${resultado.classificacao}!</p>
    `

    return card
}

// Mostra o card de melhor resultado
export function mostrarMelhorResultado(melhorResultado) {
    const cardMelhorVaga = criarCardMelhorMatch(melhorResultado)
    document.querySelector("#melhorMatch").appendChild(cardMelhorVaga)
}

// Mostra a lista de recomendações
export function mostrarListaRecomendacoes(listaRecomendacoes) {
    
    const cardLista = document.createElement("article")
    cardLista.classList.add("lista-recomendacoes")
    cardLista.innerHTML = "<h3>Invista nisso para melhorar seus matches:</h3>"
    
    const lista = document.createElement("ul")
    listaRecomendacoes.forEach((habilidade) => {
        const item = document.createElement("li")
        item.textContent = habilidade
        lista.appendChild(item)
    })
    cardLista.appendChild(lista)
    
    document.querySelector("#recomendacoes").appendChild(cardLista)
}

// Limpa as telas de resultado
export function limparResultados() {
    document.querySelector("#melhorMatch").innerHTML = ""
    document.querySelector("#listaVagas").innerHTML = ""
    document.querySelector("#recomendacoes").innerHTML = ""
}