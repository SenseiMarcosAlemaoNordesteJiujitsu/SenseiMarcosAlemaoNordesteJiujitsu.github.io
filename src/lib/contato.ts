import site from '../data/site.json';

export const zap = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.mensagemWhatsapp)}`;
// 5571991112131 -> (71) 99111-2131
export const telefone = site.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
export const comoChegar = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapaBusca)}`;

export const diasDaSemana = [
  ['dom', 'Dom'], ['seg', 'Seg'], ['ter', 'Ter'], ['qua', 'Qua'], ['qui', 'Qui'], ['sex', 'Sex'], ['sab', 'Sáb'],
] as const;
