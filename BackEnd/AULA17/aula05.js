const { carregarDados } = require("./aula01");

function adicionarMaquinasComValidadacao(novaMaquina){
    const maquinas = carregarDados;

    //Verificar se existe o mesmo ID:
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    if (idJaExiste) {
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`)
    }
    maquinas.push(novaMaquina);
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}'adicionada com sucesso`);
    return true;

}

//Teste de gravação
adicionarMaquinasComValidadacao({ id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}); //Deve Falhar
adicionarMaquinasComValidadacao({ id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "Operacional"}); // Deve salvar