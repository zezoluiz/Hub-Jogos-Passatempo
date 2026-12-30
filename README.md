# Jogos Passatempo

Oito jogos clássicos para jogar no celular, num arquivo HTML só — sem instalar, sem cadastro e sem build. Abriu, jogou.

**Jogar agora:** https://zezoluiz.github.io/Hub-Jogos-Passatempo/

## Os jogos

| Jogo | Como é |
| --- | --- |
| **Resta Um** | Pule os pinos por cima dos vizinhos até sobrar só um. Se ele ficar bem no centro, o bônus é maior. |
| **Paciência** | O clássico Klondike: monte as 4 bases por naipe, do Ás ao Rei, alternando as cores nas colunas. |
| **2048** | Deslize os blocos e junte números iguais até formar o 2048 — e continue além dele, se quiser. |
| **Sudoku** | Números de 1 a 9 sem repetir na linha, na coluna ou no bloco 3×3. Três níveis, anotações, dica e contagem de erros. |
| **FreeCell** | Todas as cartas à vista e 4 células livres para desemperrar as sequências. É estratégia, não sorte. |
| **Dama** | Contra o computador, com as regras brasileiras: captura obrigatória (para a frente e para trás), lei da maioria e dama voadora. |
| **Xadrez** | Regras completas — roque, en passant e promoção com escolha da peça — contra o computador, do Fácil ao Insano. |
| **Campo Minado** | Abra todas as casas sem mina. O primeiro toque é sempre seguro; bandeiras marcam onde você acha que há mina, e o botão **Ampliar** ajuda a tocar com precisão nos campos grandes. |

Cada jogo tem um **Como jogar** no botão **?** do cabeçalho, explicando objetivo, movimentos e regras em poucas linhas.

## O que tem além dos jogos

- **Partida salva sozinha** nos 8 jogos: feche a aba ou o navegador e continue de onde parou. Jogo com partida em andamento ganha o selo **Continuar** no menu, e começar outra partida pede confirmação antes de apagar o progresso.
- **Moedas para gastar na loja**: jogar e vencer rende moedas. A loja tem cinco categorias que combinam entre si:
  - **Temas** (Noite Clássica, Maré Alta, Mata Atlântica, Papel & Tinta — o tema claro —, Pôr do Sol, Neon Tóquio, Ouro Imperial e Galáxia): um tema muda as cores de **todos os 8 jogos** de uma vez — fundo, tabuleiros, paleta do 2048, destaques do Sudoku, números do Campo Minado e peças da Dama e do Xadrez.
  - **Fundos** (Céu Estrelado, Ondas do Mar, Bolinhas Retrô, Grade Neon, Aurora Boreal e Pó de Diamante): a camada atrás dos jogos.
  - **Mesas, Pinos e Cartas**: os clássicos de sempre e itens novos no topo (Mármore, Vulcão e Cristal; Safira, Pôr do Sol e Coroa Real; Noite Estrelada, Galáxia e Arco-íris). Cada categoria tem a opção gratuita **Segue o tema**, e quem já tinha itens comprados não perde nada.
  - Cada item tem prévia fiel e descrição curta, o saldo fica sempre visível e compras de 500 moedas ou mais pedem confirmação mostrando quanto sobra.
- **Desafio do dia**: um desafio por dia, sorteado entre os 8 jogos, com progresso no menu, prêmio em moedas e contagem de dias seguidos. Se a partida atual não conta para o desafio (nível errado, dica já usada), o jogo avisa.
- **Conquistas**: 26 troféus cobrindo os 8 jogos, a loja e o desafio do dia, cada um com prêmio em moedas e barra de progresso. O que você já tinha feito antes conta: as conquistas antigas são desbloqueadas de uma vez, com o prêmio junto.
- **Estatísticas no menu**: partidas, vitórias e recordes de cada jogo, direto no cartão dele.
- **Desfazer** na maioria dos jogos (na Dama e no Xadrez, usar desfazer corta o prêmio pela metade), música de fundo e efeitos sonoros gerados por código, com liga/desliga no botão **♪ Som**.
- **Computador sem congelar a tela**: na Dama e no Xadrez, inclusive no nível Insano, o computador pensa em segundo plano — dá para abrir a ajuda, voltar ao menu e até desfazer enquanto ele pensa.
- **Animações em tudo**: o pino do Resta Um salta em arco, as cartas deslizam e viram, as peças da Dama e do Xadrez deslizam (captura múltipla por etapas, roque com a torre junto, promoção), os blocos do 2048 deslizam e se fundem, o Campo Minado abre em cascata, e vitórias, conquistas e desafio do dia ganham confete, com o contador de moedas subindo até o novo saldo. Quem prefere menos movimento é respeitado: com `prefers-reduced-motion` ativado no aparelho, as animações desligam.
- **Acessibilidade**: zoom liberado, tabuleiros e cartas operáveis por teclado (Tab, setas, Enter/Espaço; Esc fecha as janelas) e rótulos em português para leitor de tela — inclusive o saldo de moedas e o preço de cada item da loja.
- Tudo fica salvo no próprio navegador (`localStorage`): partidas, moedas, conquistas e itens da loja. Nada sai do aparelho.

## Como abrir no seu computador

É um arquivo só. Baixe o `index.html` e abra no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Funciona offline; a única coisa carregada da internet é a fonte (Bricolage Grotesque, via Google Fonts). Sem rede, o jogo usa a fonte padrão do aparelho e continua igual.

## Estrutura

- `index.html` — o Jogos Passatempo inteiro: menu, os 8 jogos, loja, desafio do dia, conquistas, som e salvamento.
- `README.md` — este arquivo.
