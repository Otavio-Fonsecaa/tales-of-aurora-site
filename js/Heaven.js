// ─── menu lateral ───────────────────────────────────
const btnMenu     = document.getElementById('btnMenu');
const btnFechar   = document.getElementById('btnFechar');
const menuLateral = document.getElementById('menuLateral');

function abrirMenu() {
    menuLateral.classList.add('aberto');
    btnMenu.setAttribute('aria-expanded', 'true');
}

function fecharMenu() {
    menuLateral.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', 'false');
}

if (btnMenu && btnFechar && menuLateral) {
    btnMenu.addEventListener('click', abrirMenu);
    btnFechar.addEventListener('click', fecharMenu);

    // fecha ao clicar em qualquer link do menu
    menuLateral.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', fecharMenu);
    });

    // fecha com a tecla Esc
    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') fecharMenu();
    });
}

// ─── carrossel do mundo ─────────────────────────────
const faixa    = document.getElementById('faixa');
const anterior = document.getElementById('anterior');
const proximo  = document.getElementById('proximo');

let indice = 0;

function mostrarCenario() {
    faixa.style.transform = `translateX(-${indice * 100}%)`;
}

function irParaProximo() {
    indice = (indice + 1) % faixa.children.length;
    mostrarCenario();
}

function irParaAnterior() {
    indice = (indice - 1 + faixa.children.length) % faixa.children.length;
    mostrarCenario();
}

if (faixa && anterior && proximo) {
    proximo.addEventListener('click', irParaProximo);
    anterior.addEventListener('click', irParaAnterior);
}

// ─── copiar chave PIX ───────────────────────────────
const btnCopiarPix = document.getElementById('btnCopiarPix');
const chavePix     = document.getElementById('chavePix');

async function copiarPix() {
    const textoOriginal = btnCopiarPix.textContent;

    try {
        await navigator.clipboard.writeText(chavePix.textContent.trim());
        btnCopiarPix.textContent = 'Copiado!';
    } catch (erro) {
        btnCopiarPix.textContent = 'Não foi possível copiar';
    }

    setTimeout(() => {
        btnCopiarPix.textContent = textoOriginal;
    }, 2000);
}

if (btnCopiarPix && chavePix) {
    btnCopiarPix.addEventListener('click', copiarPix);
}

// ─── logo acompanhando o scroll ─────────────────────
const cabecalho = document.querySelector('header');

// quantos pixels de rolagem levam a logo do centro até a barra
const DISTANCIA_SCROLL = 300;

// 0 a 1: quanto menor, mais "macio" (e mais atrasado) o movimento
const SUAVIDADE = 0.12;

const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let alvo  = 0;      // progresso real, calculado pela rolagem
let atual = 0;      // progresso mostrado na tela (persegue o alvo)
let animando = false;

function calcularAlvo() {
    alvo = Math.min(Math.max(window.scrollY / DISTANCIA_SCROLL, 0), 1);
}

function aplicarProgresso() {
    cabecalho.style.setProperty('--progresso', atual.toFixed(4));
}

function animar() {
    atual += (alvo - atual) * SUAVIDADE;

    if (Math.abs(alvo - atual) < 0.001) atual = alvo;

    aplicarProgresso();

    if (atual !== alvo) {
        requestAnimationFrame(animar);
    } else {
        animando = false;
    }
}

function aoRolar() {
    calcularAlvo();

    if (semMovimento) {
        atual = alvo;
        aplicarProgresso();
        return;
    }

    if (!animando) {
        animando = true;
        requestAnimationFrame(animar);
    }
}

if (cabecalho) {
    window.addEventListener('scroll', aoRolar, { passive: true });

    // acerta o estado ao carregar (ex.: F5 no meio da página)
    calcularAlvo();
    atual = alvo;
    aplicarProgresso();
}

// ─── janela da demo (Godot) ─────────────────────────
// caminho do index.html exportado pelo Godot (relativo a HTML/Inicio.html)
const URL_DEMO = '../demo/index.html';

const btnJogar      = document.getElementById('btnJogar');
const janelaDemo    = document.getElementById('janelaDemo');
const quadroDemo    = document.getElementById('quadroDemo');
const btnFecharDemo = document.getElementById('btnFecharDemo');
const btnTelaCheia  = document.getElementById('btnTelaCheia');

function abrirDemo() {
    // só carrega o jogo agora (evita baixar dezenas de MB sem o jogador pedir)
    quadroDemo.src = URL_DEMO;
    janelaDemo.showModal();
}

function fecharDemo() {
    janelaDemo.close();
}

if (btnJogar && janelaDemo && quadroDemo) {
    btnJogar.addEventListener('click', abrirDemo);
    btnFecharDemo.addEventListener('click', fecharDemo);

    // ao fechar (botão ou Esc): descarrega o jogo, parando som e processamento
    janelaDemo.addEventListener('close', () => {
        quadroDemo.src = 'about:blank';
    });

    // dá o foco ao jogo assim que carregar, para o teclado funcionar de cara
    quadroDemo.addEventListener('load', () => {
        quadroDemo.focus();
    });

    btnTelaCheia.addEventListener('click', () => {
        if (quadroDemo.requestFullscreen) quadroDemo.requestFullscreen();
    });
}

// ─── aba de simulação de apoio ──────────────────────
const btnApoiar = document.getElementById('btnApoiar');

function abrirSimulacaoApoio() {
    // Abra a aba diretamente no clique; assim o navegador não bloqueia o popup.
    const abaApoio = window.open('', '_blank');

    if (!abaApoio) {
        window.alert('O navegador bloqueou a nova aba. Permita pop-ups para abrir a simulação de apoio.');
        return;
    }

    abaApoio.document.open();
    abaApoio.document.write(`<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Apoie Tales of Aurora</title>
    <style>
        :root { color-scheme: light; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color: #2b2b2b; background: #3C6E71; }
        * { box-sizing: border-box; }
        body { min-height: 100vh; margin: 0; padding: 28px 18px; display: grid; place-items: center; background: linear-gradient(145deg, #3C6E71, #f2d398 72%, #cac65e); line-height: 1.55; }
        .cartao { width: min(100%, 560px); padding: clamp(24px, 5vw, 44px); border-radius: 20px; background: rgba(255,255,255,.97); box-shadow: 0 16px 48px rgba(38,11,44,.2); }
        .marca { margin: 0; color: #56194F; text-align: center; text-transform: uppercase; letter-spacing: .12em; font-weight: 800; }
        h1 { margin: 4px 0 8px; color: #260B2C; text-align: center; }
        .intro { margin: 0 0 26px; text-align: center; }
        fieldset { display: flex; flex-wrap: wrap; gap: 10px; margin: 0; padding: 0; border: 0; }
        legend { width: 100%; margin-bottom: 10px; font-weight: 700; }
        .valor { flex: 1 1 20%; cursor: pointer; }
        .valor input { position: absolute; opacity: 0; }
        .valor span { display: block; padding: 10px 8px; border: 2px solid #d7d0d8; border-radius: 10px; text-align: center; font-weight: 700; }
        .valor input:checked + span, .valor input:focus-visible + span { border-color: #56194F; background: #f4eaf3; color: #260B2C; }
        .rotulo { display: block; margin: 22px 0 6px; font-weight: 700; }
        .entrada { width: 100%; padding: 12px 14px; border: 1px solid #aaa; border-radius: 10px; font: inherit; }
        .metodos { margin: 20px 0 24px; }
        .metodos label { display: flex; align-items: center; gap: 8px; padding: 10px 14px; border: 1px solid #d7d0d8; border-radius: 10px; cursor: pointer; }
        button { font: inherit; cursor: pointer; }
        .continuar { width: 100%; padding: 12px 24px; border: 0; border-radius: 999px; background: #260B2C; color: white; font-weight: 700; }
        .continuar:hover, .continuar:focus-visible, .fechar:hover, .fechar:focus-visible { background: #56194F; }
        .aviso { margin: 18px 0 0; color: #555; font-size: .9rem; text-align: center; }
        .resultado { margin: 18px 0 0; padding: 14px; border-radius: 10px; background: #e8f3e9; color: #214a28; text-align: center; }
        .fechar { display: block; margin: 18px auto 0; padding: 8px 16px; border: 0; border-radius: 999px; background: #260B2C; color: white; }
        [hidden] { display: none !important; }
        @media (max-width: 420px) { .valor { flex-basis: 40%; } }
    </style>
</head>
<body>
    <main class="cartao">
        <p class="marca">Tales of Aurora</p>
        <h1>Apoie essa aventura</h1>
        <p class="intro">Escolha um valor e uma forma de apoio para conhecer como seria a contribuição.</p>
        <form id="formApoio">
            <fieldset class="valores">
                <legend>Escolha um valor</legend>
                <label class="valor"><input type="radio" name="valor" value="5" checked><span>R$ 5</span></label>
                <label class="valor"><input type="radio" name="valor" value="10"><span>R$ 10</span></label>
                <label class="valor"><input type="radio" name="valor" value="25"><span>R$ 25</span></label>
                <label class="valor"><input type="radio" name="valor" value="50"><span>R$ 50</span></label>
            </fieldset>
            <label class="rotulo" for="nomeApoiador">Seu nome</label>
            <input class="entrada" id="nomeApoiador" name="nome" type="text" placeholder="Como podemos chamar você?" autocomplete="name" required>
            <fieldset class="metodos">
                <legend>Forma de apoio</legend>
                <label><input type="radio" name="metodo" value="PIX" checked> PIX</label>
                <label><input type="radio" name="metodo" value="Cartão"> Cartão</label>
            </fieldset>
            <button class="continuar" type="submit">Continuar para simulação</button>
        </form>
        <p class="aviso">Simulação demonstrativa: nenhum pagamento será realizado e nenhum dado financeiro será solicitado.</p>
        <p id="resultadoApoio" class="resultado" role="status" aria-live="polite" hidden></p>
        <button class="fechar" id="fecharApoio" type="button">Fechar esta aba</button>
    </main>
    <script>
        const formApoio = document.getElementById('formApoio');
        const resultadoApoio = document.getElementById('resultadoApoio');
        formApoio.addEventListener('submit', evento => {
            evento.preventDefault();
            const dados = new FormData(formApoio);
            const valor = Number(dados.get('valor')).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            resultadoApoio.textContent = 'Obrigado, ' + dados.get('nome').trim() + '! Esta foi uma simulação de apoio de ' + valor + ' via ' + dados.get('metodo') + '. Nenhum pagamento foi realizado.';
            resultadoApoio.hidden = false;
        });
        document.getElementById('fecharApoio').addEventListener('click', () => window.close());
    </script>
</body>
</html>`);
    abaApoio.document.close();
}

if (btnApoiar) {
    btnApoiar.addEventListener('click', abrirSimulacaoApoio);
}
