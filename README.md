# Site MMA Nordeste Jiu-Jitsu · Sensei Marcos Alemão

Site em [Astro](https://astro.build), publicado no GitHub Pages a cada push na `main`.

## Editar os dados (WhatsApp, Instagram, endereço, horários)

Edite `src/data/site.json`. Dá para fazer pela própria página do GitHub (ícone de lápis).

## Adicionar um evento novo

1. Reduza as fotos (o repositório não pode passar de 1 GB):
   ```
   npm run fotos -- "C:/caminho/das/fotos" 2027-03-nome-do-evento
   ```
   Isso cria `src/assets/eventos/2027-03-nome-do-evento/` com as fotos já reduzidas.
   Sem o computador, também dá para reduzir as fotos em https://squoosh.app (lado maior de 2000 px)
   e enviá-las pelo GitHub para uma pasta nova em `src/assets/eventos/`.
2. Opcional: crie `titulo.txt` dentro da pasta com o nome bonito (ex.: `Copa Nordeste 2027`).
   Sem esse arquivo, o título é gerado a partir do nome da pasta.
3. Faça commit e push. O site se atualiza sozinho em 1 ou 2 minutos.

O nome da pasta precisa começar com `AAAA-MM-`, porque é ele que ordena os eventos e mostra a data.

## Rodar no computador

```
npm install
npm run dev
```
