const fs = require('node:fs'); // Importa o módulo fs para trabalhar com arquivos.
const path = require('node:path'); // Importa o módulo path para trabalhar com caminhos.

const lista = path.join(__dirname, 'maquinas.json'); // Cria o caminho até o arquivo maquinas.json.

// Trecho base para carregamento do array json ↓ 
function carregarDados() { // Cria a função que carrega os dados das máquinas.
    if (!fs.existsSync(lista)) return []; // Verifica se o arquivo existe; se não existir, retorna uma lista vazia.
    const texto = fs.readFileSync(lista, 'utf-8'); // Lê o conteúdo do arquivo em formato de texto.
    if(!texto.trim()) return []; // Verifica se o arquivo está vazio; se estiver, retorna uma lista vazia.
    return JSON.parse(texto); // Transforma o texto JSON em uma lista que o JavaScript consegue utilizar.
}

function salvarMaquinas(maquinas) { // Cria a função que recebe a lista de máquinas para salvar.
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); // Transforma a lista em JSON e salva no arquivo.
}

// Trecho de atualização (update) ↓
function atualizarStatus (id, novoStatus) { // Cria a função que atualiza o status de uma máquina pelo ID.
    const maquinas = carregarDados(); // Carrega todas as máquinas do arquivo.

    const maquina = maquinas.find((m) => m.id === id); // Procura a máquina que possui o ID informado.

    if (!maquina) { // Verifica se a máquina não foi encontrada.
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada`); // Mostra um aviso.
        return false; // Encerra a função e informa que a atualização não aconteceu.
    }

    const statusAnterior = maquina.status; // Guarda o status antigo da máquina.
    maquina.status = novoStatus; // Altera o status da máquina na lista.

    salvarMaquinas(maquinas); // Salva a lista atualizada no arquivo JSON.
    console.log(`[SUCESSO] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`); // Mostra o status antigo e o novo.
    return true; // Informa que a atualização foi realizada com sucesso.
}

// Teste
console.log("=== Teste exercicio 6: Atualizar status ==="); // Mostra o título do teste.
atualizarStatus(5, "operacional"); // Atualiza o status da máquina com ID 5.
atualizarStatus(1, "manutencao"); // Atualiza o status da máquina com ID 1.