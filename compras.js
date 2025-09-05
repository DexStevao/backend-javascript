const prompt = require('prompt-sync') ();


// Comentario novo primeira parte
const MENU = `Escolha a loja desejada!
1 - Loja de roupas
2 - Loja de perfumes
3 - Loja de calçados
0 - Sair`;

console.log(MENU); 

const escolherLoja = Number(prompt('Digite o número correspondente: '));

function formatarvalor (moeda) {
    return (moeda.toFixed(2).replace('.',','));
}

function menu (loja) {
    if (loja === 1) {
        const nome = prompt(`Escolha os produtos desejados! Digite o nome do produto: `)
        const valor = parseFloat(prompt(`Digite o valor da peça: `));
        if (Number.isNaN(valor)) {
            console.log('Digite um valor válido!');
            return null;
        }
        return {categorias : 'roupas' , nome, valor};
       } 
        else if (loja === 2) {
            const nome = prompt(`Escolha os produtos desejados! Digite o nome do produto: `);
            const valor = parseFloat(prompt('Digite o valor da peça: '))
            if (Number.isNaN(valor)) {
                console.log('Digite um valor válido! ');
                return null;
            }
            return {categorias: 'perfumes', nome, valor};
          }   
        else if (loja === 3) {
            const nome = prompt(`Escolha os produtos desejados! Digite o nome do produto: `);
            const valor = parseFloat(prompt('Digite o valor da peça: '));
            if (Number.isNaN(valor)) {
                console.log('Valor inválido! ');
                return null;
            }
            return {categorias: 'calçados', nome, valor};
            } 
        else if (loja === 0) {
            console.log(`Você saiu do menu! `);
            return null;
            } 
        else {
            console.log('Escreva um número válido!');
            return null;
            }
}

const item = menu(escolherLoja);

if (item) {
    console.log(`Você escolheu ${item.categorias}: Sua peça ${item.nome} com valor de ${formatarvalor(item.valor)} `);
}


// Segunda parte


