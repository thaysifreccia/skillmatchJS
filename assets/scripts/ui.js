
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
        experienciaMeses: dadosCadastro.get("experienciaMeses"),
        modalidadeDesejada: dadosCadastro.get("modalidadeDesejada"),
        nivel: dadosCadastro.get("nivel")
    }

    if (!perfilCandidato.telefone.match("^[0-9]+$")) {
        throw new Error("Telefone invalido, deve conter apenas numeros")
    }

    return perfilCandidato
}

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