interface IRespostaAPI<T>{
    dados: T;
    sucesso: boolean;
}

const dadosString: IRespostaAPI<string> = {
    dados: "OK",
    sucesso: true,
}

const dadosNumbers: IRespostaAPI<number[]> ={
    dados: [1, 2, 3],
    sucesso: false,
}