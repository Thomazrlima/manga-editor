# Formato de um caso (um autor, um capítulo)

Cada arquivo define `RP.casos.<id>` e é carregado por `<script>` depois de `arte.js` e antes de `motor.js` ser usado. Sem build. `farol.js` é o exemplo.

```js
RP.casos.punho = {
  id: 'punho', ordem: 2, serie: 'Punho de Vidro', capitulo: 'Terceira rachadura',
  tema: { papel: '#...', tinta: '#...', destaque: '#...' },
  autor: { nome, papel, retrato: (humor) => '<svg>',   // humor: neutro, sorriso, serio, triste, assustado
           saudacao, porque, gostei, duvida, cansou, refiz, ideia, anotei },
  capa: () => '<svg viewBox="0 0 320 250">',
  quadros: { 'pagina-numero': { t: 'alto'|'cheio'|'meio', alt, fala: [[quem, texto, 'te'|'td'|'be']], comento, porque?,
             estado: { ...parâmetros do desenho }, opcoes: [ { id, rotulo, muda: {…estado}, fala?, palavras: [],
                        resposta?, humor?, quebra?: [leitor, texto], ousada?: [leitor, texto], duvida? } ] } },
  desenhar: (idQuadro, estado, W, H) => '<svg viewBox="0 0 W H">',   // meio: W=156; outros: W=320
  erros: [ { quadro, certo: (estado, fala) => bool, ok: [leitor, texto], ruim: [leitor, texto] } ],   // 3
  estilo: { quadro, defesa, ok: [leitor, texto], ruim: [leitor, texto] }   // parece erro, é de propósito
};
```

Regras: alturas por página (alto 260, cheio 180, meio 195, dois meios dividem a fileira) são distribuídas em 560; quadros em ordem de leitura, da direita para a esquerda. Todo quadro com o mesmo assunto oferece as mesmas opções, para a lista não denunciar o erro. `quebra` marca a opção que estraga um quadro certo; `ousada` é um conserto diferente. Se `estado.ideia` vier preenchido, `desenhar` sobrepõe `RP.arte.ideia(chave, W, H)`.

## Campos usados pelo fluxo

- `fila`: ordem em que o envelope chega na primeira edição.
- `dica` em cada erro: a inquietação do autor, primeiro degrau da pista. Aponta a categoria, nunca o conserto.
- `pedeEnquadre: { quadro, id, fala, obrigado, post: [leitor, texto] }` (capítulos das edições 2 a 5; as 4 e 5 são montadas inteiras em `temporada.js`): o quadro em que o autor pede um enquadramento (`id` de `ENQUADRES`, em `motor.js`).
- `autor.estranha`: opcional; segunda fala de "tem certeza?".
- `oculto: true`: fora da mesa (a prova de teste, em `cozinha.js`).
