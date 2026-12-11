const fs = require('node:fs'); // Importa o módulo fs para trabalhar com arquivos.
const path = require('node:path'); // Importa o módulo path para trabalhar com caminhos.

const lista = path.join(__dirname, 'maquinas.json'); // Cria o caminho até o arquivo maquinas.json.

// Trecho base para carregamento do array json ↓ 
function carregarDados() { // Cria a função que carrega os dados das máquinas.
    if (!fs.existsSync(lista)) return []; // Verifica se o arquivo existe; se não existir, retorna uma lista vazia.
    const texto = fs.readFileSync(lista, 'utf-8'); // Lê o conteúdo do arquivo.
    if(!texto.trim()) return []; // Verifica se o arquivo está vazio.
    return JSON.parse(texto); // Transforma o texto JSON em uma lista.
}

function salvarMaquinas(maquinas) { // Cria a função que salva a lista de máquinas.
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); // Converte os dados para JSON e grava no arquivo.
}

// Ativar a trava de segurança do ID
function AtualizarMaquina(id, dadosAtualizados) { // Cria a função que atualiza os dados de uma máquina.
    const maquinas = carregarDados(); // Carrega a lista de máquinas.
    const indice = maquinas.findIndex((m) => m.id === id); // Procura a posição da máquina pelo ID.

    if (indice === -1) { // Verifica se a máquina não foi encontrada.
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`); // Mostra um aviso.
        return false; // Encerra a função sem fazer alterações.
    }

    // Trava:
    if ('id' in dadosAtualizados && dadosAtualizados.id !== id) { // Verifica se tentaram alterar o ID da máquina.
        console.warn("[SEGURANCA] Tentativa de alterar o ID bloqueada. O ID original foi mantido."); // Mostra um aviso de segurança.
        delete dadosAtualizados.id; // Remove o novo ID para manter o ID original.
    }

    // Mesclar dados atualizados com antigos
    maquinas[indice] = { // Atualiza os dados da máquina encontrada.
        ...maquinas[indice], // Mantém todas as informações antigas.
        ...dadosAtualizados // Adiciona ou substitui apenas as informações enviadas.
    };

    salvarMaquinas(maquinas); // Salva as alterações no arquivo JSON.
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso`), maquinas[indice]; // Mostra a mensagem de sucesso.
    return true; // Informa que a atualização foi realizada.
}

console.log("Teste de atualizacao seguro"); // Mostra o título do teste.
AtualizarMaquina(3, { // Atualiza os dados da máquina com ID 3.
    nome: "Prensa 200T Chinellato", // Altera o nome da máquina.
    id: 1 // Tenta alterar o ID, mas a trava de segurança impede.
});