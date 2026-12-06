export async function buscarExercicios() {
    const resposta = await fetch(
        "https://wger.de/api/v2/exerciseinfo/?language=2&limit=20"
    );

    if (!resposta.ok) {
        throw new Error("Erro ao buscar exercícios.");
    }

    const dados = await resposta.json();

    return dados.results;
}
