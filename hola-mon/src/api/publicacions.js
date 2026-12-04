const URL_PUBLICACIO = 'https://jsonplaceholder.typicode.com/posts?_limit=6'

export async function obtePublicacions(signal) {
    let llistaDades = [];
    const resposta = await fetch(URL_PUBLICACIO, { signal })

    if (!resposta.ok) {
        throw new Error(`Error HTTP ${resposta.status}`)
    }

    const dades = await resposta.json()
    if (dades.length > 1) {
        dades.forEach(async (dada) => { 
            let dadaTransformada = adaptaPublicacio(dada);
            llistaDades.push(dadaTransformada);
        })
    }
    return await llistaDades;
}

function adaptaPublicacio({ id, title, body }) {
  return {
    id,
    titol: title,
    cos: body,
  }
}