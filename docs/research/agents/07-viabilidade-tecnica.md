# Agente 7: viabilidade técnica

Entregável principal: [docs/technical/architecture.md](../../technical/architecture.md). Data: 2026-12-29.

## Método

1. Requisitos derivados do plano e do canon. A primeira versão foi escrita antes do GDD; a revisão abaixo a alinhou a ele.
2. Leitura de fontes primárias em `raw.githubusercontent.com` (documentação, licenças, READMEs), tags por `git ls-remote` e versões em npm e PyPI.
3. Busca web para Unity, Steam, itch.io e notícias. Esses itens têm profundidade "resultado de busca": só o resumo foi visto.
4. Contas de memória e legibilidade feitas por script.
5. Compressão medida em três páginas **sintéticas**, com um script temporário fora do repositório. Nenhuma arte real, engine ou protótipo foi testado.

**Limitações.** As páginas de *releases* do github.com responderam 403 nesta sessão; tags e arquivos brutos funcionaram. `docs.godotengine.org` está bloqueado; foi lida a fonte da documentação no repositório oficial. O repositório atual do GodotSteam, no Codeberg, não foi consultado.

## Decisões propostas

| Decisão | Confiança |
|---|---|
| Godot 4 com GDScript, 4.7.2 nas provas de conceito | Média-baixa: empate de 4,17 com web + Electron |
| Steam PC/Deck primeiro; web só como demo | Alta no aspecto técnico |
| Página em base, recortes e texto vivo | Alta |
| Página de jogo de 2048 × 2900, sem perda | Média, até haver arte real |
| Casos em JSON com efeitos em lista fechada, validador e simulador | Alta |
| Dialogue Manager para conversas | Média |
| Sem rede no jogo | Alta |
| Pedido livre por dicionário e regras, após teste em papel | Média |

## Revisão após a crítica e o pedido livre

- **R-10 corrigido:** o modelo agora tem pares de prova alternativos, ficha como ponta, cartões aceitos, postura, promessa, eco, coração e vales opcionais. Toda nota exige duas pontas. Saiu o −1 por redesenhar, e a dominância só gera alerta.
- **Conferência:** um script descartável leu o JSON do Caso A e enumerou 36 combinações. Os pacotes do GDD §8 bateram. B e C ainda não foram transcritos.
- **R-13 corrigido:** a conta de 36 páginas deu lugar aos números do GDD, e a menção a telemetria virou registro local, coerente com o ADR-08.
- **Pedido livre:** módulo, dados, testes e ADR-09 incluídos. O save guarda a intenção, nunca a frase, porque o Steam Cloud a tiraria do computador.
- **Esforço:** de 32–60 para 37,5–69 semanas-pessoa `[HIPÓTESE]`: 2,5 a 3 pelo modelo e 3 a 6 pelo pedido livre.
- **A propagar por outros agentes:** o roadmap ainda usa 160 a 300 dias (agora 187,5 a 345) e exclui texto livre; o GDD §2.1 ainda aceita prescrever com uma só marca.

## Rejeições

- **C# em Godot:** não exporta para web.
- **Texture streaming da Godot 4.8:** experimental e só para 3D.
- **Compressão de textura na GPU:** a documentação desaconselha em 2D por artefatos.
- **Imagem inteira por versão:** 3.504 MiB para as 29 páginas finalizadas do MVP com quatro imagens cada, contra 274 MiB na pior cena proposta.
- **Tauri:** três motores de renderização diferentes.
- **Ren'Py:** ótimo em texto e acessibilidade, distante da mesa interativa.
- **Unity:** custo de assinatura para console, sem vantagem decisiva no MVP.
- **Celular no início:** a tela ataca a leitura da página.

## Divergências entre fontes

- Limites do itch.io: relatos de usuários se contradizem.
- Notícias dizem que os ports de console da Godot "ficaram gratuitos". O anúncio oficial fala em implantação em 2027, e o suporte a Switch ainda está em trabalho.
- Sobreposição da Steam em Electron: relatos ruins são de 2022 a 2024; há biblioteca nova, ainda experimental nesse ponto.

## Hipóteses a testar

1. Página de 2048 × 2900 é legível em 1080p e no Deck com as regras de letra e retícula.
2. A pior cena cabe em 512 MiB de texturas.
3. Página real ocupa cerca de 3 MiB com recortes.
4. Recortes não denunciam o erro ao jogador.
5. O MVP técnico custa de 37,5 a 69 semanas-pessoa, sem arte nem roteiro.
6. O dicionário do pedido livre acerta ao menos 80% das frases de um segundo grupo de jogadores.

## Dúvidas

- Experiência de quem vai programar, que pode inverter a escolha da engine.
- Japonês como idioma de lançamento.
- Se os vales saem do MVP, o Caso C e a promessa de A1b precisam de redesenho.
- Se uma ideia digitada de nível 2 pode ser publicada, e com que custo e valor.
- Se sal na lente, prescrito, também derruba a confiança de Ibuki: o GDD dá só −1, mas lacuna é o ponto de honra.
- Acesso a Steam Deck físico.

## Fontes

Acesso em 2026-12-29. "Página" indica conteúdo lido diretamente, ainda que em parte; "resultado de busca" indica somente o resumo do buscador.

| ID | Título | URL | Profundidade |
|---|---|---|---|
| T-01 | Godot, versões publicadas | https://raw.githubusercontent.com/godotengine/godot-website/master/_data/versions.yml | página |
| T-02 | Godot, tags do repositório | https://github.com/godotengine/godot (via `git ls-remote --tags`) | página |
| T-03 | Godot, política de versões | https://raw.githubusercontent.com/godotengine/godot-docs/stable/about/release_policy.rst | página |
| T-04 | Godot, licença | https://raw.githubusercontent.com/godotengine/godot/master/LICENSE.txt | página |
| T-05 | Godot, importação de imagens | https://raw.githubusercontent.com/godotengine/godot-docs/stable/tutorials/assets_pipeline/importing_images.rst | página |
| T-06 | Godot, texture streaming | https://raw.githubusercontent.com/godotengine/godot-docs/stable/tutorials/rendering/texture_streaming.rst | página |
| T-07 | Godot, exportação para web | https://raw.githubusercontent.com/godotengine/godot-docs/stable/tutorials/export/exporting_for_web.rst | página |
| T-08 | Godot, AccessibilityServer, Control e lista de recursos | https://raw.githubusercontent.com/godotengine/godot-docs/stable/classes/class_accessibilityserver.rst ; https://raw.githubusercontent.com/godotengine/godot-docs/stable/classes/class_control.rst ; https://raw.githubusercontent.com/godotengine/godot-docs/stable/about/list_of_features.rst | página |
| T-09 | Godot, TextLine, Label e RichTextLabel (pesquisa de termos na referência) | https://raw.githubusercontent.com/godotengine/godot-docs/stable/classes/class_textline.rst ; https://raw.githubusercontent.com/godotengine/godot-docs/stable/classes/class_label.rst ; https://raw.githubusercontent.com/godotengine/godot-docs/stable/classes/class_richtextlabel.rst | página |
| T-10 | Godot Foundation receives donation of console porting technology from W4 Games | https://raw.githubusercontent.com/godotengine/godot-website/master/collections/_article/godot-foundation-receives-donation-of-console-porting-technology-from-w4-games.md | página |
| T-11 | Godot, Console Support | https://raw.githubusercontent.com/godotengine/godot-website/master/pages/consoles.html | página |
| T-12 | Godot, localização com gettext | https://raw.githubusercontent.com/godotengine/godot-docs/stable/tutorials/i18n/localization_using_gettext.rst | página |
| T-13 | Godot, linha de comando | https://raw.githubusercontent.com/godotengine/godot-docs/stable/tutorials/editor/command_line_tutorial.rst | página |
| T-14 | Godot, carga em segundo plano | https://raw.githubusercontent.com/godotengine/godot-docs/stable/tutorials/io/background_loading.rst | página |
| T-15 | Godot, exportação para iOS | https://raw.githubusercontent.com/godotengine/godot-docs/stable/tutorials/export/exporting_for_ios.rst | página |
| T-16 | Unity, mudanças de planos e preços | https://unity.com/products/pricing-updates ; https://unity.com/products ; https://unity.com/cn/products/pricing-updates | resultado de busca |
| T-17 | Unity Pro e desenvolvimento para console | https://unity.com/products/unity-pro ; https://support.unity.com/hc/en-us/articles/49975408236948-Are-there-discounts-or-trial-extensions-for-Unity-Pro-console-development | resultado de busca |
| T-18 | Unity, módulo de acessibilidade | https://docs.unity.com/en-us/engine/6000.6/manual/accessibility/module-intro.md ; https://discussions.unity.com/t/native-desktop-screen-reader-support-now-available-in-unity-6-3/1681788 | resultado de busca |
| T-19 | Ren'Py, licença | https://raw.githubusercontent.com/renpy/renpy/master/sphinx/source/license.rst | página |
| T-20 | Ren'Py, changelog, construção de distribuições e tags | https://raw.githubusercontent.com/renpy/renpy/master/sphinx/source/changelog.rst ; https://raw.githubusercontent.com/renpy/renpy/master/sphinx/source/build.rst ; https://github.com/renpy/renpy (via `git ls-remote --tags`) | página |
| T-21 | Ren'Py, web | https://raw.githubusercontent.com/renpy/renpy/master/sphinx/source/web.rst | página |
| T-22 | Ren'Py, leitura em voz | https://raw.githubusercontent.com/renpy/renpy/master/sphinx/source/self_voicing.rst | página |
| T-23 | Ren'Py, texto vertical e ruby | https://raw.githubusercontent.com/renpy/renpy/master/sphinx/source/text.rst | página |
| T-24 | Ren'Py, iOS | https://raw.githubusercontent.com/renpy/renpy/master/sphinx/source/ios.rst | página |
| T-25 | Ports de Ren'Py para Switch | https://github.com/uyjulian/renpy-switch/blob/master/README.md | resultado de busca |
| T-26 | Electron e TypeScript no npm | https://registry.npmjs.org/electron ; https://registry.npmjs.org/typescript | página |
| T-27 | Electron, README | https://raw.githubusercontent.com/electron/electron/main/README.md | página |
| T-28 | steamworks.js no npm | https://registry.npmjs.org/steamworks.js | página |
| T-29 | Relatos de sobreposição e Deck com Electron | https://github.com/ceifa/steamworks.js/issues ; https://steamcommunity.com/app/1675200/discussions/1/4826187053916237100 | resultado de busca |
| T-30 | Tauri, README | https://raw.githubusercontent.com/tauri-apps/tauri/HEAD/README.md | página |
| T-31 | MDN, writing-mode | https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/css/reference/properties/writing-mode/index.md | página |
| T-32 | MDN, elemento ruby | https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/html/reference/elements/ruby/index.md | página |
| T-33 | Defold, licença, introdução e tags | https://raw.githubusercontent.com/defold/defold/HEAD/LICENSE.txt ; https://raw.githubusercontent.com/defold/doc/master/docs/en/manuals/introduction.md | página |
| T-34 | ink, README e licença | https://raw.githubusercontent.com/inkle/ink/master/README.md ; https://raw.githubusercontent.com/inkle/ink/master/LICENSE.txt | página |
| T-35 | godot-ink, README | https://raw.githubusercontent.com/paulloz/godot-ink/main/README.md | página |
| T-36 | inkgd, README | https://raw.githubusercontent.com/ephread/inkgd/HEAD/README.md | página |
| T-37 | Yarn Spinner, README e licença do núcleo | https://raw.githubusercontent.com/YarnSpinnerTool/YarnSpinner/main/README.md ; https://raw.githubusercontent.com/YarnSpinnerTool/YarnSpinner/main/LICENSE.md | página |
| T-38 | Yarn Spinner para Godot (C#) | https://raw.githubusercontent.com/YarnSpinnerTool/YarnSpinner-Godot/HEAD/README.md | página |
| T-39 | Yarn Spinner para Godot (GDScript), README e licença YSPL | https://raw.githubusercontent.com/YarnSpinnerTool/YarnSpinner-Godot-GDScript/HEAD/README.md ; https://raw.githubusercontent.com/YarnSpinnerTool/YarnSpinner-Godot-GDScript/HEAD/LICENSE.md | página |
| T-40 | Dialogue Manager, README e licença | https://raw.githubusercontent.com/nathanhoad/godot_dialogue_manager/main/README.md ; https://raw.githubusercontent.com/nathanhoad/godot_dialogue_manager/main/LICENSE | página |
| T-41 | GUT, README | https://raw.githubusercontent.com/bitwes/Gut/main/README.md | página |
| T-42 | gdUnit4, README e tags | https://raw.githubusercontent.com/godot-gdunit-labs/gdUnit4/HEAD/README.md | página |
| T-43 | GodotSteam, aviso de mudança para o Codeberg | https://github.com/GodotSteam/GodotSteam (via `git clone`) | página |
| T-45 | Steamworks, compatibilidade com Steam Deck | https://partner.steamgames.com/doc/steamdeck/compat | resultado de busca |
| T-46 | Steamworks, taxa por produto | https://partner.steamgames.com/doc/gettingstarted/appfee ; https://store.steampowered.com/sub/163632 | resultado de busca |
| T-47 | Steamworks, Steam Cloud | https://partner.steamgames.com/doc/features/cloud | resultado de busca |
| T-48 | itch.io, limites para HTML5 (relatos no fórum) | https://itch.io/docs/creators/html5 ; https://itch.io/t/1257250/need-more-files-for-html5-upload | resultado de busca |
| T-49 | Xbox Accessibility Guidelines 101 e 102 | https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102 | resultado de busca |
| T-50 | Steam, formulário de IA em 2026 | https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/ | resultado de busca |
| T-51 | Clip Studio, manuscrito de mangá | https://tips.clip-studio.com/en-us/articles/733 ; https://assets.clip-studio.com/en-us/detail?id=2045526 | resultado de busca |
| T-52 | PixiJS no npm | https://registry.npmjs.org/pixi.js | página |
| T-53 | inkjs no npm | https://registry.npmjs.org/inkjs | página |
| T-54 | jsonschema no PyPI | https://pypi.org/pypi/jsonschema/json | página |
| T-55 | Godot, salvamento | https://raw.githubusercontent.com/godotengine/godot-docs/stable/tutorials/io/saving_games.rst | página |
| T-56 | steamworks-ffi-node no npm | https://registry.npmjs.org/steamworks-ffi-node | página |

O ID T-44 não foi usado.
