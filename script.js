// Validação do formulário de contato
document.getElementById('meuFormulario').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio real para simular

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Validação simples de campos preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    // Validação de formato de e-mail básica
    if (!email.includes("@") || !email.includes(".")) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    // Simulação de envio com sucesso [cite: 134]
    alert("Mensagem enviada com sucesso, João Pedro!");
    
    // Limpa o formulário após o sucesso
    this.reset();
});