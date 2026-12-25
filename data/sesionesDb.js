// Mini BD interna de sesiones navideñas.
// No exponer contraseñas en la UI; este módulo solo se usa para validar y leer datos.
(function () {
  'use strict';

  const STORAGE_ACTIVE = 'navidad_session_activa';
  const STORAGE_OPENED_PREFIX = 'navidad_carta_abierta_';

  const SESIONES = [
    {
      name: 'Ace',
      pass: 'HermanosB',
      msg: 'EYYY ace, feliz naviadad, espero ese detallito te guste, espero la pases muyyy bien, te aprecio mucho, y agradezco el haberte conocido y haber hablado contigo, te aprecio mil /muak en la moyera',
      theme: { accent: '#d94a4a', soft: '#fff1ef', frame: '#d94a4a', badge: '#ffe3e0', deco: '✦' }
    },
    {
      name: 'Beeper',
      pass: 'MamaniQ',
      msg: 'BEPP, FELIZ NAVIDAD, espero este regalito te guste, te aprecio mucho, agradezco haberte conocido, y rolear contigo es arte, muak, QUE LA PASES MUY BEN HOY, y disfrutes con tus seres queridos t kiere bucs',
      theme: { accent: '#c0392b', soft: '#fff3ee', frame: '#c86a2a', badge: '#fff0d9', deco: '★' }
    },
    {
      name: 'Calamity',
      pass: 'CoyoteCeleste',
      msg: 'CALAMMMM, feliz navidad, agradezco haberte conocido, me caes muy bien JSHJHJ espero la pases muy bien hoy, y disfrutes mucho estedia espcial /muak',
      theme: { accent: '#2f7d8c', soft: '#eef8fa', frame: '#2f7d8c', badge: '#e3f2f5', deco: '☾' }
    },
    {
      name: 'George',
      pass: 'ElOtroPapa',
      msg: 'GEORGEE feliz navidad, espero la pases muy bien hoy, y disfrutes mucho este dia especial, agradezco mucho haberte conocido, se te aprecia mucho, muakkks',
      theme: { accent: '#6b7c3a', soft: '#f5f7ee', frame: '#6b7c3a', badge: '#edf2df', deco: '❄' }
    },
    {
      name: 'Piolin',
      pass: 'PioPio',
      msg: 'PIOOOO feliz navidad, se te kiere moxhoooo, esoero la pases genial y este detallito virtual te guste, muaks',
      theme: { accent: '#d4a017', soft: '#fffbea', frame: '#d4a017', badge: '#fff4c9', deco: '♫' }
    },
    {
      name: 'Silvestre',
      pass: 'ColmillitosMuak',
      msg: 'SILVVV FELIZ NAVIDADDD, espero la pases genial hoy, amo tus roles, tu redaccion tu imaginacion ahhh todo bien, nunca cambies, muak, se te aprecia mushhooooo',
      theme: { accent: '#5b6b55', soft: '#f3f6f1', frame: '#5b6b55', badge: '#e8eee5', deco: '❦' }
    },
    {
      name: 'DonCaminos',
      pass: 'HuevOs',
      msg: 'FELIZ NAVIDAAAAAA, espero la pases muy bien don cominos, nunka cambies, que la pases muy bien oi, mauk',
      theme: { accent: '#8b5a2b', soft: '#fbf5ee', frame: '#8b5a2b', badge: '#f3e8d8', deco: '✶' }
    },
    {
      name: 'Felix',
      pass: 'TeAnofUwU',
      msg: 'FELIX, feliz navidad amof, espero la pases muy bien hoy y disfrutes este detallito, muaks',
      theme: { accent: '#b04a6f', soft: '#fdf2f6', frame: '#b04a6f', badge: '#f8e4ec', deco: '♥' }
    },
    {
      name: 'Mel',
      pass: 'MelOn',
      msg: 'MELLL,, mucho animo.. se que es un dia dificil.. y espero este detallito te alegre un poco..',
      theme: { accent: '#7a6a9a', soft: '#f7f4fa', frame: '#7a6a9a', badge: '#eee8f5', deco: '✧' }
    },
    {
      name: 'Speedy',
      pass: 'Fernandez',
      msg: 'RATA MARROOONNN FELIZ NAVIDAD, ESPERO LA PASES MUY BIEN, MUAKS',
      theme: { accent: '#c4552a', soft: '#fff6f1', frame: '#c4552a', badge: '#fde9df', deco: '⚡' }
    },
    {
      name: 'Sun',
      pass: 'PaigeNoMeDejes',
      msg: 'SUNNN FELIZ NAVIDA, ESPERO LA PASES MUY BIEN HOY, TE APRECIO MUXOOO, agradezco muxo el haberte conocido, espero disfrutes muxo oy, muakss',
      theme: { accent: '#e08a1e', soft: '#fff9ef', frame: '#e08a1e', badge: '#fff0d2', deco: '☀' }
    },
    {
      name: 'Emy',
      pass: 'Pen-Pen',
      msg: 'EMYY feliz navidad, espero la pases muy bien, muak',
      theme: { accent: '#4a86b8', soft: '#f2f7fb', frame: '#4a86b8', badge: '#e4eef8', deco: '✿' }
    }
  ];

  function norm(s) {
    return String(s || '').trim();
  }

  function findByPass(pass) {
    const p = norm(pass);
    if (!p) return null;
    // Comparación exacta (case-sensitive) para evitar colisiones accidentales.
    return SESIONES.find((s) => s.pass === p) || null;
  }

  function findByName(name) {
    const n = norm(name).toLowerCase();
    if (!n) return null;
    return SESIONES.find((s) => s.name.toLowerCase() === n) || null;
  }

  function openedKey(name) {
    return STORAGE_OPENED_PREFIX + norm(name).toLowerCase();
  }

  function isOpened(name) {
    try { return localStorage.getItem(openedKey(name)) === '1'; } catch (e) { return false; }
  }

  function markOpened(name) {
    try { localStorage.setItem(openedKey(name), '1'); } catch (e) { /* ignore */ }
  }

  function setActive(name) {
    try { localStorage.setItem(STORAGE_ACTIVE, norm(name)); } catch (e) { /* ignore */ }
  }

  function getActiveName() {
    try { return localStorage.getItem(STORAGE_ACTIVE) || ''; } catch (e) { return ''; }
  }

  function getActiveSession() {
    const name = getActiveName();
    if (!name) return null;
    return findByName(name);
  }

  function clearActive() {
    try { localStorage.removeItem(STORAGE_ACTIVE); } catch (e) { /* ignore */ }
  }

  // Resetea estado para pruebas (solo consola/dev): NavidadSession.reset() o NavidadSession.reset('Ace')
  function reset(name) {
    try {
      if (name) {
        localStorage.removeItem(openedKey(name));
        if (getActiveName().toLowerCase() === norm(name).toLowerCase()) clearActive();
      } else {
        clearActive();
        SESIONES.forEach((s) => localStorage.removeItem(openedKey(s.name)));
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  window.SESIONES_DB = SESIONES;
  window.NavidadSession = {
    STORAGE_ACTIVE: STORAGE_ACTIVE,
    STORAGE_OPENED_PREFIX: STORAGE_OPENED_PREFIX,
    findByPass: findByPass,
    findByName: findByName,
    isOpened: isOpened,
    markOpened: markOpened,
    setActive: setActive,
    getActiveName: getActiveName,
    getActiveSession: getActiveSession,
    clearActive: clearActive,
    reset: reset
  };
})();
