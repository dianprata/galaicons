import { c, contours, r } from '../../draw.mjs';
import { clipboardBack } from '../shared-shapes.mjs';
import { h } from '../studio-common.mjs';

// Use the closed Solid silhouette where Outline only defines a centerline.
// Rounded ends of adjustable strokes extend 0.9 units at the default weight.
// Retain the inset marks, including compound paths with even-odd cutouts.
function replaceFirst(paths, first) {
  return first + contours(paths).slice(1).join('');
}

function shopping(id, s, layers) {
  const { dark, darkStroke } = layers;
  if (id === 'shopping-bag' || id.startsWith('shopping-bag-') || id === 'product-search' || id === 'product-rating') {
    const handle = 'M8.25 6.35C8.25 1.3 15.75 1.3 15.75 6.35';
    const clasp = id === 'shopping-bag-lock' ? r(8, 12, 8, 6, 1.25) : dark;
    return { light: s[1], dark: clasp, darkStroke: replaceFirst(darkStroke, handle) };
  }
  if (id.startsWith('package-') && id !== 'package-open') {
    // The tape meets the upper edge, with the action centered below it.
    return { ...layers, light: s[0], dark: replaceFirst(dark, 'M9 2V7.5Q12 9.5 15 7.5V2Z') };
  }
  switch (id) {
    case 'shopping-basket':
      return { ...layers, dark: s[3], darkStroke: 'M6.5 9.25L10 2.96M17.5 9.25L14 2.96M9 13V17.75M15 13V17.75' };
    case 'store':
      return {
        light: 'M3.5 8.5H20.5V16.5Q20.5 21 16.5 21.5Q12 22 7.5 21.5Q3.5 21 3.5 16.5Z',
        dark: s[0] + 'M9.5 21.67V17.7a2.5 2.5 0 0 1 5 0v3.97Q12 21.83 9.5 21.67Z',
      };
    case 'store-online':
    case 'store-closed':
    case 'store-verified':
    case 'store-favorite':
    case 'store-pickup':
      return {
        light: 'M3.5 7H20.5V16.5Q20.5 21 16.5 21.5Q12 22.5 7.5 21.5Q3.5 21 3.5 16.5Z',
        dark: replaceFirst(dark, s[0]), darkStroke,
      };
    case 'cash-register':
      return {
        light: 'M2 14L4.5 10Q5.5 8.5 7 8.5H17Q18.5 8.5 19.5 10L22 14V18Q22 22 18 22H6Q2 22 2 18Z',
        dark: s[0] + s.slice(3, 6).join(''),
        darkStroke: 'M12 6.5V8.5M3.25 15Q12 16.5 20.75 15M10 19.25H14',
      };
    case 'product-compare':
      return { light: s[0] + s[1], darkStroke };
    case 'size-guide':
      return { light: s[0], dark: s.slice(1).join('') };
    case 'product-variants':
      return { light: s[1] + s[2], dark: s[0] + s[3] };
    case 'tag':
      return { light: s[0], dark: s[1] };
    case 'tag-percent':
      return { light: s[0], dark: s.slice(1, 4).join(''), darkStroke };
    case 'ticket':
    case 'coupon': {
      const x = id === 'ticket' ? 14 : 9;
      return { light: s[0], darkStroke: `M${x} 6V7.5M${x} 11.25V12.75M${x} 16.5V18` + (id === 'coupon' ? 'M12.5 12H15.5' : '') };
    }
    case 'gift':
      return {
        light: 'M3.6 10H20.4V17.5Q20.4 22 16 22H8Q3.6 22 3.6 17.5Z',
        dark: 'M4 11.85Q2 11.35 2 10Q2 7 4.75 7H5.95C2.35 2.65 8.85 -.45 12 4.5C15.15 -.45 21.65 2.65 18.05 7H19.25' +
          'Q22 7 22 10Q22 11.35 20 11.85Q12 14.2 4 11.85Z' + s[3] + s[4],
        darkStroke: 'M12 12V21.1',
      };
    case 'gift-card':
      return {
        light: 'M2 11.5Q2 7 6 7H18Q22 7 22 11.5V18Q22 22 18 22H6Q2 22 2 18Z',
        dark: s[0], darkStroke: 'M10 7.9V21.1M3.25 12.75Q12 14.5 20.75 12.75M14.5 18H18.5',
      };
    case 't-shirt':
      return { light: s[0], dark: 'M7.25 2.75C8 10 16 10 16.75 2.75Q12 4.25 7.25 2.75Z' };
    case 'hoodie':
      return {
        light: 'M7.5 6Q2 7.5 2 13V18Q2 19.75 3.5 19.75H6V20.5Q6 22 8.5 22H15.5Q18 22 18 20.5V19.75H20.5Q22 19.75 22 18V13Q22 7.5 16.5 6Z',
        dark: s[3], darkStroke: 'M6 18.85V12.5M18 18.85V12.5M10 11.5V13.25M14 11.5V13.25',
      };
    case 'dress':
      return { light: 'M8.75 10H15.25L20 19Q21 20.5 19 21Q12 23.5 5 21Q3 20.5 4 19Z', dark: s[0] };
    case 'sock':
      return {
        light: 'M4 5H15V12L18 13.75C24 17.5 19 25 13 21.75L6.5 17.5Q4 16 4 13Z',
        dark: 'M4 6V3.5Q4 2 5.5 2H13.5Q15 2 15 3.5V6ZM4 12Q10.5 12 10.5 20.115L6.5 17.5Q4 16 4 13Z',
      };
    case 'wristwatch':
      return {
        light: s[2],
        darkStroke: 'M7.75 6L8.25 3.5Q8.5 2.4 9.5 2.4H14.5Q15.5 2.4 15.75 3.5L16.25 6M7.75 18L8.25 20.5Q8.5 21.6 9.5 21.6H14.5Q15.5 21.6 15.75 20.5L16.25 18M12 8.75V12L14.5 13.75',
      };
    case 'perfume':
      return { light: s[0], dark: s[1] + s[2] };
    case 'package':
      return {
        light: 'M2.6 9Q2.6 6.7 4.75 5.6L10.25 2.8Q12 1.9 13.75 2.8L19.25 5.6Q21.4 6.7 21.4 9V15Q21.4 17.8 19 19L14 21.5Q12 22.5 10 21.5L5 19Q2.6 17.8 2.6 15Z',
        darkStroke: 'M4.2 7.1L10.1 9.9Q12 10.8 13.9 9.9L19.8 7.1M12 10.35V20.55M8.9 4.95L16.25 8.75',
      };
    case 'package-open':
      return {
        light: [s.slice(0, 4).join(''), 'M3.5 9L12 6L20.5 9V16.5Q20.5 18.5 18.5 19.5L13.5 21.625Q12 22.375 10.5 21.625L5.5 19.5Q3.5 18.5 3.5 16.5Z'],
        dark: 'M3.5 9L12 5L20.5 9L12 12Z', darkStroke: 'M12 11.5V21.1',
      };
    case 'truck':
      return {
        light: 'M2 15.5V8.4Q2 3.25 7 3.25H9.5Q14 3.25 14.5 7V18.5H4Q2 18.5 2 15.5Z',
        dark: s[2] + s[3],
        darkStroke: 'M14 18H15M14.5 7.9H17Q18.4 7.9 19 9L20.7 12.2Q21.1 13 21.1 14V16Q21.1 18 19 18M14.5 12.25Q17.5 13.5 20.65 12.25',
      };
    case 'truck-fast':
      return {
        light: 'M8 4H12Q16 4 16 8V17.5H6Q4 17.5 4 15L5 7Q5 4 8 4Z',
        dark: s[4] + s[5],
        darkStroke: 'M16 8.9Q19.5 8.9 20.5 11.5L21.6 13.5V16Q21.6 17.5 20 17.5M16 17.5H17M2.9 9H9.1M1.9 13H7.1',
      };
    case 'truck-route':
    case 'shipping-cost':
    case 'free-shipping': {
      // The cab and wheels touch. Keep their fills independent to avoid cutouts.
      const wheels = s.slice(-2).join('');
      const cab = 'M15 7H17.5Q19.5 7 20.5 9L22.25 13Q22.75 14.25 22.25 16.25H15Z';
      return {
        light: 'M2 7Q2 3 6 3H11Q15 3 15 7V18H2Z',
        dark: [wheels, cab + contours(dark).slice(3).join('')],
        darkStroke,
      };
    }
    case 'hand-truck':
      return {
        light: s[2], dark: s[1],
        darkStroke: 'M2.65 2.9H4Q5.5 2.9 6 5L8.25 15Q8.75 17.25 11 16.5L21.125 14M13.75 7.625L14.375 10.25',
      };
    case 'courier':
      return {
        light: ['M6 7H18V10C17 16.5 7 16.5 6 10Z', s[3]],
        dark: s[0], darkStroke: 'M5.4 7.5H20.6',
      };
    case 'delivery-scooter':
      return {
        light: s[0], dark: s[4] + s[6],
        lightStroke: 'M3.5 16.75Q3.5 10.75 8.75 10.75H11.5L12.75 16.5Q16.25 14.5 17.5 10',
        darkStroke: 'M18.5 16L16.5 5.5Q16.25 3.9 14.75 3.9H13',
      };
    case 'loading-dock':
      return { lightStroke: 'M3 21V7Q3 2.9 7 2.9H17Q21 2.9 21 7V21M3 7.5H21M1.9 21.1H22.1', dark: s[2] + s[3] };
    case 'doorstep-delivery':
      return { light: 'M3 21V6Q3 2 7 2H14Q18 2 18 6V21Z', dark: s[1] + s[2] + s[3] + s[4] };
  }
}

function business(id, s, layers) {
  if (id === 'briefcase' || id.startsWith('briefcase-')) {
    const handle = 'M8.5 6V5Q8.5 2.9 10.5 2.9H13.5Q15.5 2.9 15.5 5V6';
    return {
      light: id === 'briefcase' ? r(2, 5.6, 20, 15.8, 4.5) : s[2],
      dark: id === 'briefcase-search' ? s[3] + s[4] : layers.dark,
      darkStroke: replaceFirst(layers.darkStroke, handle),
    };
  }
  switch (id) {
    case 'kanban':
      return { light: s.slice(3).join(''), darkStroke: 'M2.9 3.275H6.1M10.4 3.275H13.6M17.9 3.275H21.1' };
    case 'gantt':
      return { light: s.slice(0, 3).join(''), darkStroke: 'M10.5 3.275V15M10.5 18.75V21.1' };
    case 'roadmap':
      return {
        dark: s[0] + s[2],
        lightStroke: 'M8 18.75H17.5C22.8 18.75 22.8 12 17.5 12H6.5C1.47 12 1.47 5.5 6.5 5.5H9',
      };
    case 'timesheet':
    case 'business-plan':
    case 'purchase-order':
      return { ...layers, light: clipboardBack };
    case 'target':
      return { light: s[0], dark: s[2] + s[3] };
    case 'stamp':
      return { ...layers, darkStroke: 'M4.4 21.225H19.6' };
    case 'employee-badge':
      return { ...layers, light: s[1] };
    case 'award':
      return { light: s[0], dark: s[1] + s[3] + s[4] };
    case 'necktie':
      return { light: s[1], dark: s[0] };
    case 'meeting-room':
      return { light: s[0] + s[1], dark: s[2], darkStroke: 'M5 18V21.1M19 18V21.1' };
    case 'calculator':
      return { ...layers, light: s[0], dark: s.slice(2).join('') };
    case 'percent':
      return { ...layers, light: s[0] + s[2] };
    case 'expense-claim':
      return { light: s[2], dark: s[0] + s[3] };
    case 'budget':
      return {
        light: 'M3.5 7.5Q3.5 4 7 4H17Q20.5 4 20.5 7.5V17Q20.5 22 15.5 22H8.5Q3.5 22 3.5 17Z',
        darkStroke: 'M8 2.65V6M16 2.65V6M8 9.5Q12 11 16 9.5M8 14.25H13.5M8 18H11',
      };
    case 'business-trip':
      return { ...layers, light: s[0], darkStroke: 'M8.5 7V5.5Q8.5 2.9 11 2.9H13Q15.5 2.9 15.5 5.5V7' };
    case 'invoice-edit':
      return { light: s[0], darkStroke: replaceFirst(layers.darkStroke, 'M8.5 6.25H15.5') };
    case 'invoice-reminder':
      return {
        light: s[0], dark: s[3],
        darkStroke: 'M8.5 6.25H15.5M8.25 14.75Q9.5 13.75 9.5 12.25C9.5 8.75 14.5 8.75 14.5 12.25Q14.5 13.75 15.75 14.75Q16.5 15.25 15.25 15.25H8.75Q7.5 15.25 8.25 14.75Z',
      };
  }
}

function finance(id, s, layers) {
  if (id === 'wallet' || id === 'wallets' || id.startsWith('wallet-')) {
    if (id === 'wallet-history') return { ...layers, light: s[1], darkStroke: c(12, 14.25, 4.25) + 'M12 13.125V14.25L13 14.75' };
    return { ...layers, light: s[1] };
  }
  switch (id) {
    case 'checkbook':
      return { light: s[0], darkStroke: 'M6 8.5H11M6 15Q9 9.5 9.5 13.5T12.5 14M16 14H18M16 8.5H18' };
    case 'qr-payment':
      return {
        light: s[0] + s[2] + s[4], dark: s[1] + s[3] + s[5],
        darkStroke: 'M13.5 17.625L16.36 20.5L21.925 14.675',
      };
    case 'cash-on-delivery':
      return {
        dark: s[4] + s[5], darkStroke: 'M3.5 7L12 11L20.5 7M7.5 4.5L16.25 9M12 11V12',
        light: 'M2.9 7L12 11L21.25 7V10A7 7 0 0 0 10.5 20L5.25 18Q2.9 17 2.9 15Z',
        lightStroke: 'M10.5 20L5.25 18Q2.9 17 2.9 15V9Q2.9 6.5 5 5.5L10 3.5Q12 2.85 14 3.5L19 5.5Q21.25 6.5 21.25 9V10',
      };
    case 'payment-request':
      return { light: s[0], dark: s[1] + s[2], darkStroke: 'M21.175 13.325L13.9 20.625H19.625M13.9 20.625V14.875' };
    case 'pay-later':
      return { light: s[0], dark: s.slice(1).join('') };
    case 'installments':
      return { light: s[0] + s[1] + s[2], dark: s[3] + s[4] };
    case 'cashback':
      return { light: s[0], dark: s[1], darkStroke: 'M20.5 8.25Q20 5 16 5H5M8 2.475L5 5L8 7.5' };
    case 'contactless':
      return { light: s[0], darkStroke: 'M6 9v4M13.5 8q2 2.5 0 5M16.5 5.75q4 4.75 0 9.5M19.5 3.35q5.2 7.15 0 14.3' };
    case 'payment-terminal':
      return { light: s[1], dark: s.slice(3).join(''), darkStroke: 'M8 5.75V2.65H16V5.75M8.5 9Q12 10.75 15.5 9' };
    case 'recurring-payment':
      return { light: s[0], darkStroke: 'M2.9 10A9.25 9.25 0 0 1 19 6L20 7V3M20 7H17M21.1 14A9.25 9.25 0 0 1 5 18L4 17V21M4 17H7' };
    case 'bank':
      return { light: s[0], darkStroke: 'M6 12.5V16.75M12 13V17M18 12.5V16.75M3 20.35Q12 22.1 21 20.35' };
    case 'bank-transfer':
      return {
        light: s[0], lightStroke: 'M7 7.69V10.5M12 8V10.5M17 7.69V10.5M5.5 10.5H18.5',
        darkStroke: 'M7 16H21.1L19 13.9M17 21.1H2.9L5 19',
      };
    case 'deposit':
    case 'withdraw': {
      const arrow = contours(layers.darkStroke).slice(0, 2).join('');
      return { light: s[0], darkStroke: arrow + 'M2.8 19.35Q12 22.35 21.2 19.35' };
    }
    case 'time-deposit':
    case 'escrow':
      return { ...layers, light: s[0], lightStroke: 'M5.25 12V16.5M9.75 12.5V16.5M3 20.1Q7 20.85 11 20.1' };
    case 'atm':
      return { ...layers, light: s[1], dark: s[0] + s[2] };
    case 'savings-goal':
      return {
        light: s[1], lightStroke: 'M20.975 11.25A9.225 9.225 0 1 1 12.75 3.025',
        darkStroke: 'M11.75 12.25L16.5 7.5L16.75 5L20 2.4V4.25H21.6L19 7.25L16.5 7.5',
      };
    case 'cash-flow':
      return {
        light: s[2], dark: s[3],
        darkStroke: 'M5.5 4.5H19.2M15.7 2.05L19.2 4.5L15.7 6.95M18.5 19.5H4.8M8.3 21.95L4.8 19.5L8.3 17.05',
      };
    case 'donation':
      return { light: s[0], dark: s[1] };
    case 'gold-bars':
      return { light: s[0], dark: s[1] + s[2] };
    case 'pension-fund':
      return { light: s[0] + s[1], dark: s[2] + s[3] + s[4] };
    case 'money-counter':
      return { ...layers, light: s[1] };
    case 'investment':
      return { ...layers, light: s[2], dark: s[0] + s[1] };
    case 'investment-portfolio':
      return {
        light: s[2],
        darkStroke: replaceFirst(layers.darkStroke, 'M8.25 7V6Q8.25 2.9 11.25 2.9H12.75Q15.75 2.9 15.75 6V7'),
      };
    case 'stock':
      return {
        light: s[0] + s[1] + s[2],
        darkStroke: 'M4.5 5.9V10M4.5 18V21.1M12 2.9V5.5M12 13.5V18.1M19.5 4.9V8M19.5 18V21.1',
      };
    case 'bond':
      return { ...layers, light: s[0] + s[4] };
    case 'interest-rate':
      return { ...layers, light: s[0], dark: s[2] + s[3] };
    case 'piggy-bank':
      return { light: s[0], dark: s[1], darkStroke: 'M12.25 9.1Q14 10.5 15.75 9.1M20 12Q22.175 12 21.475 9.5' };
    case 'savings-jar':
      return { ...layers, light: s[2], dark: s[0] };
    case 'safe':
      return {
        light: s[0], dark: s[1] + s[3],
        darkStroke: 'M10 6.5V7.5M5.75 14.25L6.675 13.75M14.25 14.25L13.325 13.75M17.375 9v5M6.375 19.58V21.6M17.625 19.58V21.6',
      };
    case 'coins':
      return {
        ...layers, light: 'M3 6.1H21V17.9C21 22.95 3 22.95 3 17.9Z', dark: s[0],
      };
    case 'banknote':
      return { light: s[0], dark: s[1] + s[2] + s[3] };
    case 'cash-stack':
      return { light: s[0], dark: s[1], darkStroke: 'M3.8 16Q12 18.5 20.2 16M6.25 20.1Q12 21.85 17.75 20.1' };
    case 'money-roll':
      return { light: r(2, 4, 20, 16, 4), dark: s[2], darkStroke: 'M5 10V14M19 10V14' };
    case 'money-bag':
      return { ...layers, light: s[1], dark: s[0] };
    case 'exchange':
      return { ...layers, light: s[0] + s[2], dark: s[1] + s[3] };
    case 'rupiah':
      return {
        light: s[0],
        darkStroke: 'M6.25 15.5V8.25H8.75Q11 8.25 11 10.25T8.75 12.25H6.25M8.75 12.25l2.5 3.25M14.75 17.5V10.5H16Q18.5 10.5 18.5 13T16 15.5H14.75',
      };
    case 'ethereum':
      return { ...layers, light: s[0], dark: s[1] };
  }
}

function charts(id, s, layers) {
  switch (id) {
    case 'chart-bar':
    case 'chart-bar-horizontal':
    case 'chart-pyramid':
      return { light: s[0] + s[2], dark: s[1] };
    case 'chart-area':
      return { lightStroke: 'M2.9 2.9V18Q2.9 21.1 6 21.1H21.1', dark: s[1] };
    case 'chart-area-stacked':
    case 'chart-pie':
    case 'chart-donut':
      return { light: s[0], dark: s[1] };
    case 'chart-mixed':
      return { light: s.slice(1).join(''), darkStroke: 'M2.65 10.6L8 6Q9 5 10.5 6L13 7.75Q14.5 8.75 15.75 7.5L21.375 2.65' };
    case 'chart-bubble':
      return { light: s[0] + s[1], dark: s[2] };
    case 'chart-treemap':
      return { light: s[1] + s[2], dark: s[0] };
    case 'chart-candlestick':
      return {
        light: s[0] + s[4], dark: s[2],
        darkStroke: 'M4.75 6.65V9.5M4.75 17V19.85M12 2.9V5M12 13.5V15.85M19.25 5.15V8M19.25 18.25V21.1',
      };
    case 'chart-histogram':
      return { light: s[0] + s[2], dark: s[1] + s[3] };
    case 'chart-box-plot':
      return {
        light: r(5.5, 6, 13, 12, 1.5),
        darkStroke: 'M2.525 9.4V14.6M2.525 12H5.5M18.5 12H21.475M21.475 9.4V14.6M10.5 6.9V17.1',
      };
    case 'chart-sankey':
      return { ...layers, dark: s[0] + s[3] + s[4] };
    case 'chart-bullet':
      return {
        light: h(2, 5, 13.25, 3.75) + s[2] + h(2, 19, 20, 3.75),
        darkStroke: 'M11 2.9v4.2M15 9.9v4.2M13 16.9v4.2',
      };
  }
}

// The shopping and finance sets share the same card and magnetic stripe.
function card(id, s, layers) {
  const light = 'M2 7.5H22V16Q22 21 17 21H7Q2 21 2 16Z';
  const band = 'M2 7.5Q2 3 7 3H17Q22 3 22 7.5Q12 9.5 2 7.5Z';
  if (id === 'card-expiry') {
    // Leave room inside the dial for the hands at the heaviest pen weight.
    return { light, dark: band + s[2] + c(12, 14.5, 2.65), darkStroke: 'M12 13.5V14.5L12.75 15' };
  }
  const darkStroke = id === 'loyalty-card' ? 'M14.875 13H18.125M14.875 16.5H17.125' : layers.darkStroke;
  return { light, dark: replaceFirst(layers.dark, band), darkStroke };
}

const faces = new Set(`
  price-drop price-alert flash-sale buy-one-get-one reward-points shipping-label
  job-resume annual-leave payroll invoice invoice-send invoice-download invoice-overdue
  receipt receipt-check receipt-cancel receipt-plus receipt-search receipt-refund receipt-percent receipt-clock
  mobile-banking joint-account travel-insurance dollar euro pound yen rupee ruble won lira franc bitcoin
`.trim().split(/\s+/));

const families = { shopping, business, finance, charts };

export default function commerceShapes({ id, group, solid }, layers) {
  const draw = families[group];
  if (!draw) return;
  const parts = contours(solid);
  if (id === 'loyalty-card' || id === 'credit-card' || id === 'payment-link' || id.startsWith('card-')) {
    return card(id, parts, layers);
  }
  if (faces.has(id)) return { ...layers, light: parts[0] };
  return draw(id, parts, layers);
}
