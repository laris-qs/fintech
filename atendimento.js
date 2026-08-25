// //Crio o fila
// const fila = ["Luiz", "Ana", "Roberta"];
// console.log('Fila atual: ' + fila)


// while (fila.length > 0) {
//       console.log('Atendendo o cliente  ${fila[0]}');
//       fila.shift();
//       exibirFila();
// }
// function exibirFila() {
//     if(fila.length == 0){
//         console.log('Fila vazia!');
//     }else{
//         console.log('Fila atual: '+ fila);
//     } 
// }

function adicionarCliente(){
    let nome = prompt("Digite o nome do cliente: ");
    if (nome){
        fila.push(nome);

    }
}
function atenderCliente(){
    if(fila.length>0){
        let nome = fila.shift();
        alert(`Cliente ${nome} atendido!`);
    }else{
        alert("Fila vazia!");
    }
    exibirFila();
    atenderProximoCliente();
}
function atenderProximoCliente(){
    if(fila.length > 0 ) {
    let atender = confirm('Deseja atemder o próximo cliente?')
    if(atender){
        atenderCliente();
    }else {
        alert('Atendimento encerrado. ');

       }
    }
}