# Agente 6: UX e UI

**Resultado:** [ux.md](../../design/ux.md), dez wireframes em SVG e PNG (01 a 09 e 04b) e o [índice visual](../../design/mockups/README.md).

## Método

1. Leitura do plano, da base comum, do GDD, da narrativa, da direção visual e da arquitetura. O GDD mudou durante o trabalho; as diferenças foram comparadas e incorporadas (pergunta-chave, carta do editor, lápis vermelho e, em uma segunda rodada, promessa de A1b, trava do calendário e quarto problema). Uma terceira rodada refez as telas e o texto após a revisão crítica.
2. Oito buscas sobre Steam Deck, acessibilidade em jogos, WCAG, leitura guiada, leitor de tela em Godot e daltonismo. Quatro sites foram tentados diretamente e bloqueados.
3. Desenho das oito páginas do Caso A em esboço, com falas e quadros do GDD, mais as variantes A1a, A1b, A2a, A2b e A3a. Na terceira rodada, Tetsu ganhou silhueta própria na página 4 e a fala do lenço deixou de citar cor. As telas reutilizam essas páginas.
4. Renderização em Chromium, inspeção de cada PNG e correção de texto cortado, texto sobre retícula, fio sobre fala e números.
5. Cálculo de contraste com simulação de três tipos de daltonismo.

Não houve teste com pessoas, leitor de tela, controle ou Steam Deck.

## Decisões

- **Clicar nas duas pontas é o método principal;** arrastar é atalho.
- **A página anterior fica presa à direita,** coerente com a leitura.
- **Esquerda avança** em teclado, controle, fita e espelho. A página nunca é espelhada.
- **O foco é amarelo e índigo.** Vermelho fica para o lápis.
- **O contorno de papel na marca é obrigatório:** na simulação, o vermelho sobre o preto caiu a 2,57:1 em protanopia.
- **As saídas só aparecem depois da resposta e do bloco de recados.** Por isso a reunião virou duas telas.
- **O recado entendido vira cartões trocáveis.** Corrigir não exige redigitar, e o pedido pode ser montado sem teclado.
- **Imposição tem aviso em texto,** antes de confirmar.
- **Prova incompleta tem aviso; prova fraca ou fora de foco, não.** O julgamento cabe ao autor, na reunião.
- **No Deck, o quadro ampliado e as falas em texto abrem por padrão.**
- **PC como referência e Deck desde o início;** celular fora.

## Rejeições

- Lupa permanente: cobre a página que deveria revelar.
- Destaque automático de quadros suspeitos: resolve o caso pelo jogador.
- Previsão de leitores ao comparar versões: transforma escolha em cálculo.
- Barra de confiança ou nota de qualidade: contraria o GDD.
- Tutorial separado: atrasa a primeira página.
- Tabela de dias: trocada por folhas no varal.

## Confiança

| Conclusão | Confiança | Motivo |
|---|---|---|
| Zoom e transcrição são necessários | Alta | Tamanho medido nas próprias telas |
| Clicar supera arrastar como padrão | Média-alta | Diretriz de acesso e páginas distantes |
| A tela de anotação cabe em 1600 × 900 | Média | Cabe no desenho; a densidade precisa de teste |
| Deck funciona com quadro ampliado | Média-baixa | Só imagem estática |
| Os quatro cartões do Caso A são entendidos | Baixa | Nomes e ícones não testados |

## Hipóteses a testar

- Pessoas que não leem mangá aprendem a direção em uma dupla.
- O recorte preso basta para ligar páginas distantes.
- Quatro cartões não parecem múltipla escolha.
- A pessoa lê primeiro a página, e não a pauta.
- A confirmação do recado ajuda mais do que atrasa.
- Quem escreve sente que foi entendido, mesmo quando a autora recusa.
- Deixar uma nota à margem é sentido como escolha (GH-9 do GDD).

## Conflitos e lacunas

**Resolvidos pelo GDD e já refletidos aqui**

| Ponto | Decisão do GDD | Onde aparece |
|---|---|---|
| Primeira leitura | Só dobrar o canto | `ux.md`, seção 5 |
| Ouvir ou impor | Toda nota exige prova; impor sempre custa um nível. A1a e A1b são propostas; A2a é imposição | `ux-04b`, `ux-05` e seção 7.3 |
| Pergunta que entregava a mentira | Pergunta neutra; saídas só depois | `ux-04` e seção 4.4 |
| Verba | Vales retirados do MVP | Todas as telas |
| Cartões | Quatro em A, seis no total | `ux-03` e `ux-09` |
| Lenço e silhuetas | Onda bordada, sem cor; figuras distintas | Páginas 4 e 5 |
| Estados da revista | Cinco, até *Maré alta* | `ux-08` |
| Mudar pedidos | Entre opções de notas aceitas, até fechar o calendário | `ux-06` e seção 3 |
| Custo futuro de A1b | Etiqueta com 1 linha da pauta na nº 313 | `ux-04b` e `ux-06` |
| Imprevisto na produção | Fora do MVP | Nada a desenhar |
| Três linhas para três problemas | Quatro problemas só em B; em C, o fechamento é obrigatório e fica fora da pauta | Seção 7.4 |

**Ainda abertos**

| Ponto | Onde | Tratamento aqui |
|---|---|---|
| Ordem entre os dias livres e os do capítulo 5 | GDD, seção 8 | Livres primeiro, para leitura mais simples |
| Custo da ideia digitada e aceita | GDD (ocupa o pedido e 1 quadro) contra D-11 (só esboço, sem custo) | `ux-04` para antes desse ponto; seção 7.5 registra a divergência |
| Publicar a ideia digitada | `ux-10`, feita pela coordenação | Tratada como variante não aprovada |
| Recados para A1b (Kiyo) e A3a (Mei) | GDD, textos de feedback | Escritos como provisórios |
| Tela de troca da quarta nota | `ux.md`, seção 7.4 | Descrita em texto; não há wireframe de B ou C |

## Dúvidas para o responsável

- O jogo deve começar com o texto em 100% ou 125%? O wireframe usa 125%.
- A ajuda de Yae pode chamar atenção uma vez ou deve ficar totalmente passiva?

## Fontes

IDs U-01 a U-09, com URL e profundidade, na [seção 14 de ux.md](../../design/ux.md#14-fontes). Todas foram vistas só como resultado de busca. As matrizes de simulação de daltonismo foram digitadas de memória e precisam de conferência.
