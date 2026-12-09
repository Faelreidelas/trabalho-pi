const chaveCarrinho = 'streetPulseCarrinho';
const moeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

function lerCarrinho() {
    try {
        const produtos = JSON.parse(localStorage.getItem(chaveCarrinho) || '[]');
        return Array.isArray(produtos) ? produtos : [];
    } catch {
        return [];
    }
}

function atualizarContagem(produtos) {
    const contador = document.querySelector('[data-contagem-carrinho]');
    if (contador) {
        contador.textContent = produtos.reduce((total, produto) => total + produto.quantidade, 0);
    }
}

function atualizarResumo(produtos) {
    const subtotal = produtos.reduce((total, produto) => total + produto.preco * produto.quantidade, 0);
    const campoSubtotal = document.getElementById('subtotal');
    const campoTotal = document.getElementById('total');

    if (campoSubtotal) campoSubtotal.textContent = moeda.format(subtotal);
    if (campoTotal) campoTotal.textContent = moeda.format(subtotal);
}

function renderizarCarrinho(produtos) {
    const lista = document.getElementById('lista-produtos');
    if (!lista) return;

    lista.replaceChildren();

    if (produtos.length === 0) {
        const estadoVazio = document.createElement('div');
        estadoVazio.className = 'estado-vazio';

        const mensagem = document.createElement('p');
        mensagem.textContent = 'Seu carrinho está vazio.';

        const link = document.createElement('a');
        link.href = '../../index.html';
        link.textContent = 'Ver produtos';

        estadoVazio.append(mensagem, link);
        lista.append(estadoVazio);
        atualizarResumo(produtos);
        return;
    }

    produtos.forEach((produto, indice) => {
        const item = document.createElement('article');
        item.className = 'produto';

        const imagem = document.createElement('img');
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;

        const detalhes = document.createElement('div');
        detalhes.className = 'detalhes-produto';

        const nome = document.createElement('h2');
        nome.textContent = produto.nome;

        const descricao = document.createElement('p');
        descricao.textContent = `Preço unitário: ${moeda.format(produto.preco)}`;

        const identificador = `quantidade-produto-${indice}`;
        const rotulo = document.createElement('label');
        rotulo.htmlFor = identificador;
        rotulo.textContent = 'Quantidade';

        const quantidade = document.createElement('input');
        quantidade.id = identificador;
        quantidade.type = 'number';
        quantidade.min = '1';
        quantidade.value = produto.quantidade;
        quantidade.dataset.itemId = produto.id;

        const remover = document.createElement('button');
        remover.type = 'button';
        remover.className = 'remover-produto';
        remover.dataset.itemId = produto.id;
        remover.textContent = 'Remover';

        const preco = document.createElement('strong');
        preco.className = 'preco-produto';
        preco.textContent = moeda.format(produto.preco * produto.quantidade);

        detalhes.append(nome, descricao, rotulo, quantidade, remover);
        item.append(imagem, detalhes, preco);
        lista.append(item);
    });

    atualizarResumo(produtos);
}

function salvarCarrinho(produtos) {
    localStorage.setItem(chaveCarrinho, JSON.stringify(produtos));
    atualizarContagem(produtos);
    renderizarCarrinho(produtos);
}

document.querySelectorAll('.btn-comprar').forEach(botao => {
    botao.addEventListener('click', () => {
        const cartao = botao.closest('.card-produto');
        const nome = cartao?.querySelector('.info-produto h3')?.textContent.trim();
        const textoPreco = cartao?.querySelector('.preco')?.textContent || '';
        const imagem = cartao?.querySelector('.img-container img');
        const preco = Number(textoPreco.replace(/[^\d,]/g, '').replace(',', '.'));

        if (!nome || !imagem || !Number.isFinite(preco) || preco <= 0) return;

        const urlImagem = new URL(imagem.getAttribute('src'), document.baseURI).href;
        const produtos = lerCarrinho();
        const id = `${nome.toLocaleLowerCase('pt-BR')}|${urlImagem}`;
        const existente = produtos.find(produto => produto.id === id || produto.imagem === urlImagem);

        if (existente) {
            existente.id = id;
            existente.quantidade = (Number.parseInt(existente.quantidade, 10) || 1) + 1;
        } else {
            produtos.push({
                id,
                nome,
                preco,
                imagem: urlImagem,
                quantidade: 1
            });
        }

        salvarCarrinho(produtos);
        const conteudoOriginal = botao.innerHTML;
        botao.textContent = 'Adicionado';
        window.setTimeout(() => {
            botao.innerHTML = conteudoOriginal;
        }, 1000);
    });
});

const listaCarrinho = document.getElementById('lista-produtos');
if (listaCarrinho) {
    listaCarrinho.addEventListener('change', evento => {
        if (!evento.target.matches('input[data-item-id]')) return;

        const quantidade = Math.max(1, Number.parseInt(evento.target.value, 10) || 1);
        const produtos = lerCarrinho();
        const produto = produtos.find(item => item.id === evento.target.dataset.itemId);

        if (produto) {
            produto.quantidade = quantidade;
            salvarCarrinho(produtos);
        }
    });

    listaCarrinho.addEventListener('click', evento => {
        const botaoRemover = evento.target.closest('button[data-item-id]');
        if (!botaoRemover) return;

        const produtos = lerCarrinho().filter(produto => produto.id !== botaoRemover.dataset.itemId);
        salvarCarrinho(produtos);
    });
}

const produtosSalvos = lerCarrinho();
atualizarContagem(produtosSalvos);
renderizarCarrinho(produtosSalvos);

const botaoFinalizar = document.querySelector('.botao-finalizar');
if (botaoFinalizar && !sessionStorage.getItem('streetPulseClienteLogado')) {
    botaoFinalizar.disabled = true;

    const avisoLogin = document.createElement('p');
    avisoLogin.className = 'aviso-pagamento';
    avisoLogin.append('Entre na sua conta para finalizar a compra. ');

    const linkLogin = document.createElement('a');
    linkLogin.href = '../Cliente/login_cliente.html';
    linkLogin.textContent = 'Fazer login';
    avisoLogin.append(linkLogin);

    botaoFinalizar.insertAdjacentElement('afterend', avisoLogin);
}