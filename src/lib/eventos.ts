import type { ImageMetadata } from 'astro';

// Cada pasta em src/assets/eventos/ vira um evento. Nome da pasta: AAAA-MM-nome-do-evento.
const arquivos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/eventos/*/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

// Opcional: titulo.txt dentro da pasta, para escrever o nome com acentos.
const titulos = import.meta.glob<string>('/src/assets/eventos/*/titulo.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export interface Evento {
  slug: string;
  titulo: string;
  data: string; // "dezembro de 2026"
  fotos: ImageMetadata[];
}

const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export function tituloDaPasta(slug: string) {
  const [, ano, mes, resto] = slug.match(/^(\d{4})-(\d{2})-(.+)$/) ?? [, '', '', slug];
  const texto = resto.replace(/-/g, ' ');
  return {
    titulo: texto.charAt(0).toUpperCase() + texto.slice(1),
    data: ano ? `${meses[Number(mes) - 1] ?? ''} de ${ano}` : '',
  };
}

export function listarEventos(): Evento[] {
  const porPasta = new Map<string, ImageMetadata[]>();
  for (const [caminho, mod] of Object.entries(arquivos).sort(([a], [b]) => a.localeCompare(b))) {
    const slug = caminho.split('/').at(-2)!;
    porPasta.set(slug, [...(porPasta.get(slug) ?? []), mod.default]);
  }
  return [...porPasta]
    .map(([slug, fotos]) => {
      const { titulo, data } = tituloDaPasta(slug);
      return { slug, fotos, data, titulo: titulos[`/src/assets/eventos/${slug}/titulo.txt`]?.trim() || titulo };
    })
    .sort((a, b) => b.slug.localeCompare(a.slug)); // mais recente primeiro
}
