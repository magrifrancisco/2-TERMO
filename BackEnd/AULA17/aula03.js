const { carregarDados } = require("./aula1"); // Importa a função que carrega os dados das máquinas, importanto o arquivo aula1

function gerarRelatorioStatus (maquinas) { // Cria a função para gerar um relatório das máquinas.
    console.log("=== RELATORIO DO SUPERVISOR ==="); // Exibe o título do relatório.

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);  // Mostra a quantidade total de máquinas cadastradas.

    // Aplicação de Filtro por status
    const emManutencao = maquinas.filter((m) => m.status === "manutencao"); // Filtra apenas as máquinas que estão em manutenção.
    console.log(`Maquinas em manutencao (${emManutencao.length})`); // Mostra quantas máquinas estão em manutenção.
    emManutencao.forEach((m) => console.log (` - ID ${m.id}: ${m.nome}`));  // Percorre as máquinas em manutenção e mostra o ID e o nome de cada uma.


    // Por setor
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');  // Filtra apenas as máquinas que pertencem ao setor de Usinagem.
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`); // Mostra quantas máquinas existem nesse setor.
}

// Teste
const lista = carregarDados(); // Carrega a lista de máquinas do arquivo JSON.
gerarRelatorioStatus(lista) // Executa a função e gera o relatório com os dados carregados.