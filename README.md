# Jogos Passatempo

Oito jogos clássicos para jogar no celular — sem cadastro e sem build. Abriu, jogou. E dá para **instalar como app**: abre em tela cheia, funciona sem internet e fica na tela inicial.

**Jogar agora:** https://zezoluiz.github.io/Hub-Jogos-Passatempo/

## Os jogos

| Jogo | Como é |
| --- | --- |
| **Resta Um** | Pule os pinos por cima dos vizinhos até sobrar só um. Se ele ficar bem no centro, o bônus é maior. |
| **Paciência** | O clássico Klondike: monte as 4 bases por naipe, do Ás ao Rei, alternando as cores nas colunas. |
| **2048** | Deslize os blocos e junte números iguais até formar o 2048 — e continue além dele, se quiser. |
| **Sudoku** | Números de 1 a 9 sem repetir na linha, na coluna ou no bloco 3×3. Três níveis, anotações, dica e contagem de erros. |
| **FreeCell** | Todas as cartas abertas e 4 células livres para desemperrar as sequências. É estratégia, não sorte. |
| **Dama** | Contra o computador, com as regras brasileiras: captura obrigatória (para a frente e para trás), lei da maioria e dama voadora. |
| **Xadrez** | Regras completas — roque, en passant e promoção com escolha da peça — contra o computador, do Fácil ao Insano. |
| **Campo Minado** | Abra todas as casas sem mina. O primeiro toque é sempre seguro; bandeiras marcam onde você acha que há mina, e o botão **Ampliar** ajuda a tocar com precisão nos campos grandes. |

Cada jogo tem um **Como jogar** no botão **?** do cabeçalho, explicando objetivo, movimentos e regras em poucas linhas.

## O que tem além dos jogos

- **Partida salva sozinha** nos 8 jogos: feche a aba ou o navegador e continue de onde parou. Jogo com partida em andamento ganha o selo **Continuar** no menu, e começar outra partida pede confirmação antes de apagar o progresso.
- **Moedas para gastar na loja**: jogar e vencer rende moedas. A loja tem seis categorias que combinam entre si:
  - **Temas** (Noite Clássica, Maré Alta, Mata Atlântica, Papel & Tinta — o tema claro —, Pôr do Sol, Neon Tóquio, Ouro Imperial e Galáxia): um tema muda as cores de **todos os 8 jogos** de uma vez — fundo, tabuleiros, paleta do 2048, destaques do Sudoku, números do Campo Minado e peças da Dama e do Xadrez.
  - **Fundos** (Céu Estrelado, Ondas do Mar, Bolinhas Retrô, Grade Neon, Aurora Boreal e Pó de Diamante): a camada atrás dos jogos.
  - **Peças** (Clássicas grátis; Moderno, Madeira Torneada, Neon Tóquio e Marfim & Dourado): conjuntos de peças de xadrez com desenho próprio, valendo também para a partida em andamento e para a tela de promoção.
  - **Mesas, Pinos e Cartas**: os clássicos de sempre e itens novos no topo (Mármore, Vulcão e Cristal; Safira, Pôr do Sol e Coroa Real; Noite Estrelada, Galáxia e Arco-íris). Cada categoria tem a opção gratuita **Segue o tema**, e quem já tinha itens comprados não perde nada.
  - Cada item tem prévia fiel e descrição curta, o saldo fica sempre visível e compras de 500 moedas ou mais pedem confirmação mostrando quanto sobra.
- **Desafio do dia**: um desafio por dia, sorteado entre os 8 jogos, com progresso no menu, prêmio em moedas e contagem de dias seguidos. Se a partida atual não conta para o desafio (nível errado, dica já usada), o jogo avisa.
- **Conquistas**: 26 troféus cobrindo os 8 jogos, a loja e o desafio do dia, cada um com prêmio em moedas e barra de progresso. O que você já tinha feito antes conta: as conquistas antigas são desbloqueadas de uma vez, com o prêmio junto.
- **Estatísticas no menu**: partidas, vitórias e recordes de cada jogo, direto no cartão dele.
- **Desfazer** na maioria dos jogos (na Dama e no Xadrez, usar desfazer corta o prêmio pela metade), música de fundo lo-fi e efeitos sonoros novos (carta deslizando, peça de madeira, moeda tilintando, explosão do Campo Minado), produzidos para o jogo e embutidos no arquivo, com liga/desliga no botão **♪ Som**.
- **Computador sem congelar a tela**: na Dama e no Xadrez, inclusive no nível Insano, o computador pensa em segundo plano — dá para abrir a ajuda, voltar ao menu e até desfazer enquanto ele pensa.
- **Animações em tudo**: o pino do Resta Um salta em arco, as cartas deslizam e viram, as peças da Dama e do Xadrez deslizam (captura múltipla por etapas, roque com a torre junto, promoção), os blocos do 2048 deslizam e se fundem, o Campo Minado abre em cascata, e vitórias, conquistas e desafio do dia ganham confete, com o contador de moedas subindo até o novo saldo. Quem prefere menos movimento é respeitado: com `prefers-reduced-motion` ativado no aparelho, as animações desligam.
- **Acessibilidade**: zoom liberado, tabuleiros e cartas operáveis por teclado (Tab, setas, Enter/Espaço; Esc fecha as janelas) e rótulos em português para leitor de tela — inclusive o saldo de moedas e o preço de cada item da loja.
- Tudo fica salvo no próprio navegador (`localStorage`): partidas, moedas, conquistas e itens da loja. Nada sai do aparelho — e o **backup** (abaixo) leva tudo para outro celular quando você quiser.

## Instalar o app (e jogar sem internet)

Na versão online, o navegador oferece **Instalar o Passatempo** no menu do jogo (ou em **Backup → Instalar o app**). No Android/Chrome é um toque; no iPhone/iPad, o jogo mostra o passo a passo do Safari (**Compartilhar → Adicionar à Tela de Início**). Depois da primeira visita, o jogo abre **100% offline** — partidas, loja e conquistas continuam valendo sem rede. Quando sai uma versão nova, aparece um aviso discreto **“Nova versão disponível”**: a troca só acontece quando você toca em **Atualizar**, nunca no meio de uma partida, e o progresso continua salvo.

## Backup do progresso

No botão **Backup** do menu:

- **Guardar uma cópia** baixa um arquivo (`jogos-passatempo-backup-AAAA-MM-DD.json`) com tudo — moedas, itens da loja, conquistas, estatísticas, desafio do dia e partidas em andamento — ou copia um código para colar em outro aparelho.
- **Recuperar uma cópia** aceita o arquivo ou o código colado. Antes de substituir qualquer coisa, o jogo mostra um resumo (data, moedas, conquistas, partidas) e pede confirmação. Arquivo corrompido, de outro app ou de uma versão mais nova é recusado com explicação, sem tocar no seu progresso.
- Ao recuperar, o estado atual fica guardado em **Backup → Voltar ao estado anterior**: dá para desfazer (e desfazer o desfazer).

## Desafiar um amigo por link

Botão **⚔ Desafiar um amigo** no menu — ou o botão **⚔ Desafiar** dentro da partida e no fim dela. Você manda um link (pelo compartilhamento do celular ou copiando) e quem abrir joga **exatamente a mesma partida**, no mesmo nível:

- **Sudoku**: o mesmo tabuleiro. **Campo Minado**: as mesmas minas — e o primeiro toque continua sempre seguro; se você já abriu a primeira casa antes de mandar, o link leva esse toque junto e a abertura é idêntica. **2048**: a mesma sequência de blocos novos. **Paciência** e **FreeCell**: o mesmo embaralhamento.
- Quem recebe vê o aviso **“Desafio recebido!”** e só substitui a partida em andamento se aceitar. Ao terminar, o botão **Compartilhar meu resultado** manda o resultado (jogo, nível, tempo ou pontos) com o mesmo link, para a revanche.
- Link cortado ou adulterado cai no menu com um aviso, sem apagar nada. O desafio do dia e as partidas normais não são afetados.

## Como abrir no seu computador

É um arquivo só. Baixe o `index.html` e abra no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Funciona offline; a única coisa carregada da internet é a fonte (Bricolage Grotesque, via Google Fonts), que também fica em cache depois da primeira visita. Sem rede e sem cache, o jogo usa a fonte padrão do aparelho e continua igual. Aberto como arquivo (`file://`), o jogo roda igual — só não instala nem atualiza sozinho, porque isso exige a versão online (https).

## Estrutura

- `index.html` — o Jogos Passatempo inteiro: menu, os 8 jogos, loja, desafio do dia, conquistas, som, salvamento, backup e desafio por link.
- `manifest.webmanifest` — a identidade do app instalável (nome, cores, ícones). Caminhos relativos, para funcionar no subcaminho do GitHub Pages.
- `sw.js` — o service worker: guarda a casca do app para abrir offline e só troca de versão quando a pessoa toca em **Atualizar**. Para publicar uma versão nova, suba o número de `CACHE` nele e o `APP_VER` no `index.html`.
- `icons/` — ícone vetorial do app (a ampulheta dourada, símbolo do Passatempo desde o pacote 6); os ícones raster de instalação vão embutidos no `manifest.webmanifest`. Para trocar a identidade visual, substitua o SVG, regenere os ícones do manifest e ajuste o nome nele.
- `screenshots/` — imagem do menu usada na tela de instalação.
- `README.md` — este arquivo.

## Créditos

- Peças do Xadrez: desenho clássico de Colin M. L. Burnett (Cburnett), do Wikimedia Commons (`Chess_plt45.svg` e demais peças claras/escuras), embutido em SVG no `index.html` e usado sob a licença BSD 3-Clause oferecida pelo autor. Copyright © Colin M. L. Burnett. Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met: redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer; redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution; neither the name of the author nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission. This software is provided by the author and contributors "as is" and any express or implied warranties, including, but not limited to, the implied warranties of merchantability and fitness for a particular purpose, are disclaimed. In no event shall the author and contributors be liable for any direct, indirect, accidental, special, exemplary, or consequential damages (including, but not limited to, procurement of substitute goods or services; loss of use, data, or profits; or business interruption) however caused and on any theory of liability, whether in contract, strict liability, or tort (including negligence or otherwise) arising in any way out of the use of this software, even if advised of the possibility of such damage.
- Sons: gravações reais sob licença Creative Commons CC0 1.0 (domínio público), editadas e embutidas no `index.html`. Do Freesound (freesound.org): peça de xadrez de madeira, captura e deslize (el_boss), lápis no papel (123jorre456), pá na terra (dr19), pano/bandeira (ssierra1202), marimba (LloydEvans09), moedas (Anthousai), batida de madeira (Mrguff), harpa (olver; oggraphics), fanfarra de trompete (qubodup), piano (michael_grinnell), explosão (V-ktor) e música de fundo ao piano (Jadis0x, "Calm Ambient Piano Loop"). Dos pacotes Casino Audio, Impact Sounds e RPG Audio de Kenney (kenney.nl): cartas deslizando/virando, ficha, blocos e impactos de madeira. Obrigado a todos — crédito registrado por gratidão; a licença CC0 não o exige.
