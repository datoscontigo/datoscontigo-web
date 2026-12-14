// Textos del prototipo de abril 2026 (es/pt/en). Base para la versión multilingüe del sitio.
// Hoy el sitio solo usa español; este diccionario queda listo para rutas /pt y /en.
export const i18n = {
  es: {
    nav: { home: "Inicio", plans: "Destinos", how: "Cómo funciona", faq: "FAQ" },
    hero: {
      title: "Tus datos, contigo\na donde vayas",
      subtitle: "Datos móviles instantáneos para tu viaje. Sin chip físico. Sin roaming. Actívalos antes de salir.",
      cta: "Elige tu destino",
      badge: "200+ destinos · 4G/LTE · Activación instantánea",
    },
    destinations: {
      title: "¿A dónde viajas?",
      subtitle: "Selecciona tu destino y llévate tus datos",
    },
    packages: {
      title: "Datos para", gb: "GB", days: "días", unlimited: "Ilimitado",
      throttle: "luego a", buy: "Comprar", back: "← Cambiar destino",
      hotspot: "Hotspot incluido", activation: "Se activa al primer uso",
      popular: "Popular", bestValue: "Mejor valor",
    },
    how: {
      title: "Así de fácil",
      steps: [
        { n: "01", title: "Elige tu destino", desc: "Selecciona el país y el plan de datos que necesitas para tu viaje." },
        { n: "02", title: "Paga seguro", desc: "Tarjeta de crédito/débito o criptomonedas. Pago en USD, sin sorpresas." },
        { n: "03", title: "Recibe tu QR", desc: "Al instante en tu correo. Puedes instalarlo antes de viajar." },
        { n: "04", title: "Aterriza conectado", desc: "Enciende datos móviles al llegar y navega desde el primer segundo." },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Qué es una eSIM y cómo funciona?", a: "Una eSIM es una tarjeta SIM digital integrada en tu teléfono. En lugar de un chip físico, se instala escaneando un código QR que te enviamos por correo. Tu línea local sigue funcionando." },
        { q: "¿Cómo sé si mi teléfono es compatible?", a: "La mayoría de los iPhone desde el XS/XR, Samsung Galaxy S20+, Google Pixel 3+ y Huawei P40+ son compatibles. Tu teléfono debe estar desbloqueado (libre de operador)." },
        { q: "¿Puedo compartir datos por hotspot?", a: "Sí. Todos nuestros planes incluyen hotspot/tethering sin costo adicional." },
        { q: "¿Cuándo se activan los datos?", a: "Los datos se activan cuando enciendes la conexión celular de la eSIM en el país de destino. Puedes instalar la eSIM antes de viajar." },
        { q: "¿Qué métodos de pago aceptan?", a: "Tarjetas de crédito y débito internacionales (Visa, Mastercard, Amex) vía Stripe, y criptomonedas." },
        { q: "¿Puedo recargar si se me acaban los datos?", a: "Sí. Puedes comprar un plan adicional (top-up) para la misma eSIM sin necesidad de instalar una nueva." },
      ],
    },
    checkout: {
      title: "Finalizar compra", email: "Correo electrónico",
      emailPlaceholder: "tu@correo.com", method: "Método de pago",
      stripe: "Tarjeta (Stripe)", crypto: "Criptomonedas",
      summary: "Resumen", country: "Destino", plan: "Plan", total: "Total",
      pay: "Pagar", processing: "Procesando...", success: "¡Compra exitosa!",
      successMsg: "Revisa tu correo. Recibirás el QR de activación en los próximos minutos.",
      back: "← Volver a planes",
      disclaimer: "Datos Contigo es una marca comercial de AseguraPro LLC. Servicio de conectividad digital.",
    },
    footer: {
      tagline: "Tus datos, contigo a donde vayas",
      legal: "AseguraPro LLC — Todos los derechos reservados",
      links: { terms: "Términos", privacy: "Privacidad", contact: "Contacto" },
    },
    langLabel: "ES",
  },
  pt: {
    nav: { home: "Início", plans: "Destinos", how: "Como funciona", faq: "FAQ" },
    hero: {
      title: "Seus dados, com você\npara onde for",
      subtitle: "Dados móveis instantâneos para sua viagem. Sem chip físico. Sem roaming. Ative antes de sair.",
      cta: "Escolha seu destino",
      badge: "200+ destinos · 4G/LTE · Ativação instantânea",
    },
    destinations: {
      title: "Para onde você viaja?",
      subtitle: "Selecione seu destino e leve seus dados",
    },
    packages: {
      title: "Dados para", gb: "GB", days: "dias", unlimited: "Ilimitado",
      throttle: "após", buy: "Comprar", back: "← Mudar destino",
      hotspot: "Hotspot incluído", activation: "Ativa no primeiro uso",
      popular: "Popular", bestValue: "Melhor valor",
    },
    how: {
      title: "Simples assim",
      steps: [
        { n: "01", title: "Escolha seu destino", desc: "Selecione o país e o plano de dados para sua viagem." },
        { n: "02", title: "Pague com segurança", desc: "Cartão de crédito/débito ou cripto. Em USD, sem surpresas." },
        { n: "03", title: "Receba seu QR", desc: "Instantaneamente no seu e-mail. Instale antes de viajar." },
        { n: "04", title: "Chegue conectado", desc: "Ligue os dados móveis ao chegar e navegue desde o primeiro segundo." },
      ],
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        { q: "O que é uma eSIM e como funciona?", a: "Uma eSIM é um cartão SIM digital integrado ao seu telefone. Instala-se escaneando um QR code. Sua linha local continua funcionando." },
        { q: "Meu telefone é compatível?", a: "A maioria dos iPhone desde o XS/XR, Samsung Galaxy S20+, Google Pixel 3+ e Huawei P40+ são compatíveis. Deve estar desbloqueado." },
        { q: "Posso usar hotspot?", a: "Sim. Todos os planos incluem hotspot/tethering sem custo adicional." },
        { q: "Quando os dados são ativados?", a: "Quando você liga a conexão celular da eSIM no país de destino. Pode instalar antes de viajar." },
        { q: "Quais métodos de pagamento?", a: "Cartões internacionais (Visa, Mastercard, Amex) via Stripe e criptomoedas." },
        { q: "Posso recarregar?", a: "Sim. Você pode comprar um plano adicional (top-up) para a mesma eSIM." },
      ],
    },
    checkout: {
      title: "Finalizar compra", email: "E-mail",
      emailPlaceholder: "seu@email.com", method: "Método de pagamento",
      stripe: "Cartão (Stripe)", crypto: "Criptomoedas",
      summary: "Resumo", country: "Destino", plan: "Plano", total: "Total",
      pay: "Pagar", processing: "Processando...", success: "Compra realizada!",
      successMsg: "Verifique seu e-mail. Você receberá o QR de ativação em minutos.",
      back: "← Voltar aos planos",
      disclaimer: "Dados Contigo é marca comercial da AseguraPro LLC. Serviço de conectividade digital.",
    },
    footer: {
      tagline: "Seus dados, com você para onde for",
      legal: "AseguraPro LLC — Todos os direitos reservados",
      links: { terms: "Termos", privacy: "Privacidade", contact: "Contato" },
    },
    langLabel: "PT",
  },
  en: {
    nav: { home: "Home", plans: "Destinations", how: "How it works", faq: "FAQ" },
    hero: {
      title: "Your data, with you\nwherever you go",
      subtitle: "Instant mobile data for your trip. No physical SIM. No roaming fees. Activate before you leave.",
      cta: "Choose your destination",
      badge: "200+ destinations · 4G/LTE · Instant activation",
    },
    destinations: {
      title: "Where are you traveling?",
      subtitle: "Pick your destination and take your data with you",
    },
    packages: {
      title: "Data for", gb: "GB", days: "days", unlimited: "Unlimited",
      throttle: "then", buy: "Buy now", back: "← Change destination",
      hotspot: "Hotspot included", activation: "Activates on first use",
      popular: "Popular", bestValue: "Best value",
    },
    how: {
      title: "It's that easy",
      steps: [
        { n: "01", title: "Pick your destination", desc: "Choose the country and data plan for your trip." },
        { n: "02", title: "Pay securely", desc: "Credit/debit card or crypto. USD pricing, no surprises." },
        { n: "03", title: "Get your QR", desc: "Instantly by email. Install it before you travel." },
        { n: "04", title: "Land connected", desc: "Turn on mobile data when you arrive and browse from second one." },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "What is an eSIM and how does it work?", a: "An eSIM is a digital SIM built into your phone. Instead of a physical chip, you install it by scanning a QR code we email you. Your local line keeps working." },
        { q: "Is my phone compatible?", a: "Most iPhones from XS/XR, Samsung Galaxy S20+, Google Pixel 3+, and Huawei P40+ are compatible. Your phone must be carrier-unlocked." },
        { q: "Can I use hotspot?", a: "Yes. All plans include hotspot/tethering at no extra cost." },
        { q: "When does the data activate?", a: "When you turn on the eSIM's cellular connection in the destination country. You can install it before traveling." },
        { q: "What payment methods?", a: "International credit/debit cards (Visa, Mastercard, Amex) via Stripe and cryptocurrency." },
        { q: "Can I top up?", a: "Yes. You can buy an additional plan for the same eSIM without installing a new one." },
      ],
    },
    checkout: {
      title: "Checkout", email: "Email address",
      emailPlaceholder: "you@email.com", method: "Payment method",
      stripe: "Card (Stripe)", crypto: "Cryptocurrency",
      summary: "Summary", country: "Destination", plan: "Plan", total: "Total",
      pay: "Pay", processing: "Processing...", success: "Purchase successful!",
      successMsg: "Check your email. You'll receive the activation QR code within minutes.",
      back: "← Back to plans",
      disclaimer: "Datos Contigo is a trademark of AseguraPro LLC. Digital connectivity service.",
    },
    footer: {
      tagline: "Your data, with you wherever you go",
      legal: "AseguraPro LLC — All rights reserved",
      links: { terms: "Terms", privacy: "Privacy", contact: "Contact" },
    },
    langLabel: "EN",
  },
};

export type Lang = keyof typeof i18n;
