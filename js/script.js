function validaFormulario(){

    if(document.getElementById("nome").value != "" && 
        document.getElementById("email").value != "" &&
        document.getElementById("telefone").value != "" ) {

    alert("Prontinho! Agora você receberá as novidades por email.")  
}else{
    alert("Por favor, preencha os dados requeridos.")}
    }

if(document.getElementById("nome").value != "" && 
    document.getElementById("email").value != ""){
    alert("Prontinho! Agora você receberá as novidades por email.")
}else{
    alert("Por favor, preencha os dados requeridos.")
}

document.getElementById("botaoEnviar").addEventListener("click", validaFormulario)
