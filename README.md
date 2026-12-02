Tales of Aurora — Site
Site oficial/apresentação do projeto Tales of Aurora, desenvolvido em HTML, CSS e JavaScript. O site apresenta o universo do jogo, seus personagens e cenários, além de disponibilizar uma demo jogável exportada pelo Godot para Web diretamente dentro da página.
📖 Sobre o projeto
O site funciona como uma página de apresentação para Tales of Aurora, um projeto de RPG com ambientação de fantasia medieval.

A página reúne:
- Apresentação da história e do universo de Trangânia;
- Apresentação dos personagens da Vanguarda da Aurora;
- Galeria/carrossel de imagens do mundo;
- Demonstração jogável do jogo;
- Área de apoio ao projeto;
- Menu lateral de navegação;
- Cabeçalho fixo com uma animação da logo durante a rolagem;
- Layout responsivo para diferentes tamanhos de tela;
- Fontes personalizadas utilizadas na identidade visual.
O projeto é essencialmente front-end e não possui backend ou banco de dados.
🧰 Tecnologias utilizadas
HTML5
Responsável pela estrutura da página e organização das seções.
CSS3
Responsável pela identidade visual, layout, animações, responsividade, fontes e apresentação da demo.
JavaScript
Responsável pelas interações da página:
- Menu lateral;
- Carrossel;
- Animação da logo;
- Integração com a demo do Godot;
- Tela cheia da demo;
- Simulação de apoio ao projeto.
Godot Web Export
A demo jogável foi desenvolvida separadamente no Godot e exportada para Web.

Os arquivos exportados ficam dentro de demo/ e são carregados pelo site através de um iframe.
📁 Estrutura do projeto
tales-of-aurora-site/
│
├── HTML/
│   └── Inicio.html
│
├── CSS/
│   ├── Dionisio.css
│   └── fontes/
│       ├── game-city-font/
│       │   ├── GameCity-ovD0B.otf
│       │   └── info.txt
│       │
│       └── thock-font/
│           ├── Thock-R9eyl.ttf
│           ├── Thock-1j8E4.otf
│           ├── info.txt
│           └── misc/
│
├── Image/
│   ├── Fundo.jpg
│   ├── Logo.png
│   ├── Tales.jpg
│   ├── Foracio.jpg
│   ├── LinVin.png
│   ├── LinVin2.png
│   ├── Rober.png
│   ├── Ursula.png
│   ├── Cenário.jpg
│   ├── cenário2.jpg
│   ├── cenário3.jpg
│   └── cenário4.jpg
│
├── js/
│   └── Heaven.js
│
├── demo/
│   ├── index.html
│   ├── index.js
│   ├── index.pck
│   ├── index.wasm
│   ├── index.side.wasm
│   ├── index.png
│   ├── index.icon.png
│   ├── index.apple-touch-icon.png
│   ├── index.audio.worklet.js
│   ├── index.audio.position.worklet.js
│   ├── *.import
│   └── LEIA-ME.txt
│
└── .vscode/
    └── settings.json
A pasta .git/ não faz parte da aplicação em si. Ela contém os arquivos de controle de versão do Git.

🧭 Estrutura da página
A página principal está em:
HTML/Inicio.html
Ela é dividida nas seguintes áreas:
1. Início
2. História
3. Personagens
4. Mundo
5. Demo jogável
6. Apoia-se
7. Rodapé
🖼️ Cabeçalho e logo animada
Uma das principais características visuais do site é o comportamento da logo.

No topo da página, a logo aparece em uma posição maior e centralizada. Conforme o usuário começa a rolar a página, ela:
- diminui de tamanho;
- sai do centro;
- desloca-se para o canto superior esquerdo;
- passa a fazer parte visual do cabeçalho fixo.
A logo também funciona como um link para a seção inicial:
<a href="#inicio" class="Logo">
    <img src="../Image/Logo.png" alt="Tales Of Aurora">
</a>
Como a animação funciona
O JavaScript calcula o progresso da rolagem:
window.scrollY / DISTANCIA_SCROLL
A distância utilizada atualmente é:
const DISTANCIA_SCROLL = 300;
O valor é limitado entre 0 e 1.

Esse progresso é enviado ao CSS através da variável:
--progresso
O CSS utiliza essa variável para interpolar:
- posição horizontal;
- posição vertical;
- tamanho da logo;
- posição do cabeçalho.
Exemplo:
height: calc(
    var(--logo-grande) +
    (var(--logo-pequena) - var(--logo-grande)) * var(--progresso)
);
Isso permite que a transição seja contínua em vez de simplesmente trocar entre dois estados.
Movimento suavizado
O JavaScript não acompanha a rolagem de maneira instantânea. O valor visual atual persegue o valor alvo:
atual += (alvo - atual) * SUAVIDADE;
A suavidade atual é:
const SUAVIDADE = 0.12;
A animação utiliza requestAnimationFrame().

O projeto também verifica:
prefers-reduced-motion
Quando o usuário prefere reduzir animações, a transição suavizada é desativada.
☰ Menu lateral
O cabeçalho possui um menu lateral que fica escondido fora da tela.

Ao clicar no botão:
☰
o JavaScript adiciona a classe:
.aberto
O CSS então altera:
transform: translateX(100%);
para:
transform: translateX(0);
fazendo o menu entrar pela direita.
Links disponíveis
O menu possui atalhos para:
- Início;
- História;
- Personagens;
- Mundo;
- Apoia-se.
Ao clicar em qualquer link, o menu é fechado automaticamente.

Também é possível fechá-lo utilizando a tecla Esc.

O atributo aria-expanded é atualizado para indicar se o menu está aberto ou fechado.
👥 Seção de personagens
Os personagens são apresentados utilizando cards.

Cada card contém:
- imagem;
- nome;
- descrição.
No computador, a descrição fica inicialmente escondida e aparece ao passar o cursor sobre o card.

Também é possível acioná-la através de foco.

Em dispositivos de toque, onde normalmente não existe hover, a descrição é exibida normalmente.

Essa adaptação é feita através de:
@media (hover: none)
🌎 Carrossel do mundo
A seção O Mundo possui um carrossel de imagens.

A estrutura utiliza uma faixa horizontal:
<div class="faixa" id="faixa">
Cada card ocupa 100% da área disponível.

O JavaScript controla qual cenário está sendo mostrado através da variável:
let indice = 0;
Ao avançar:
indice = (indice + 1) % faixa.children.length;
Ao voltar:
indice = (indice - 1 + faixa.children.length) % faixa.children.length;
A movimentação é realizada alterando:
transform: translateX(...)
O carrossel é circular: depois do último cenário, o botão "próximo" retorna ao primeiro; antes do primeiro, o botão "anterior" vai para o último.
🎮 Demo jogável
A demo é uma das partes principais do projeto.

O jogo foi desenvolvido no Godot e exportado para Web.

Os arquivos exportados pelo Godot ficam em:
demo/
O arquivo principal é:
demo/index.html
Integração com o site
A página principal possui uma capa da demo com o botão:
▶ Jogar agora
Ao clicar no botão, o JavaScript abre um elemento HTML <dialog> e carrega o jogo dentro de um iframe.

O caminho utilizado é:
const URL_DEMO = '../demo/index.html';
O iframe recebe esse endereço somente quando o usuário solicita a demo.
Por que o jogo é carregado somente ao clicar?
A demo possui arquivos relativamente grandes, principalmente:
- index.pck;
- index.wasm;
- arquivos auxiliares do exportador Web.
Carregar o jogo somente quando o usuário clicar evita que o navegador baixe todos esses arquivos logo ao abrir o site.

Isso melhora o carregamento inicial da página.
🪟 Janela da demo
A demo é exibida dentro de um <dialog>:
<dialog id="janelaDemo" class="janela-demo">
Isso permite criar uma janela/modal própria para o jogo sem precisar sair da página principal.

A janela possui:
- título da demo;
- botão de tela cheia;
- link para abrir a demo em uma nova aba;
- botão para fechar;
- área do jogo.
🖥️ Tela cheia
O botão:
⛶
utiliza a Fullscreen API do navegador:
quadroDemo.requestFullscreen()
O iframe também possui:
allow="fullscreen; autoplay; gamepad"
allowfullscreen
Isso permite que o conteúdo do jogo tenha acesso aos recursos necessários para a experiência no navegador.
🔄 Encerramento da demo
Quando a janela da demo é fechada, o iframe recebe:
quadroDemo.src = 'about:blank';
Isso é importante porque não apenas esconde o jogo.

O conteúdo do jogo é descarregado, ajudando a interromper:
- processamento;
- áudio;
- execução do jogo.
Quando o usuário clicar novamente em Jogar agora, o jogo é carregado novamente.
🎯 Foco do teclado
Quando o iframe termina de carregar, o código executa:
quadroDemo.focus();
Isso ajuda a entregar o foco ao jogo imediatamente, evitando que o usuário precise clicar novamente dentro da demo antes de utilizar o teclado.
📂 Exportação do Godot
A pasta demo/ deve conter os arquivos gerados pelo exportador Web do Godot.

O arquivo principal precisa ser:
index.html
Os demais arquivos do exportador devem permanecer junto dele.

A estrutura básica esperada é:
demo/
├── index.html
├── index.js
├── index.pck
├── index.wasm
├── index.side.wasm
├── index.png
├── index.icon.png
├── index.apple-touch-icon.png
├── index.audio.worklet.js
├── index.audio.position.worklet.js
└── ...
Não é necessário colocar o projeto completo do Godot dentro dessa pasta.

Somente os arquivos do export Web são necessários para a integração.
💡 Área "Apoia-se"
A área de apoio atualmente é uma simulação demonstrativa.

Ela não realiza pagamentos reais e não solicita dados financeiros.

Ao clicar em:
Apoiar o projeto
o JavaScript abre uma nova aba utilizando:
window.open('', '_blank')
A página é criada diretamente pelo JavaScript.

O usuário pode selecionar:
- R$ 5;
- R$ 10;
- R$ 25;
- R$ 50.
Também pode informar seu nome e escolher entre:
- PIX;
- Cartão.
Ao confirmar, a página mostra uma mensagem informando que a contribuição foi apenas simulada.

Nenhum pagamento é processado.
Por que a aba é aberta diretamente no clique?
A aba é criada imediatamente dentro do evento de clique:
const abaApoio = window.open('', '_blank');
Isso reduz a possibilidade de o navegador bloquear a abertura como um pop-up não solicitado.
📱 Responsividade
O site possui regras específicas para telas menores.

Por exemplo, abaixo de 600px algumas dimensões do cabeçalho são reduzidas:
@media (max-width: 600px)
A logo pequena também é reduzida.

O aviso da demo para dispositivos de toque utiliza:
@media (pointer: coarse)
Assim, usuários de celular/tablet recebem um aviso de que a experiência da demo foi pensada principalmente para teclado e mouse.
♿ Acessibilidade
O projeto possui alguns recursos voltados à acessibilidade:
- alt nas imagens;
- aria-label nos botões;
- aria-expanded no menu;
- aria-controls relacionando o botão ao menu;
- aria-haspopup="dialog" no botão da demo;
- aria-labelledby no diálogo;
- aria-live="polite" no resultado da simulação;
- suporte à tecla Esc;
- estados :focus-visible;
- suporte a prefers-reduced-motion.
Além disso, elementos interativos são implementados utilizando elementos HTML apropriados, como:
<button>
<a>
<dialog>
🎨 Identidade visual
A identidade visual é centralizada no arquivo:
CSS/Dionisio.css
O arquivo possui variáveis CSS globais para facilitar alterações:
:root {
    --fundo: ...;
    --fundo-escuro: ...;
    --texto: ...;
    --texto-claro: ...;
    --destaque: ...;
    --destaque-escuro: ...;
    --raio: ...;
}
Isso permite alterar partes importantes da identidade visual sem precisar procurar cada valor individualmente.

Também existem variáveis específicas para o cabeçalho e logo:
--altura-header
--margem-header
--logo-grande
--logo-pequena
🔤 Fontes personalizadas
O projeto possui fontes próprias dentro de:
CSS/fontes/
A fonte Thock é utilizada principalmente nos títulos e elementos de navegação.

A declaração é feita através de:
@font-face
O CSS também possui uma configuração de unicode-range para evitar problemas com determinados caracteres acentuados.
🧩 JavaScript
O arquivo principal de comportamento do site é:
js/Heaven.js
Ele concentra as principais funcionalidades interativas.
Funcionalidades implementadas
Funcionalidade	Responsável
Menu lateral	abrirMenu() / fecharMenu()
Fechamento com Esc	Evento keydown
Carrossel	mostrarCenario()
Próximo cenário	irParaProximo()
Cenário anterior	irParaAnterior()
Logo animada	calcularAlvo() / animar()
Integração da demo	abrirDemo()
Fechamento da demo	fecharDemo()
Tela cheia	requestFullscreen()
Simulação de apoio	abrirSimulacaoApoio()


🧪 Execução local
Como a demo do Godot utiliza arquivos WebAssembly e outros recursos do exportador, o projeto deve ser executado através de um servidor HTTP.

Não é recomendado abrir:
file:///...
diretamente pelo Explorer.
VS Code + Live Server
O projeto possui uma configuração do VS Code:
.vscode/settings.json
com a porta:
{
    "liveServer.settings.port": 5501
}
Com o Live Server instalado no VS Code:
1. Abra o projeto no VS Code;
2. Abra HTML/Inicio.html;
3. Clique com o botão direito no arquivo;
4. Escolha Open with Live Server;
5. O site será aberto utilizando um servidor HTTP local.
🚀 Publicação
Para publicar o site, todos os arquivos do projeto precisam ser enviados para a hospedagem mantendo os caminhos relativos.

A estrutura deve continuar semelhante a:
HTML/Inicio.html
CSS/Dionisio.css
js/Heaven.js
Image/...
demo/index.html
demo/index.js
demo/index.pck
demo/index.wasm
...
É especialmente importante não remover arquivos do diretório demo/, pois o index.html exportado pelo Godot depende dos arquivos auxiliares.
⚠️ Pontos importantes para manutenção
Caminho da demo
O caminho definido no JavaScript é:
const URL_DEMO = '../demo/index.html';
Se a pasta demo for movida, esse caminho precisará ser atualizado.
Nome do arquivo principal da demo
O site espera:
demo/index.html
Se o arquivo tiver outro nome, será necessário alterar o caminho em Heaven.js e o link de nova aba em Inicio.html.
Arquivos do Godot
Não apagar arquivos do export Web sem verificar suas dependências.
Proporção da demo
A janela da demo utiliza:
--proporcao: 16 / 9;
Essa proporção deve ser mantida enquanto o jogo continuar utilizando uma resolução 16:9.
Controles
Os controles exibidos na seção da demo estão documentados diretamente no HTML. Se os controles do jogo mudarem, atualizar também essa área.
🛠️ Manutenção e expansão
Algumas funcionalidades podem ser expandidas futuramente.
Área de apoio real
A simulação pode posteriormente ser substituída por um sistema real de contribuição, caso o projeto passe a utilizar uma plataforma ou serviço de pagamento.

Nesse caso, será necessário considerar backend, segurança e processamento de pagamentos. O sistema atual deliberadamente não realiza nenhuma transação.
Novos personagens
Para adicionar um personagem:
1. Coloque a imagem em Image/;
2. Adicione um novo <article class="card"> na seção #personagens;
3. Informe alt, nome e descrição.
Novos cenários
Para adicionar um cenário ao carrossel:
1. Coloque a imagem em Image/;
2. Adicione um novo .card dentro de #faixa.
O JavaScript calcula automaticamente a quantidade de cards existentes, portanto não é necessário alterar a lógica do carrossel.
Atualizar a demo
Para atualizar o jogo:
1. Faça a alteração no projeto Godot;
2. Gere um novo export Web;
3. Substitua os arquivos dentro de demo/;
4. Mantenha o arquivo principal como index.html;
5. Teste novamente através de um servidor HTTP.
📌 Observações sobre o estado atual
O projeto atualmente possui uma implementação funcional da integração entre o site e a demo Web do Godot.

A estrutura do site já está preparada para:
- apresentação do jogo;
- navegação por seções;
- identidade visual personalizada;
- interação com o usuário;
- execução da demo dentro da página;
- abertura da demo em nova aba;
- tela cheia;
- responsividade básica;
- futura evolução da área de apoio.
O site não possui atualmente um sistema de backend, autenticação, banco de dados ou processamento real de pagamentos.
📄 Licença e créditos
O projeto contém fontes de terceiros dentro de CSS/fontes/. Os arquivos de licença e informações fornecidos com essas fontes devem ser preservados.

A aplicação e os materiais próprios do projeto Tales of Aurora pertencem aos respectivos autores/desenvolvedores do projeto.
👨‍💻 Desenvolvimento
Tales of Aurora
Projeto desenvolvido pelo Sexteto.

Site desenvolvido com:
- HTML5
- CSS3
- JavaScript
- Godot Web Export
© 2026, Sexteto — Tales of Aurora