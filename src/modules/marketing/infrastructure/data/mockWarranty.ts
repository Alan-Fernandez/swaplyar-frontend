import { Aumeno, Caida, Transacciones } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

interface linkType {
  name: string;
  link: string;
}

interface textWarrantyType {
  text: string;
  links?: linkType[] | linkType;
}

export const TextWarranty = [
  {
    text: 'En SwaplyAr, entendemos que tu tranquilidad es el pilar fundamental de cada operación. Por eso, hemos diseñado un ecosistema financiero blindado donde la transparencia y la seguridad no son solo promesas, sino garantías tangibles. Nos comprometemos a que cada cambio de divisas se ejecute bajo los más altos estándares de protección de datos y eficiencia operativa. Con nuestra Garantía de Satisfacción Total, tenés el respaldo de un equipo de expertos que supervisa cada movimiento, asegurando que tus activos se manejen con el cuidado y la precisión que merecen. ¡Elegí una experiencia financiera sin preocupaciones, respaldada por la tecnología más confiable del mercado!',
  },
  {
    title: 'Ventajas Exclusivas al Elegir SwaplyAr para tus Transacciones',
    text: 'En SwaplyAr, no solo garantizamos seguridad total y atención personalizada en cada transacción, sino que también ofrecemos Beneficios Adicionales. A nuestros usuarios registrados les brindamos promociones exclusivas y cubrimos las comisiones por ti. Mientras que otros servicios aplican comisiones del 5.6% + $0.30 USD en PayPal, nosotros absorbemos esos costos para ofrecerte el mejor valor. Además, trabajamos con múltiples billeteras virtuales como Payoneer, Wise, Pix, USDT para brindarte aún más opciones y flexibilidad.',
  },
];

export const cardsData = [
  {
    src: Transacciones,
    alt: 'Transacciones directas sin intermediarios - Seguridad SwaplyAr',
    title: 'Transacciones',
    backTitle: 'Directas y Seguras',
    backText:
      'Asegurá que el dinero se mueva directamente de SwaplyAr al usuario, sin intermediarios, ofreciendo mayor rapidez y seguridad en cada transacción.',
  },
  {
    src: Aumeno,
    alt: 'Protección ante aumento de cotización - Garantía de Cambio',
    title: 'Aumento',
    backTitle: 'Aumento en la cotización',
    backText:
      'Al confirmar tu pago, fijamos la cotización. Si no recibís el dinero en 8 horas y hay aumento, ajustamos tu tasa.',
  },
  {
    src: Caida,
    alt: 'Blindaje contra caída de cotización - Estabilidad Financiera',
    title: 'Caída',
    backTitle: 'Caída en la cotización',
    backText:
      'Confirmá tu pago, bloqueamos la cotización inicial. Si la cotización cae y no has recibido el dinero en 5 horas, mantenemos fijo el valor original.',
  },
];
