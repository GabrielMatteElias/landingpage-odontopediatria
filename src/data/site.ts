export const site = {
  brand: 'Mariana Azevedo Odontopediatria',
  professional: 'Dra. Mariana Azevedo',
  whatsapp: '5551999990000',
  whatsappMessage: 'Olá! Gostaria de agendar a primeira consulta da minha criança.',
  instagram: 'https://instagram.com/marianaazevedo.odontopediatria',
  maps: 'https://www.google.com/maps/search/?api=1&query=Rua+Pedro+Ivo+333+Bela+Vista+Porto+Alegre+RS',
  address: 'Rua Pedro Ivo, 333 · Bela Vista',
  city: 'Porto Alegre · RS',
  hours: 'Segunda a sexta, das 9h às 18h',
  seo: { title: 'Dra. Mariana Azevedo | Odontopediatra em Porto Alegre', description: 'Odontopediatria em Bela Vista, Porto Alegre. Um atendimento respeitoso e acolhedor para a primeira experiência do seu filho no dentista.' },
  services: ['Primeira consulta', 'Prevenção', 'Acompanhamento odontológico infantil', 'Orientação para pais', 'Avaliação do desenvolvimento da dentição', 'Acompanhamento de hábitos orais'],
  testimonials: [
    ['“Minha filha foi recebida no tempo dela. Saímos da primeira consulta muito mais tranquilos.”', 'Camila, mãe da Helena'],
    ['“A Dra. Mariana explica tudo de um jeito simples, inclusive para nós, pais. Fez toda a diferença.”', 'Rafael, pai do Theo'],
    ['“Meu filho chegou inseguro e foi embora contando sobre a cadeira. Foi uma experiência muito leve.”', 'Juliana, mãe do Pedro']
  ]
};
export const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
