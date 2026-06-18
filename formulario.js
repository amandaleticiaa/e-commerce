function enviarFormulario(event) {
    event.preventDefault(); 

    const campoNome = document.getElementById("nome");
    
    if (campoNome) {
        const nomeUsuario = campoNome.value.trim();

        if (nomeUsuario !== "") {
            localStorage.setItem("usuario_nome", nomeUsuario);
            document.getElementById("mensagem-sucesso").classList.remove("hidden");
            document.getElementById("cadastro-form").reset();
            setTimeout(() => {
                document.getElementById("mensagem-sucesso").classList.add("hidden");
                
                window.location.href = "index.html"; 
            }, 3000);
            
        } else {
            alert("Por favor, digite o seu nome antes de enviar.");
        }
    }
}