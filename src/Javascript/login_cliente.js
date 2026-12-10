(() => {
    const form = document.querySelector(".form-auth");
    if (!form) {
        return;
    }

    const cadastro = form.querySelector('[name="confirmar_senha"]');

    form.addEventListener("submit", (evento) => {
        const perfilCliente = document.querySelector("#perfil-cliente");
        if (!cadastro && perfilCliente && !perfilCliente.checked) {
            return;
        }

        evento.preventDefault();

        const dados = Object.fromEntries(new FormData(form));
        const email = dados.email.trim().toLowerCase();
        const clientes = JSON.parse(localStorage.getItem("streetPulseClientes") || "[]");

        if (cadastro) {
            if (dados.senha !== dados.confirmar_senha) {
                alert("As senhas não conferem.");
                return;
            }

            if (clientes.some((cliente) => cliente.email === email)) {
                alert("Esse e-mail já está cadastrado. Tente entrar na conta.");
                return;
            }

            clientes.push({
                nome: dados.nome.trim(),
                email,
                senha: dados.senha,
                dataCadastro: new Date().toISOString()
            });
            localStorage.setItem("streetPulseClientes", JSON.stringify(clientes));
        } else if (!clientes.some((cliente) => cliente.email === email && cliente.senha === dados.senha)) {
            alert("E-mail ou senha inválidos. Confira se selecionou CLIENTE e use o mesmo endereço do cadastro.");
            return;
        }

        sessionStorage.setItem("streetPulseClienteLogado", email);
        window.location.href = "../../index.html";
    });
})();