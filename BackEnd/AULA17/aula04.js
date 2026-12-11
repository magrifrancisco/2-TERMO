const fs = require('node:fs'); // Importa o módulo fs, que permite mexer com arquivos.
const path = require("node:path"); // Importa o módulo path, que ajuda a trabalhar com caminhos de arquivos.

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json'); // Cria o caminho completo até o arquivo maquinas.json.

function salvarMaquinas(maquinas) { // Cria a função que recebe a lista de máquinas para salvar.
    const jsonTexto = JSON.stringify(maquinas, null, 2); // Transforma os dados em texto JSON, deixando tudo organizado.

    // Gravação das informações no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8'); // Salva as informações dentro do arquivo maquinas.json.
    console.log("Base de dados atualizada no disco com sucesso."); // Mostra uma mensagem avisando que os dados foram salvos.
}

// Dados para iniciar a gravação
const dadosIniciais = [ // Cria uma lista com os dados iniciais das máquinas.
    {id: 1, nome: "Torno CNC", setor: 'Usinagem', status: "operacional"}, // Cadastra a primeira máquina.
    {id: 2, nome: "Fresadora Ferramenteira", setor: 'Usinagem', status: "manutencao"}, // Cadastra a segunda máquina.
    {id: 3, nome: "Prensa 50T", setor: 'Estamparia', status: "operacional"} // Cadastra a terceira máquina.
]

salvarMaquinas(dadosIniciais); // Chama a função e salva os dados iniciais no arquivo JSON.

module.exports = {
    salvarMaquinas // Permite utilizar essa função em outros arquivos.
}