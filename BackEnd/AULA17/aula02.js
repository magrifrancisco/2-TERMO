const busca = require('./aula01') // cria uma constante chamada busca que requer os conteúdos no arquivo aula01

function buscarPorId(maquinas, id) { // Cria a função buscarPorId, que buscará o id das maquinas.
    const encontrada = maquinas.find((m) => m.id === id); // Cria a variável encontrada e utiliza o find para buscar pelo id, verificando se o id é o mesmo que foi colocado.
    return encontrada ?? null; // Vai retornar se encontrou ou não, por isso a utilização do ?? que tem função de ou.
}

const lista =  busca.carregarDados(); // Carrega a lista de máquinas que está salva no arquivo JSON.

const busca1 = buscarPorId(lista, 2); // Procura na lista a máquina que tem o ID 2.
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada."); // Mostra o nome da máquina encontrada ou uma mensagem caso não exista.

const busca2 = buscarPorId(lista, 99); // Procura na lista a máquina que contém o ID 99.
console.log("Busca ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada."); // Mostra o nome da máquina ou avisa que ela não foi encontrada.
