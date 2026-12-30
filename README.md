# Jogos Passatempo

Hub de jogos clássicos feito para jogar no celular, num único arquivo HTML — sem instalação, sem cadastro e sem build.

**Jogar agora:** https://zezoluiz.github.io/Hub-Jogos-Passatempo/

## Os jogos

| Jogo | O que é |
| --- | --- |
| **Resta Um** | Pule os pinos capturando os vizinhos até sobrar só um — no centro, o bônus é maior. |
| **Paciência** | O clássico Klondike: organize as cartas por naipe, do Ás ao Rei. |
| **2048** | Deslize os blocos e junte números iguais até formar o 2048. |
| **Sudoku** | Grade 9×9 com níveis fácil, médio e difícil, notas, dica e contagem de erros. |
| **FreeCell** | Todas as cartas à vista, com 4 células livres para desemperrar as sequências. |
| **Dama** | Contra o computador, com regras oficiais: captura obrigatória, lei da maioria e dama voadora. |
| **Xadrez** | Regras completas (roque, en passant, promoção) contra o computador, do fácil ao insano. |
| **Campo Minado** | Revele as casas sem explodir: primeiro toque sempre seguro, bandeiras, três tamanhos de campo. |

## Recursos

- **Partida salva automaticamente** nos 8 jogos: feche a aba ou o navegador e continue de onde parou. Jogos com partida em andamento ganham o selo **Continuar** na tela inicial.
- **Moedas compartilhadas**: vencer rende moedas que compram temas na loja — mesas, pinos e versos de carta.
- **Como jogar** em cada jogo, no botão **?** do cabeçalho.
- **Confirmação antes de descartar** uma partida em andamento ao começar outra.
- **Desfazer** na maioria dos jogos, música ambiente e efeitos sonoros gerados por código (dá para desligar no botão ♪).
- **IA sem congelar a tela**: na Dama e no Xadrez (inclusive no nível Insano) o computador pensa em segundo plano (Web Worker) — dá para abrir a ajuda, voltar ao menu e até desfazer enquanto ele pensa.
- **Promoção com escolha** no Xadrez: dama, torre, bispo ou cavalo.
- **Estatísticas por jogo** na tela inicial: partidas, vitórias, recordes e melhores tempos.
- **Desafio diário**: um desafio por dia sorteado entre os 8 jogos, com progresso, moedas bônus e sequência de dias seguidos.
- **Conquistas**: 24 troféus cobrindo todos os jogos, a loja e o desafio diário, cada um com bônus em moedas.
- **Acessibilidade**: zoom liberado, tabuleiros e cartas operáveis por teclado (Tab, setas, Enter/Espaço) com rótulos em português para leitor de tela.
- Progresso, moedas e temas ficam salvos no próprio navegador (`localStorage`) — nada sai do aparelho.

## Como rodar localmente

É um arquivo só. Baixe o `index.html` e abra no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Funciona offline; a única coisa carregada da internet é a fonte (Bricolage Grotesque, via Google Fonts) — sem rede, o jogo usa a fonte padrão do aparelho.

## Estrutura

- `index.html` — o hub inteiro: telas, os 8 jogos, loja, som e salvamento.
- `README.md` — este arquivo.
