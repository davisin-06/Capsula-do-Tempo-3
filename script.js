const cadeado = document.querySelector('img')
const hoje = new Date().getDate();

cadeado.addEventListener("click", function() {
    VerificarDia();
});

function VerificarDia() {
    debugger
    if (hoje == 3) {
        alert("SENHA: c,.kjJCl790954@#  ");
        
        alert("PARABÉNS")
    } else{

        alert("ainda não deu o tempo de abrir a capsula.")
    }
}
