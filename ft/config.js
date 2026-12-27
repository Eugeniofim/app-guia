/* Identidade deste app: o UNICO lugar que sabe qual banco usar e de quem
   e o app. cloud.js, auth.js, store.js e app.js leem daqui.

   FT TRAVEL & EXPERIENCES — Roberto Rivelino (Freddy Turismo, Londres).
   16/11/2026: o site novo dele, na base do app da Yalla (site + painel
   identicos), com a marca FT. Ingles como lingua principal, depois
   portugues e italiano. Inglaterra, Escocia e Europa.

   Vazio em supabaseUrl = prototipo (tudo so no aparelho). Na entrega: a
   sala "ft" no banco da Ti Artes e a chave publicavel aqui. */
var APP_CONFIG = {
  /* VALENDO: o app mora no banco da Ti Artes, numa sala só dele (schema "ft" —
     LIGAR-FT.sql). A chave é a publicável: quem protege os dados é a regra de
     acesso (RLS) da sala. */
  supabaseUrl: 'https://uopfqlogjzuqpabptxkb.supabase.co',
  supabaseKey: 'sb_publishable_VKIdd2RNpMf3e4IEDprxJw_TOKPIHT2',
  sala: 'ft',

  /* true = o app começa limpo (sem clientes, reservas e equipe de exemplo):
     só os passeios, os preços e os pontos de encontro dele continuam. */
  semExemplos: true,

  /* a moeda do negócio: tudo que é valor aparece nela.
     28/10/2026, pedido dele: "deixar tudo em dólares, somente dólares" (era
     AED; os passeios no ar já estavam todos em USD e ainda não há reserva). */
  moeda: 'GBP',

  /* os dois lados do caixa dela: a plataforma no Brasil (Pix e cartão em
     12x) e a conta em Dubai. As chaves internas ficam as mesmas do app-base. */
  lados: { brasil: 'Brasil', europa: 'Reino Unido' },

  /* Cofre (repositorio guia-cofre, no Supabase do Eugenio): o assistente
     "ao vivo" usa o Claude de verdade por ali, com limite por dia, sem a
     Milla colar chave nenhuma. Na entrega, troca pela chave dela. */
  /* 17/11/2026: a FT é SÓ site + app de gestão — sem o assistente de IA (o
     Roberto não pediu). Sem cofre, o app não chama a IA; assistente:false
     esconde o botão, a gaveta e as dicas dele (ft-site.js). */
  cofre: '',
  clienteCofre: 'ft',
  assistente: false,
  assistenteIncluido: true,
  /* ela contratou o atendimento automático: a aba Atendimento aparece no menu */
  atendimento: false,
  /* enquanto o Instagram DELA não é ligado, o cartão mostra o robô de
     demonstração da Ti Artes, para ela ver funcionando de verdade */
  agenteInstagram: 'estudio_ti_artes',
  agenteWhatsapp: '', /* vazio = botão escondido. Pôr o número quando o chip chegar */

  /* as línguas do lado do cliente (pedido dela: português, inglês, espanhol) */
  linguas: ['en', 'pt', 'es', 'it'],
  /* 27/12/2026: o site não mostra preço — tudo "sob consulta" (o painel continua com os valores) */
  semPrecos: true,

  guia: {
    nome: 'Roberto',
    negocio: 'FT Travel & Experiences',
    cidade: 'London, United Kingdom',
    whats: '+447413581875',
    whatsNome: 'UK',
    insta: 'freddyturismolondon',
    email: 'contato@freddyturismo.com',
    /* a marca FT (desenhada pela Ti Artes, 16/11/2026): monograma dourado
       para fundo escuro e verde-escuro para fundo claro */
    logo:       'arte/ft-mark.png',
    logoEscuro: 'arte/ft-mark-escura.png',
    logoCompleto: 'arte/ft-logo.png',
    logoCompletoEscuro: 'arte/ft-logo-escura.png',
    logoHorizontal:       'arte/ft-horizontal.png',
    logoHorizontalEscuro: 'arte/ft-horizontal-escura.png',
    badge: 'Chauffeur · Concierge · Private Tours',
    prefixo: 'FT',                 /* codigo da reserva: FT-4821 */
    tipos: {
      walk: { pt: 'Experiência', en: 'Experience', it: 'Esperienza' },
      day:  { pt: 'Roteiro', en: 'Journey', it: 'Itinerario' },
    },
    regioes: [
      ['londres',   'Londres',        'London'],
      ['inglaterra','Inglaterra',     'England'],
      ['escocia',   'Escócia',        'Scotland'],
      ['europa',    'Europa',         'Europe'],
    ],
  },
};
