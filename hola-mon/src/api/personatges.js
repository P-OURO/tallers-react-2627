const URL_RICK_AND_MORTY = 'https://rickandmortyapi.com/api/character'

export async function obtePersonatges(signal) {
    let llistaDades = [];
    const resposta = await fetch(URL_RICK_AND_MORTY, { signal })

    if (!resposta.ok) {
        throw new Error(`Error HTTP ${resposta.status}`)
    }

    const dades = await resposta.json()
    console.log("fola")
    if (dades.length > 1) {
        dades.forEach(async (dada) => {
            let dadaTransformada = adaptaPersonatge(dada);
            llistaDadess.push(dadaTransformada);
        })
    }
    return await llistaDades;
}

function adaptaPersonatge({ id, name, status, species, image, origin }) {
    return {
        id,
        nom: name,
        estat: status,
        especie: species,
        imatge: image,
        origen: origin?.name ?? 'Desconegut',
    }
}