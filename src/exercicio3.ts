interface ILivro{
    titulo: string;
    autor: string;
    anoPublicacao: number;
}

function resumirLivro(livro: ILivro): string{
    return `O livro '${livro.titulo}' foi escrito por ${livro.autor} em ${livro.anoPublicacao}.`;
}


//criadno o objeto para exemplificar a saida
const meuLivro: ILivro = {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    anoPublicacao: 1899
};

console.log(resumirLivro(meuLivro));