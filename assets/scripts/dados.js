

// Carrega lista de vagas via fetch
export async function carregarVagas() {
    const resp = await fetch("./assets/dados/vagas.json")

    if (!resp.ok) {
        return []
    }

    return await resp.json()
}

export function salvarCandidato(perfilCandidato) {
    const perfilJson = JSON.stringify(perfilCandidato)

    localStorage.setItem("perfilCandidato", perfilJson)
}

export function carregarCandidato() {
    const perfilJson = localStorage.getItem("perfilCandidato")

    return JSON.parse(perfilJson)
}