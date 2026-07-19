
// Formulario

// Obtem perfil do candidato com dados do formulario
export function obterPerfilCandidato() {
    const formCadastro = document.querySelector("#formCadastro")

    const dadosCadastro = new FormData(formCadastro)

    return {
        nome: dadosCadastro.get("nome"),
        dataNascimento: dadosCadastro.get("dataNascimento"),
        cidade: dadosCadastro.get("cidade"),
        email: dadosCadastro.get("email"),
        area: dadosCadastro.getAll("area"),
        habilidades: dadosCadastro.getAll("habilidades"),
        experienciaMeses: dadosCadastro.get("experienciaMeses"),
        modalidadeDesejada: dadosCadastro.get("modalidadeDesejada"),
        nivel: dadosCadastro.get("nivel")
    }
}


export function configurarFormulario(callback) {
    const formCadastro = document.querySelector("#formCadastro")

    formCadastro.addEventListener("submit", (evento) => {
        evento.preventDefault()

        const perfilCandidato = obterPerfilCandidato()

        callback(perfilCandidato)

    })
}