# Street Pulse

Plataforma web de moda urbana e *streetwear* desenvolvida com **HTML5**, **CSS3** e **JavaScript (Vanilla)**, cobrindo a vitrine pública, a navegação por categorias, as páginas institucionais, o fluxo de autenticação do cliente e o gerenciamento do carrinho.

## Funcionalidades

- **Vitrine e navegação:** página inicial com carrossel de destaques (`carrocel.js`), promoções da semana e acesso às categorias **Lançamentos**, **Masculino**, **Feminino** e **Acessórios**.
- **Páginas institucionais:** seções dedicadas a **Sobre Nós**, **Política de Trocas e Devoluções**, **Prazos de Entrega** e **Fale Conosco** (com canais de atendimento, regras e formulários).
- **Cadastro e login de cliente (`login_cliente.js`):**
  - Armazena contas cadastradas em `localStorage` sob a chave `streetPulseClientes`.
  - Registra a sessão ativa em `sessionStorage` sob a chave `streetPulseClienteLogado` e redireciona para `indexCliente.html`.
  - Exibe feedback de erro na tela (`"Usuário ou senha incorretos"` em falhas de login, além de avisos para senhas divergentes ou e-mail já cadastrado).
- **Carrinho persistente (`carrinho.js`):**
  - Persiste os itens em `localStorage` sob a chave `streetPulseCarrinho`.
  - Exige sessão ativa (`streetPulseClienteLogado`) antes de permitir adicionar produtos, exibindo aviso e atalho para login quando o usuário não está autenticado.
  - Atualiza o contador `[data-contagem-carrinho]`, calcula subtotal e total em `BRL` (`pt-BR`) e permite alterar quantidades ou remover itens em `carrinho.html`.

## Tecnologias utilizadas

- **HTML5** semântico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
- **CSS3** com tipografia **Plus Jakarta Sans** e **Space Grotesk**, além de ícones **Font Awesome**.
- **JavaScript (Vanilla)** para manipulação do DOM, controle de sessão/armazenamento local e carrossel.

## Estrutura de pastas (referência)

```text
├── index.html
└── src/
    ├── Css/
    ├── Img/
    ├── Javascript/
    │   ├── carrocel.js
    │   ├── carrinho.js
    │   └── login_cliente.js
    ├── Cliente/
    │   ├── indexCliente.html
    │   ├── login_cliente.html
    │   ├── cadastro_cliente.html
    │   └── pag_cliente/
    │       ├── carrinho.html
    │       └── pag_footer_cliente/
    └── Pag/
        ├── lancamentos.html
        ├── masculino.html
        ├── feminino.html
        ├── acessorio.html
        ├── carrinho.html
        └── pag_footer/
            ├── sobre.html
            ├── trocas.html
            ├── prazos.html
            └── contato.html