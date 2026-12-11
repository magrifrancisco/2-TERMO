const fs = require('node:fs'); // Importa o módulo fs para trabalhar com arquivos.
const path = require('node:path'); // Importa o módulo path para trabalhar com caminhos.

const lista = path.join(__dirname, 'maquinas.json'); // Cria o caminho até o arquivo maquinas.json.

// Trecho base para carregamento do array json ↓ 
function carregarDados() { // Cria a função que carrega os dados das máquinas.
    if (!fs.existsSync(lista)) return []; // Verifica se o arquivo existe; se não existir, retorna uma lista vazia.
    const texto = fs.readFileSync(lista, 'utf-8'); // Lê o conteúdo do arquivo.
    if(!texto.trim()) return []; // Verifica se o arquivo está vazio.
    return JSON.parse(texto); // Transforma o texto JSON em uma lista que o JavaScript consegue utilizar.
    // Essas linhas abrem a lista e verificam quais máquinas estão registradas.
}

function salvarMaquinas(maquinas) { // Cria a função que salva a lista atualizada de máquinas.
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); // Transforma a lista em JSON e grava no arquivo.
}

// Script para exclusão de registros
function removerMaquina(id) { // Cria a função que remove uma máquina pelo ID.
    const maquinas = carregarDados(); // Carrega todas as máquinas cadastradas.
    const indice = maquinas.findIndex((m) => m.id === id); // Procura a posição da máquina que possui o ID informado.

    if (indice === -1) { // Verifica se a máquina não foi encontrada.
        console.warn(`[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`); // Mostra um aviso.
        return false; // Encerra a função sem excluir nada.
    }

    // Remover 1 item a partir do indice encontrado
    const [maquinaRemovida] = maquinas.splice(indice, 1); // Remove uma máquina da lista e guarda seus dados na variável.

    salvarMaquinas(maquinas); // Salva a lista sem a máquina removida.
    console.log(`[SUCESSO] Maquina '${maquinaRemovida.nome}'(ID:${maquinaRemovida.id}) foi excluida`); // Mostra o nome e o ID da máquina excluída.
    return true; // Informa que a exclusão foi realizada.
}

// Teste
console.log("Teste - Remover Maquina"); // Mostra o título do teste.
removerMaquina(10); // Tenta remover a máquina de ID 10.
removerMaquina(999); // Tenta remover a máquina de ID 999.

