const URL_GOS = 'https://dog.ceo/api/breeds/image/random'

export async function obteGosAleatori(signal) {
    const resposta = await fetch(URL_GOS, { signal })

    if (!resposta.ok) {
        throw new Error(`Error HTTP ${resposta.status}`)
    }

    const dades = await resposta.json()

    if (dades.status == "success" && typeof dades.message == 'string') {
        return dades.message;
    } else {
        return new Error("El estat no és exitós o el format no és correcte");
    }
}