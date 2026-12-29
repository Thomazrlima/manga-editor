# Agente 5: direção de arte

**Resultado:** três direções comparáveis e recomendação da A, *Duas Tintas*. Detalhes em [visual-direction.md](../../design/visual-direction.md).

## Método

1. Leitura do plano e da base comum de nomes e limites.
2. Pesquisa de jogos de documentos e investigação, revistas de mangá, papel de manuscrito, risografia e acessibilidade.
3. Desenho de uma página de *O Farol de Sal* e reuso dela, com os mesmos textos e objetos, nas três direções.
4. Renderização dos SVGs em Chromium a 1600 × 900, inspeção visual e correção de texto fora da caixa, fontes faltando, sobreposições e baixo contraste.
5. Cálculo de contraste e exame dos arquivos de fonte por script.

## Entregáveis

| Proposta | SVG | PNG |
|---|---|---|
| A: Duas Tintas | [arquivo](../../design/mockups/arte-a-duas-tintas.svg) | [imagem](../../design/mockups/arte-a-duas-tintas.png) |
| B: Lâmpada das Onze | [arquivo](../../design/mockups/arte-b-lampada-das-onze.svg) | [imagem](../../design/mockups/arte-b-lampada-das-onze.png) |
| C: Maquete de Papel | [arquivo](../../design/mockups/arte-c-maquete-de-papel.svg) | [imagem](../../design/mockups/arte-c-maquete-de-papel.png) |
| Estilos dos três mangás | [arquivo](../../design/mockups/estilos-mangas.svg) | [imagem](../../design/mockups/estilos-mangas.png) |

## Decisões

- **Vermelho é a voz do editor.** Dentro da página do autor, nenhuma outra coisa usa essa cor.
- **Cada série tem um papel.** Verde-água, rosa e amarelo identificam os três mangás.
- **As falas usam sempre Klee One.** O desenho varia, o letreiramento mantém a revista unida.
- **Aproximar um quadro é gesto básico.** Na página inteira as falas ficam pequenas demais para leitura.

## Rejeições

- Pixel art e 1 bit: aproximariam o jogo de suas referências mais óbvias.
- Luz dramática sobre a página: altera o preto e branco que o jogador avalia.
- Vermelho escuro único em B: tem 2,52:1 sobre o preto da página; foi usado um tom claro.
- Cabelo espetado no protagonista de *Punho de Vidro*: trocado por cabelo rente com trança para fugir do arquétipo.

## Confiança

| Conclusão | Confiança | Motivo |
|---|---|---|
| A é a mais legível das três | Média-alta | Contraste calculado e página sem luz nem textura forte; sem teste com pessoas |
| A é a mais barata | Média | A ordem parece sólida; as horas são estimativas |
| A é distinta no mercado | Baixa-média | Não houve varredura visual das lojas, bloqueadas na sessão |
| Fontes cobrem português e japonês | Alta | Caracteres verificados nos arquivos; estética japonesa não avaliada |

## Hipóteses a testar

- Jogadores separam a marca do editor do desenho do autor sem explicação.
- Retratos em dois ou três tons bastam para sustentar conversas emocionais.
- A retícula não incomoda em zoom, tela portátil e vídeo comprimido.
- Dez horas por página finalizada e duas e meia por quadro isolado são realistas para o ilustrador contratado.

## Dúvidas para o responsável

- O lápis do editor é azul, como no documento de design, ou vermelho, como nas propostas? A direção A depende dessa resposta.
- O tom desejado é mais ágil e gráfico (A) ou mais íntimo e dramático (B)?
- Quem desenhará as páginas finais? O traço dessa pessoa pode mudar a divisão de estilos.

## Limitações

- Quase todas as páginas externas estavam bloqueadas. Só os arquivos do Google Fonts foram lidos diretamente; o resto veio de resumos de busca.
- Notas da matriz e custos partem de um único avaliador.
- As propostas são estáticas. Animação, som e ritmo não foram demonstrados.
- A cena condensa o problema A1 do Caso A numa só página. Os roteiros completos estão em [game-design-v1.md](../../design/game-design-v1.md), e o detalhamento foi escrito em paralelo.
- Nomes não passaram por verificação de marca. Não foi feita simulação de daltonismo.

## Fontes

IDs V-01 a V-16, com título, URL, data e profundidade, na [seção 11 de visual-direction.md](../../design/visual-direction.md#11-fontes).
