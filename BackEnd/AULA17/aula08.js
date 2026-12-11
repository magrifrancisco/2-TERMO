const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

// Trecho base para carregamento do array json ↓ 
function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];
    return JSON.parse(texto);
    // Essas linhas excluem uma máquina, mas antes de excluir, esse comando precisa abrir a lista e verificar quais máquinas estão registradas. ↑↑
}
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}
// Script para exclusão de registros
function removerMaquina(id) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) {
        console.warn(`[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`)
    return false;
    }
    // Remover 1 item a partir do indice encontrado
    const [maquinaRemovida] = maquinas.splice(indice, 1);

    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina '${maquinaRemovida.nome}'(ID:${maquinaRemovida.id}) foi excluida`);
    return true


}
// Teste
console.log("Teste - Remover Maquina")
removerMaquina(10); // Remove a máquina 5
removerMaquina(999); // Tenta remover um ID inexistente




// RESUMO FEITO DURANTE EXPLICAÇÕES DO PROFESSOR PARA TER UM NORTE E AJUDAR NA COMPREENSÃO DO CONTEÚDO 

// O funcionamento acontece em etapas:
// 1. Importação (fs e path): permite trabalhar com arquivos e localizar o JSON.
// 2. carregarDados(): verifica se o arquivo existe, lê seu conteúdo e transforma o JSON em dados JavaScript.
// 3. salvarMaquinas(): salva as informações atualizadas no arquivo JSON.
// 4. removerMaquina(id): recebe o ID da máquina que queremos excluir.
// 5. findIndex(): procura a posição da máquina no array.
// 6. if (indice === -1): verifica se a máquina não foi encontrada.
// 7. splice(indice, 1): remove a máquina da lista.
// 8. maquinaRemovida: guarda os dados da máquina excluída.
// 9. salvarMaquinas(maquinas): grava a lista atualizada no JSON.
// 10. return true ou return false: indica se a exclusão foi realizada ou não..