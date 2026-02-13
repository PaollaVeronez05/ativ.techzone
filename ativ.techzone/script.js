
let autorizados = ["Ana", "Carlos", "Marta", "João"];


function verificarAcesso() {


    let nomeUsuario = document.getElementById("nome").value.trim().toLowerCase();
    let horaAtual = Number(document.getElementById("hora").value);
    let resultado = document.getElementById("resultado");


   
    let listaMinuscula = autorizados.map(nome => nome.toLowerCase());


    if (listaMinuscula.includes(nomeUsuario)) {


        if (horaAtual < 22) {
            resultado.style.color = "green";
            resultado.innerHTML = "✅ Acesso Permitido. Bem-vindo!";
        } else {
            resultado.style.color = "orange";
            resultado.innerHTML = "⚠️ Acesso Negado: Fora do horário permitido (após as 22h).";
        }


    } else {
        resultado.style.color = "red";
        resultado.innerHTML = "❌ Acesso Negado: Usuário não cadastrado.";
    }
}
