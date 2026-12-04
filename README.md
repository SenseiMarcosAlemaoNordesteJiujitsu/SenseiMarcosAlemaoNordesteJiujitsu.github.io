# Site MMA Nordeste Jiu-Jitsu · Sensei Marcos Alemão

## Funcionalidades

- Página inicial com apresentação da equipe, história do Sensei, pilares, horários dos treinos e passo a passo para a aula experimental.
- Contato direto pelo WhatsApp (mensagem pronta), Instagram e rota no Google Maps até o local de treino.
- Galeria de eventos: cada evento tem sua página com fotos otimizadas e visualizador de foto ampliada.
- Dados do site (contatos, endereço, horários) editáveis em um único arquivo, sem mexer no código.
- Página 404 personalizada.

## Tecnologias

- [Astro](https://astro.build) (site estático) com TypeScript.
- `sharp` para otimizar imagens (no build e no script `npm run fotos`).
- Fontes Inter e Bebas Neue via Fontsource.
- GitHub Actions + GitHub Pages para publicação automática a cada push na `main`.

## Arquitetura

```
src/
  data/site.json        Dados editáveis: WhatsApp, Instagram, endereço, treinos
  lib/contato.ts        Link do WhatsApp, telefone formatado, link de rota
  lib/eventos.ts        Lê as pastas de eventos e monta a lista (mais recente primeiro)
  assets/eventos/       Uma pasta por evento, no formato AAAA-MM-nome (titulo.txt opcional)
  assets/marca/         Logo e fotos da equipe
  layouts/Base.astro    Layout comum (cabeçalho, rodapé, SEO)
  components/           Componentes reutilizáveis (ícones)
  pages/                index, eventos/index, eventos/[slug], 404
  styles/global.css     Estilos globais
scripts/otimizar-fotos.mjs   Reduz fotos e as copia para uma nova pasta de evento
.github/workflows/deploy.yml Build e deploy no GitHub Pages
```

Os eventos não têm cadastro: cada pasta em `src/assets/eventos/` vira uma página em `/eventos/<pasta>`, com data e título tirados do nome da pasta.
