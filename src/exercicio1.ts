const total = 100;

function adicionar(a = 0,b = 0){
    return a + b;
}

const resultado = adicionar(20, 30);

// tive que definir valores iniciais pra a e b dentro da função pra ele conseguir fazer a inferência corretamente, se não ele poderia atribuir tipo ANY.