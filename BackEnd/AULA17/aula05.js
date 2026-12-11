const fs = require('node:fs'); // Importa o módulo fs, que permite trabalhar com arquivos.
const path = require('node:path'); // Importa o módulo path, que ajuda a trabalhar com caminhos de arquivos.

const { carregarDados } = require("./aula01");  // Importa a função que carrega as máquinas salvas no JSON.
const { salvarMaquinas } = require("./aula04"); // Importa a função que salva as máquinas no arquivo JSON.

function adicionarMaquinaComValidacao(novaMaquina) { // Cria uma função para adicionar uma máquina, verificando se o ID já existe.
    const maquinas = carregarDados(); // Carrega a lista atual de máquinas.

    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id); // Verifica se já existe alguma máquina com o mesmo ID.

    if (idJaExiste) {  // Se o ID já estiver cadastrado, entra nessa condição.

        console.error(`[Erro] Operacao cancelada. ja existe maquina com ID`); // Mostra uma mensagem de erro.
        return false; // Cancela a operação e retorna falso.
    }
    maquinas.push(novaMaquina); // Adiciona a nova máquina ao final da lista.
    salvarMaquinas(maquinas); // Salva a lista atualizada no arquivo JSON.
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`); // Mostra uma mensagem de sucesso.
    return true; // Indica que a máquina foi adicionada.

}
// Teste de gravação
adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}); // Deve falhar
adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional"}); // Deve funcionar
