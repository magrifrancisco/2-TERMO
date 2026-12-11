// CRUD READ - Sistema de consultas de maquinas 


const fs = require (`node:fs`); // Importa o módulo fs para o node 
const path = require("node:path"); // Importa o módulo path para o node, sem precisar da instalação.

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json') // Essa linha encontra o arquivo 'maquinas.json'

function carregarDados() { // Cria uma função chamada carregarDados 
    try { // try é um bloco de tentativa, ele executa o código e verifica se tem algum erro no decorrer do programa
        if(!fs.existsSync(CAMINHO_ARQUIVO)) { // Verifica se o arquivo maquinas.json existe.
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia."); // mensagem de aviso para um erro 
            return []; // retorna um array vazio
        }
        const texto = fs.readFileSync (CAMINHO_ARQUIVO, 'utf-8'); // Lê o arquivo e armazena o texto na variável texto.

        if(!texto.trim()) { 
            return []; // Se dentro de texto estiver vazio, o trim vai identificar e vai ignorar, retornando um array vazio.
        }
        return JSON.parse(texto); // Transforma o conteúdo JSON em um array ou em um objeto JavaScript.
    } catch (erro) { 
        console.error("Erro critico ao carregar dados:", erro.message); // Identifica outro possível erro que acontece no decorrer do programa, retornando uma mensagem de erro.
        return []; 
    }
}

const dados = carregarDados();
console.log("Maquinas carregadas com sucesso:", dados.length); // Chama a função carregarDados e armazena os dados dentro da função dados.

module.exports = { // Exporta a função carregarDados permitindo que outros arquivos importem e usem essa função.
    carregarDados 
}
