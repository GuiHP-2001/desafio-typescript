type Genero = "masculino" | "feminino";

interface IPessoa {
    nome: string;
    idade: number;
    genero: Genero;
}


function apresentarPessoa(pessoa: IPessoa): string{
    return `${pessoa.nome} tem ${pessoa.idade} anos e se identifica como ${pessoa.genero}.`;
}

// criando objeto de exemplo pra poder chamar a função

const pessoa: IPessoa = {
    nome: "Maria",
    idade: 30,
    genero: "feminino",
}

console.log(apresentarPessoa(pessoa));