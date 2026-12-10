(() => {
    const lista = document.querySelector("#lista-usuarios");
    if (!lista) {
        return;
    }

    let usuarios = [];
    try {
        const dadosSalvos = JSON.parse(localStorage.getItem("streetPulseClientes") || "[]");
        usuarios = Array.isArray(dadosSalvos) ? dadosSalvos : [];
    } catch {
        usuarios = [];
    }

    const contador = document.querySelector("#total-usuarios");
    const totalRegistros = document.querySelector("#total-registros-usuarios");
    if (contador) {
        contador.textContent = usuarios.length;
    }
    if (totalRegistros) {
        totalRegistros.textContent = `${usuarios.length} registros encontrados`;
    }

    lista.replaceChildren();

    if (usuarios.length === 0) {
        const linha = document.createElement("tr");
        linha.className = "linha-vazia";
        const celula = document.createElement("td");
        celula.colSpan = 6;
        const estado = document.createElement("div");
        estado.className = "estado-vazio";
        const icone = document.createElement("i");
        icone.className = "fa-regular fa-folder-open";
        const mensagem = document.createElement("p");
        mensagem.textContent = "Nenhum registro cadastrado no momento.";
        estado.append(icone, mensagem);
        celula.append(estado);
        linha.append(celula);
        lista.append(linha);
        return;
    }

    usuarios.forEach((usuario, indice) => {
        const linha = document.createElement("tr");
        const data = usuario.dataCadastro ? new Date(usuario.dataCadastro) : null;
        const dataFormatada = data && !Number.isNaN(data.getTime())
            ? data.toLocaleDateString("pt-BR")
            : "Não informado";

        [
            String(indice + 1),
            usuario.nome || "Não informado",
            usuario.email || "Não informado",
            "Cliente",
            dataFormatada,
            "Ativo"
        ].forEach((valor) => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.append(celula);
        });

        lista.append(linha);
    });
})();