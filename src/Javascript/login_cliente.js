(() => {
    const form = document.querySelector(".form-auth");
    if (!form) {
        return;
    }

    const cadastro = form.querySelector('[name="confirmar_senha"]');
    let mensagemErro = form.querySelector(".mensagem-erro-auth");

    if (!mensagemErro) {
        mensagemErro = document.createElement("p");
        mensagemErro.className = "mensagem-erro-auth";
        mensagemErro.setAttribute("role", "alert");
        mensagemErro.style.display = "none";
        mensagemErro.style.color = "#dc2626";
        mensagemErro.style.fontWeight = "600";
        mensagemErro.style.fontSize = "0.9rem";
        mensagemErro.style.marginTop = "8px";

        const blocoBotoes = form.querySelector(".botoes-auth");
        if (blocoBotoes) {
            blocoBotoes.insertAdjacentElement("beforebegin", mensagemErro);
        } else {
            form.append(mensagemErro);
        }
    }

    function mostrarErro(texto) {
        mensagemErro.textContent = texto;
        mensagemErro.style.display = "block";
    }

    function limparErro() {
        mensagemErro.textContent = "";
        mensagemErro.style.display = "none";
    }

    function lerClientes() {
        try {
            const lista = JSON.parse(localStorage.getItem("streetPulseClientes") || "[]");
            return Array.isArray(lista) ? lista : [];
        } catch {
            return [];
        }
    }

    form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        limparErro();

        const perfilAdm = document.querySelector("#perfil-adm");
        if (!cadastro && perfilAdm && perfilAdm.checked) {
            // Se tiver redirecionamento próprio do ADM, coloque aqui:
            // window.location.href = "../Adm/adm.html";
            mostrarErro("Selecione o perfil CLIENTE para entrar com sua conta de cliente.");
            return;
        }

        const dados = Object.fromEntries(new FormData(form));
        const nome = (dados.nome || "").trim();
        const email = (dados.email || "").trim().toLowerCase();
        const senha = (dados.senha || "").trim();
        const clientes = lerClientes();

        if (!email || !senha) {
            mostrarErro("Usuário ou senha incorretos");
            return;
        }

        if (cadastro) {
            const confirmarSenha = (dados.confirmar_senha || "").trim();

            if (senha !== confirmarSenha) {
                mostrarErro("As senhas não conferem.");
                return;
            }

            if (clientes.some((cliente) => (cliente.email || "").trim().toLowerCase() === email)) {
                mostrarErro("Esse e-mail já está cadastrado. Tente entrar na conta.");
                return;
            }

            clientes.push({ nome, email, senha });
            localStorage.setItem("streetPulseClientes", JSON.stringify(clientes));
        } else {
            const usuarioValido = clientes.some(
                (cliente) =>
                    (cliente.email || "").trim().toLowerCase() === email &&
                    (cliente.senha || "") === senha
            );

            if (!usuarioValido) {
                mostrarErro("Usuário ou senha incorretos");
                return;
            }
        }

        sessionStorage.setItem("streetPulseClienteLogado", email);
        window.location.href = "indexCliente.html";
    });
})();