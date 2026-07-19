

// Carrega lista de vagas via fetch
export async function carregarVagas() {
    const resp = await fetch("./assets/dados/vagas.json")

    if (!resp.ok) {
        return []
    }

    return await resp.json()
}