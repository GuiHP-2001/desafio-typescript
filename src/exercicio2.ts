type StatusRequisicao = "sucesso" | "erro" | "carregando";

function mostrarMensagemStatus(status: StatusRequisicao): string{
    if(status === "sucesso"){
        return "Operação bem sucedida."
    }
    else if(status === "erro"){
        return "Algo de errado ocorreu."
    }
    else{
        return "Aguarde... Carregando dados.";
    }
}

mostrarMensagemStatus("carregando"); 