function retornarElemento<T>(array: T[], index: number): T | undefined{
    return array[index];
}

// usando os exemplos do enunciado
retornarElemento([10, 20, 30], 1);
retornarElemento(["a", "b", "c"], 0);