# Roadmap: arte por presets e fases geradas

Pedido: cada autor com seu estilo, sem um influenciar o outro; muita variedade; a luta com cara de
mangá; no futuro, fases geradas sozinhas. Sem IA rodando dentro do jogo.

| Fase | O que entrega | O que precisa |
|---|---|---|
| 0. Base (feita) | `boneco.js` (figura por peças), Punho de Vidro refeito, leitor de pedidos sem IA | — |
| 1. Luta boa | Mais poses (hoje 7, meta ~30), ângulos de câmera (de baixo, de cima, escorço), anatomia e golpes | Opinião de quem joga sobre o que ainda parece recorte; referências do traço desejado |
| 2. Um catálogo por autor | Farol e Cozinha com peças, traço e acabamento próprios | Descrever o estilo de cada autor |
| 3. Variedade grande | ~200 olhos e ~200 cabeças por autor, em famílias de formato diferente (não só medidas), com uma folha para aprovar ou cortar peças | Aprovação das peças |
| 4. Pedidos por peça | "olho maior", "cabelo curto", "mais de baixo" mudam o desenho | Fases 2 e 3; vocabulário novo no `semantica.js` |
| 5. Fases geradas | Roteiro por moldes + sorteio de peças + erros plantados, com conferência de que dá para achar e consertar cada um | Moldes de cena e de erro escritos à mão; testes automáticos |

Limite conhecido: arte feita por código melhora, mas não chega ao traço de um desenhista. Se esse for o
alvo, as peças da fase 3 precisam ser desenhadas à mão e o sistema só as combina.

Hoje o catálogo do Punho tem 48 formatos de cabeça, 48 de olho e mais de 250 cortes de cabelo, quase
todos variações de medida. Os lutadores principais usam peças fixas; o sorteio aparece no público.
