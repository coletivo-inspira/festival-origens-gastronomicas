# Como cadastrar uma nova edição (o site muda sozinho)

O site decide o que mostrar **pela data**, lendo os arquivos de `src/data/editions/`:

| Situação | O que o site mostra |
|---|---|
| Existe edição que ainda não começou | Topo "Próxima edição" com contagem regressiva, local, "Ir para o local". Mostra programação, expositores, hotel etc. **se você preencheu**; senão, "Mais informações em breve" + cadastro |
| Edição acontecendo (entre `start` e `end`) | "Acontecendo agora" + o que está rolando |
| Nenhuma edição futura | Site institucional: "Obrigado", sobre, retrospectiva da última edição, edições anteriores, FAQ e cadastro |

## Passo a passo
1. Copie `src/data/editions/_modelo.ts` para `src/data/editions/AAAA-MM-cidade.ts` (ex.: `2026-12-sete-lagoas.ts`).
2. Preencha. **Só `id`, `title`, `start`, `end` e `venue` são obrigatórios**; o resto aparece quando você preencher (programação, expositores, hotel, horários por dia, etc.).
3. `git add . && git commit -m "Nova edição" && git push`. O deploy roda sozinho.
4. O site também é reconstruído **todo dia às 03h** (GitHub Actions), então o HTML acompanha a data mesmo sem novo commit. No navegador a troca de fase acontece na hora, pelo relógio.

## Dicas
- Datas com fuso: `2026-12-12T12:00:00-03:00`.
- Horário de show no formato `'19h40'`. Atração principal: `headliner: true`.
- Edição antiga sem detalhes? Cadastre só o básico (nome, datas, local e uma frase em `summary`): ela entra na linha do tempo e ganha página em `/edicoes/<id>`.
- Fotos: `src/assets/media/edicoes/<id>/1.webp, 2.webp…` (a 1 é a capa do cartão; as outras vão para a galeria).
- Cartaz oficial (arte com a logo): `src/assets/media/banners/<id>.webp`. Vira a capa do cartão, o destaque da Home e da página da edição.
- Expositores: liste em `exhibitors` com o mesmo nome usado nas outras edições; a página /expositores junta todos sozinha e mostra em quantas edições cada um esteve.
- `theme` (etiqueta curta, ex.: 'Natal') e `instagram` (link do destaque da edição) são opcionais.
- O número de edições e a lista de cidades do site são calculados sozinhos; não precisa mexer em mais nada.
- Dados incertos: marque `verify: true` para lembrar de confirmar.
- Para ver como o site fica numa data qualquer (teste local de build):
  `PRERENDER_NOW=2026-12-12T15:00:00-03:00 npm run build` (Linux/Mac) ou, no PowerShell, `$env:PRERENDER_NOW='2026-12-12T15:00:00-03:00'; npm run build`.
