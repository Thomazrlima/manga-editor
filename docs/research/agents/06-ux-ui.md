# Agente 6: UX e UI

**Resultado:** [ux.md](../../design/ux.md), nove wireframes em SVG e PNG e o [índice visual](../../design/mockups/README.md).

## Método

1. Leitura do plano, da base comum, do GDD, da narrativa, da direção visual e da arquitetura. O GDD mudou durante o trabalho; as diferenças foram comparadas e incorporadas (pergunta-chave, carta do editor, lápis vermelho).
2. Oito buscas sobre Steam Deck, acessibilidade em jogos, WCAG, leitura guiada, leitor de tela em Godot e daltonismo. Quatro sites foram tentados diretamente e bloqueados.
3. Desenho das oito páginas do Caso A em esboço, com falas e quadros do GDD, mais as variantes A1a, A1b, A2a, A2b e A3a. As telas reutilizam essas páginas.
4. Renderização em Chromium, inspeção de cada PNG e correção de texto cortado, texto sobre retícula, fio sobre fala e números.
5. Cálculo de contraste com simulação de três tipos de daltonismo.

Não houve teste com pessoas, leitor de tela, controle ou Steam Deck.

## Decisões

- **Clicar nas duas pontas é o método principal;** arrastar é atalho.
- **A página anterior fica presa à direita,** coerente com a leitura.
- **Esquerda avança** em teclado, controle, fita e espelho. A página nunca é espelhada.
- **O foco é amarelo e índigo.** Vermelho fica para o lápis.
- **O contorno de papel na marca é obrigatório:** na simulação, o vermelho sobre o preto caiu a 2,57:1 em protanopia.
- **Prova incompleta tem aviso; prova fraca, não.** O julgamento cabe ao autor, na reunião.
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
| Os sete cartões são entendidos | Baixa | Nomes e ícones não testados |

## Hipóteses a testar

- Pessoas que não leem mangá aprendem a direção em uma dupla.
- O recorte preso basta para ligar páginas distantes.
- Sete cartões não parecem múltipla escolha.
- A pessoa lê primeiro a página, e não a pauta.

## Conflitos e lacunas

| Ponto | Onde | Tratamento aqui |
|---|---|---|
| Primeira leitura sem ferramentas, mas com uma marca permitida | GDD, seções 3 e 8 | Só dobrar o canto. O GDD precisa confirmar |
| Três linhas de pauta e exatamente três problemas centrais | GDD, Caso A | Quem acha tudo não precisa deixar nada de fora. "O que fica de fora?" só surge com pista falsa |
| Após perguntar sobre A1, ainda se pode prescrever A1a? | GDD, seção 6 | A tela mostra as duas saídas, com origens distintas. Definir se a confiança já subiu |
| Quando o jogador sabe que A1b pode cobrar 1 vale na nº 313 | GDD, Caso A | Não aparece no wireframe. Proposta: avisar que a mentira "pedirá resposta no próximo número", sem valor |
| Pode-se mudar pedidos depois da reunião? | GDD, seção 3 | Suposto que sim, entre opções das notas já aceitas, até fechar o calendário |
| "Um imprevisto" na produção | GDD, seção 3 | Sem conteúdo definido; não foi desenhado |
| Ordem entre os dias livres e os do capítulo 5 | GDD, seção 8 | Livres primeiro, para leitura mais simples |
| Lenço azul em página sem cor | GDD, P3 e P5 | Identificado pelo bordado de onda e pela fala |
| Recados para A1b (Kiyo) e A3a (Mei) | GDD, textos de feedback | Escritos como provisórios |
| Página do capítulo e do caderno têm números diferentes | GDD, seção 3 | O espelho mostra as duas |
| Direção visual ainda trata a cor do lápis como pendente | visual-direction, seção 3 | Seguido o vermelho do GDD e de D-07 |

## Dúvidas para o responsável

- O jogo deve começar com o texto em 100% ou 125%? O wireframe usa 125%.
- A ajuda de Yae pode chamar atenção uma vez ou deve ficar totalmente passiva?

## Fontes

IDs U-01 a U-09, com URL e profundidade, na [seção 14 de ux.md](../../design/ux.md#14-fontes). Todas foram vistas só como resultado de busca. As matrizes de simulação de daltonismo foram digitadas de memória e precisam de conferência.
