// ════════════════════════════════════════════════════════
// S2S Point — app.js v2.0 (reconstruccion limpia)
// REGLAS DE COMPATIBILIDAD (Android 5+ / Chrome 60+):
//   - Sin optional chaining (?.)
//   - Sin template literals (backticks)
//   - Sin arrow functions
//   - document.getElementById() directo
// ════════════════════════════════════════════════════════

// ─── FRASES MOTIVADORAS (60 frases unicas) ───────────────
// Una promotora vera ~60 dias laborales antes de repetir
var FRASES_MOTIV = [
  'Cada PDV que visitas es una oportunidad. Hoy vas a sembrar relaciones que valen oro.',
  'No vendes productos, construyes confianza. Y la confianza siempre paga sus dividendos.',
  'El bodeguero recordara tu sonrisa antes que tu precio. Ve con la mejor.',
  'El "no" de hoy es la practica para el "si" de manana. Sigue tocando puertas.',
  'Eres el puente entre la marca y el cliente final. Sin ti, esta cadena no existe.',
  'Las metas no se cumplen solas, se cumplen porque alguien como tu se levanta cada manana.',
  'Cada visita es una historia, cada cliente una leccion. Hoy escribiras un nuevo capitulo.',
  'No esperes el momento perfecto. Hoy es el dia. Hoy es la hora. Hoy se vende.',
  'Tu actitud de hoy define las ventas de manana. Entra a cada PDV con energia ganadora.',
  'Eres mas fuerte de lo que crees. Mas capaz de lo que imaginas. Hoy lo demostraras.',
  'El esfuerzo de hoy es la celebracion de manana. Daselo todo a tu ruta.',
  'Una venta empieza con un saludo sincero. Sonriele a cada cliente como si fuera el primero.',
  'Los promotores promedio piden ordenes. Los excepcionales construyen socios. Se de los segundos.',
  'No cuentes las visitas, haz que cada visita cuente. Calidad sobre cantidad.',
  'Tu zona te necesita. Tus clientes te esperan. Tu meta te llama. Adelante.',
  'Cuando un PDV no compra, no es un fracaso, es informacion. Aprende y vuelve mas fuerte.',
  'La constancia vence al talento cuando el talento no es constante. Hoy te toca brillar.',
  'Cada categoria vendida es un paso hacia tu objetivo. Cada SKU activado es una victoria.',
  'No vendes con palabras, vendes con presencia. Camina con seguridad por cada calle.',
  'El mejor vendedor no es el que mas habla, es el que mejor escucha. Pregunta antes de ofrecer.',
  'Hoy alguien va a comprarte porque confio en ti. Honra esa confianza con tu trabajo.',
  'Las ventas son emocion antes que razon. Conecta primero, vende despues.',
  'No naciste para rendirte. Naciste para superar cada obstaculo que se te presente.',
  'Tus pies se cansan, pero tu espiritu no. Camina una cuadra mas. Esa puede ser la venta del dia.',
  'Hoy tu sonrisa puede ser la unica que ese bodeguero vea. Regalala sin medida.',
  'El cierre del dia se construye desde el primer "hola". Empieza con todo.',
  'Eres el rostro de Kenvue en la calle. Llevalo con orgullo y profesionalismo.',
  'No hay tormenta que dure cien anos ni cliente que no se conquiste. Persiste.',
  'Recuerda por que empezaste. Esa razon es mas grande que cualquier objecion.',
  'Hoy es tu dia. Manana tambien. Y el siguiente. Cada dia es una oportunidad nueva.',
  'Las mejores ventas no vienen del catalogo, vienen del corazon. Cree en lo que ofreces.',
  'Cuando entres al PDV, deja afuera el cansancio. Adentro solo cabe tu mejor version.',
  'Un "no" hoy puede ser un "si" la proxima semana. Construye relaciones, no transacciones.',
  'El mercado tradicional no se mueve solo. Se mueve por personas como tu que lo activan.',
  'La meta no es una linea de llegada, es una linea de partida diaria. Sale corriendo.',
  'Tu esfuerzo deja huella en cada rincon del Peru. Hoy escribes historia personal.',
  'No estas sola. Tu equipo te respalda. Tu marca te respalda. Y tu te respaldas a ti misma.',
  'Cada bodega visitada es un pequeno triunfo. Suma triunfos hasta hacer historia.',
  'Los mejores resultados nacen en los dias mas duros. Hoy puede ser uno de esos.',
  'El precio se discute, el valor se vive. Demuestra valor en cada interaccion.',
  'No vas a vender porque tienes que. Vas a vender porque puedes. Y hoy lo vas a hacer.',
  'La diferencia entre cumplir y superar la meta esta en la ultima visita del dia. No te rindas.',
  'Las objeciones son oportunidades disfrazadas. Aprende a desnudarlas con calma.',
  'Tu trabajo importa. Tu cliente importa. Tu meta importa. Y tu, sobre todo, importas.',
  'El sol sale para todos, pero solo los que se levantan lo aprovechan. Levantate.',
  'Hoy seras la razon por la que un bodeguero diga: "Que bueno que me visitaron".',
  'Eres una promotora, si. Pero antes eres una guerrera. Sale a la calle como tal.',
  'Las ventas se hacen en la calle, no en el escritorio. Cada paso es ganancia.',
  'Confia en el proceso. Confia en tu producto. Pero sobre todo, confia en ti misma.',
  'No hay zona dificil, hay zonas que requieren mas estrategia. Tu la tienes.',
  'Cada SKU que activas mejora la economia del bodeguero. Estas haciendo bien al pais.',
  'El cliente compra al vendedor antes que al producto. Vende quien eres primero.',
  'Las metas grandes se rompen en pasos pequenos. Da tu primer paso ahora.',
  'Hoy alguien escribira que vendio mas que ayer. Que esa persona seas tu.',
  'No hay venta pequena ni cliente menor. Cada interaccion suma a tu carrera.',
  'Las promotoras top no esperan motivacion, la crean. Eres una de ellas.',
  'Hoy vas a salir mas sabia de lo que entraste. Esa es la mejor venta del dia.',
  'Cuando el cuerpo diga "ya no", el corazon diga "una mas". Una visita mas siempre.',
  'Tu nombre va a ser recordado en cada PDV que visites. Que sea con respeto y carino.',
  'El esfuerzo no se negocia. La constancia tampoco. Hoy aplicas ambas al maximo.',
  'Cuando vuelvas a casa hoy, hazlo sabiendo que lo diste todo. Esa es la victoria real.'
];

function fraseDelDia() {
  // Genera un hash unico basado en usuario + fecha para que cada dia y cada promotora
  // vean una frase diferente, no se repita en mismo dia para mismo usuario
  var seed = (APP_USER || 'X') + '_' + (APP_FECHA || today());
  var hash = 0;
  for (var i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash = hash & hash;
  }
  hash = Math.abs(hash);
  return FRASES_MOTIV[hash % FRASES_MOTIV.length];
}

function mostrarFraseMotivacional() {
  // Se muestra SIEMPRE al ingresar (cada login)
  try {
    var txt = ge('motiv-text');
    if (txt) txt.textContent = fraseDelDia();
    openModal('m-motiv');
  } catch (e) { /* sin localStorage no pasa nada */ }
}

// ─── ESTADO GLOBAL ───────────────────────────────────────
var APP_USER    = '';
var APP_FECHA   = '';
var APP_IS_SUP  = false;
var APP_DD      = null;     // distribuidora del dia {dist,mesa,vend}
var APP_HIST    = [];       // historial del dia
var APP_PEND    = [];       // pendientes de sync
var APP_WARN_DD = false;
var SYNC_TIMER  = null;
var ALERT_TIMER = null;
var LAST_ALERT_HOUR = -1;

var REL_PDV    = null;
var REL_PEDIDO = [];
var REL_CAUSAL = null;
var REL_MODO   = 'si';
var REL_NP     = false;

// ─── UTILIDADES ──────────────────────────────────────────
function ge(id) { return document.getElementById(id); }

function today() {
  var h = new Date();
  return h.getFullYear() + '-' + ('0' + (h.getMonth() + 1)).slice(-2) + '-' + ('0' + h.getDate()).slice(-2);
}

function fmtS(d) {
  if (!d) return '';
  var p = d.split('-');
  return p[2] + '/' + p[1] + '/' + p[0];
}

function hora() {
  var h = new Date();
  return ('0' + h.getHours()).slice(-2) + ':' + ('0' + h.getMinutes()).slice(-2);
}

function fmt(n) {
  return Number(n || 0).toLocaleString('es-PE', {minimumFractionDigits: 2, maximumFractionDigits: 2});
}

function norm(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function esSup(u) {
  return !!(u && (u.indexOf('SUP') === 0 || u === 'USUARIOPRUEBA'));
}

function showErr(msg) {
  var e = ge('lerr');
  var t = ge('lerr-txt');
  if (e && t) { t.textContent = msg; e.style.display = 'flex'; }
}

function hideErr() {
  var e = ge('lerr');
  if (e) e.style.display = 'none';
}

// ─── NAVEGACION ──────────────────────────────────────────
var _curScreen='';
// Sitúa el sello de versión encima de la barra inferior de la pantalla
// activa, para que nunca tape un botón ni una etiqueta.
function ubicarSelloVersion(scr) {
  try {
    var sello = document.getElementById('ver-fija');
    if (!sello) return;
    var nav = scr ? scr.querySelector('.bnav') : null;
    var alto = 0;
    if (nav && nav.offsetParent !== null) alto = nav.offsetHeight || 0;
    sello.style.bottom = 'calc(' + (alto + 6) + 'px + ' + (alto ? '0px' : 'env(safe-area-inset-bottom,0px)') + ')';
  } catch (e) {}
}

function G(id) {
  _curScreen = id;
  // Si el usuario sale de la pantalla de sync, cancelar el autocierre
  if (id !== 's-sync') {
    if (typeof _syncAutoCloseTimer !== 'undefined' && _syncAutoCloseTimer) {
      clearTimeout(_syncAutoCloseTimer); _syncAutoCloseTimer = null;
    }
    if (typeof _syncCountdownInt !== 'undefined' && _syncCountdownInt) {
      clearInterval(_syncCountdownInt); _syncCountdownInt = null;
    }
  }
  var screens = document.querySelectorAll('.scr');
  for (var i = 0; i < screens.length; i++) screens[i].classList.remove('on');
  var scr = ge(id);
  if (scr) scr.classList.add('on');
  ubicarSelloVersion(scr);
  if (id !== 's-marca-cam')   stopMarcaCam();
  if (id === 's-distdia')     initDD();
  if (id === 's-stock')       initStock();
  if (id === 's-marca-cam')   initMarcaCam();
  if (id === 's-marca-datos') renderMarcaDatos();
  if (id === 's-relevo')      initRelevo();
  if (id === 's-historial')   renderHist();
  if (id === 's-cierre')      buildCierre();
  if (id === 's-sync')        initSync();
  if (id === 's-manual-prom') initManualProm();
  if (id === 's-manual-sup')  initManualSup();
}

function openModal(id)  { var m = ge(id); if (m) m.classList.add('open'); }
function closeModal(id) { var m = ge(id); if (m) m.classList.remove('open'); }

// ─── STORAGE LOCAL ───────────────────────────────────────
function sKey(t) { return 's2s_' + t + '_' + APP_USER + '_' + APP_FECHA; }

// Cuántos días de historial se conservan en el teléfono.
// El historial y los pendientes se guardaban para siempre y llenaban la
// memoria (~5 MB es el límite del navegador). Al llenarse, el guardado
// fallaba EN SILENCIO y se perdían ventas.
var DIAS_HISTORIAL = 7;

// Quita de los pendientes los que YA se enviaron. Los que siguen en
// 'pendiente' (ventas sin sincronizar) no se tocan NUNCA.
function _soloPendientes(arr) {
  var out = [];
  for (var i = 0; i < (arr || []).length; i++) {
    if (arr[i] && arr[i].estado !== 'enviado') out.push(arr[i]);
  }
  return out;
}

function saveHist() {
  APP_PEND = _soloPendientes(APP_PEND);
  var errPend = '', errHist = '';

  // 1) Los PENDIENTES van primero y por separado. Es lo único que no se puede
  //    perder: si el historial está lleno, que no arrastre a los pendientes.
  try { localStorage.setItem('s2s_pendall_' + APP_USER, JSON.stringify(APP_PEND)); }
  catch (e) { errPend = (e && e.name) || 'error'; }

  // 2) El historial del día
  try { localStorage.setItem(sKey('h'), JSON.stringify(APP_HIST)); }
  catch (e) {
    errHist = (e && e.name) || 'error';
    // Memoria llena: liberar lo viejo y reintentar
    if (purgarHistorial()) {
      try { localStorage.setItem(sKey('h'), JSON.stringify(APP_HIST)); errHist = ''; } catch (e2) { errHist = (e2 && e2.name) || 'error'; }
      if (errPend) {
        try { localStorage.setItem('s2s_pendall_' + APP_USER, JSON.stringify(APP_PEND)); errPend = ''; } catch (e3) {}
      }
    }
  }

  // 3) Si aun así no se pudo, hay que AVISAR. Antes esto se callaba y la
  //    promotora seguía registrando creyendo que se guardaba.
  if (errHist || errPend) avisarMemoriaLlena(errHist || errPend);
  return !errHist && !errPend;
}

// Libera memoria del teléfono. Es seguro: solo borra
//   · historiales y planes de días viejos, DE CUALQUIER usuario del teléfono
//     (importante: los supervisores relevan con varios usuarios en el mismo
//      equipo, y antes solo se limpiaba el del usuario activo), y
//   · pendientes YA ENVIADOS. Los que siguen 'pendiente' no se borran nunca.
function purgarHistorial() {
  var liberado = 0;
  try {
    var base = new Date((APP_FECHA || '') + 'T12:00:00');
    if (isNaN(base.getTime())) base = new Date();
    base.setDate(base.getDate() - DIAS_HISTORIAL);
    var corte = base.toISOString().slice(0, 10);

    var protegidas = {};
    if (APP_USER && APP_FECHA) {
      protegidas[sKey('h')] = 1; protegidas[sKey('dd')] = 1; protegidas[sKey('c')] = 1;
    }

    var todas = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k) todas.push(k); }

    for (var j = 0; j < todas.length; j++) {
      var k2 = todas[j];
      if (protegidas[k2]) continue;

      // A) Días viejos:  s2s_h_USUARIO_FECHA  ·  s2s_dd_...  ·  s2s_c_...
      if (/^s2s_(h|dd|c)_/.test(k2)) {
        var f = k2.slice(-10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(f) && f < corte) {
          var peso = (localStorage.getItem(k2) || '').length;
          try { localStorage.removeItem(k2); liberado += peso; } catch (e) {}
        }
        continue;
      }

      // B) Pendientes ya enviados, de cualquier usuario del teléfono
      if (/^s2s_(pendall|stkpend|mcpend)_/.test(k2)) {
        try {
          var crudo = localStorage.getItem(k2) || '[]';
          var arr = JSON.parse(crudo);
          if (!arr || !arr.length) continue;
          var quedan = _soloPendientes(arr);
          if (quedan.length !== arr.length) {
            var nuevoTxt = JSON.stringify(quedan);
            localStorage.setItem(k2, nuevoTxt);
            liberado += crudo.length - nuevoTxt.length;
          }
        } catch (e) {}
      }
    }
    if (liberado) console.log('[APP] memoria liberada:', Math.round(liberado / 1024), 'KB');
  } catch (e) {}
  return liberado > 0;
}

// Cuánto ocupa el app y cuál es la llave más pesada (para diagnosticar en campo)
function _memDiag() {
  var tot = 0, mayorK = '', mayorN = 0;
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i); if (!k) continue;
      var n = k.length + (localStorage.getItem(k) || '').length;
      tot += n;
      if (n > mayorN) { mayorN = n; mayorK = k; }
    }
  } catch (e) {}
  return Math.round(tot / 1024) + 'KB · mayor ' + mayorK.replace('s2s_', '') + ' ' + Math.round(mayorN / 1024) + 'KB';
}

var _avisoMem = false;
function avisarMemoriaLlena(cual) {
  if (_avisoMem) return; _avisoMem = true;
  var msg = 'No se pudo guardar el registro en el telefono porque la memoria esta llena.\n\n' +
            'AVISA A TU SUPERVISOR AHORA y no sigas registrando hasta que te confirmen, ' +
            'para no perder informacion.\n\n' +
            'Muestrale esta linea:\n' + (cual || '?') + ' · ' + _memDiag();
  try { mostrarAlerta('Memoria llena', msg, '\u26A0\uFE0F'); }
  catch (e) { try { alert(msg); } catch (e2) {} }
}

function loadHist() {
  purgarHistorial();        // liberar días viejos antes de empezar a trabajar
  try {
    APP_HIST = JSON.parse(localStorage.getItem(sKey('h')) || '[]');
    // Cargar pendientes GLOBALES; migrar los que estaban por fecha (versión anterior)
    var glob = JSON.parse(localStorage.getItem('s2s_pendall_' + APP_USER) || '[]');
    var viejo = JSON.parse(localStorage.getItem(sKey('p')) || '[]');
    var vistos = {};
    APP_PEND = [];
    glob.concat(viejo).forEach(function(it){
      if (it && it.id && it.estado !== 'enviado' && !vistos[it.id]) { vistos[it.id] = 1; APP_PEND.push(it); }
    });
    localStorage.setItem('s2s_pendall_' + APP_USER, JSON.stringify(APP_PEND));
  } catch (e) { APP_HIST = []; APP_PEND = []; }
}

function saveDD() {
  try { localStorage.setItem(sKey('dd'), JSON.stringify(APP_DD)); } catch (e) {}
}

function loadDD() {
  try { return JSON.parse(localStorage.getItem(sKey('dd')) || 'null'); } catch (e) { return null; }
}

function setCierre()  { try { localStorage.setItem(sKey('c'), '1'); } catch (e) {} }
function hasCierre()  { return !!localStorage.getItem(sKey('c')); }

// ─── CONEXION / GAS ──────────────────────────────────────
function actualizarConexion() {
  var bar = ge('offline-bar');
  var txt = ge('offline-txt');
  if (!bar) return;
  var pend = 0;
  for (var i = 0; i < APP_PEND.length; i++) if (APP_PEND[i].estado === 'pendiente') pend++;
  if (!navigator.onLine || pend > 0) {
    bar.style.display = 'flex';
    if (txt) txt.textContent = !navigator.onLine
      ? 'Sin conexion — tus datos estan guardados en el telefono'
      : pend + ' registro(s) pendiente(s) de sincronizar';
  } else {
    bar.style.display = 'none';
  }
}

function gasPost(data, cb) {
  // ── PARTE 2: espejo a Firebase (dual-write). No bloquea ni afecta el guardado a Sheets. ──
  try{ fbMirror(data); }catch(e){}
  if (!SCRIPT_URL || SCRIPT_URL === 'TU_SCRIPT_URL_AQUI') {
    if (cb) setTimeout(function() { cb(true, null); }, 300);
    return;
  }
  var xhr = new XMLHttpRequest();
  xhr.open('POST', SCRIPT_URL, true);
  xhr.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
  xhr.timeout = 15000;
  xhr.onload = function() {
    try {
      var r = JSON.parse(xhr.responseText);
      if (cb) cb(r.status === 'ok', r);
    } catch (e) { if (cb) cb(false, null); }
  };
  xhr.onerror = function() { if (cb) cb(false, null); };
  xhr.ontimeout = function() { if (cb) cb(false, null); };
  try { data = data || {}; data.tk = APP_TOKEN; xhr.send(JSON.stringify(data)); } catch (e) { if (cb) cb(false, null); }
}

// ════════ PARTE 2 · ESPEJO A FIREBASE (marcaciones / ventas / stock) ════════
// Escribe en paralelo a Firestore con TODOS los campos (incluye distrito/provincia/
// departamento/vendedor). Idempotente por docId. Si falla, no pasa nada (Sheets es el respaldo).
function _fbStr(v){ return { stringValue:String(v==null?'':v) }; }
function _fbNum(v){ var n=parseFloat(v); return isNaN(n) ? {nullValue:null} : {doubleValue:n}; }
function _fbTs(id){ var n=Number(id); return (isNaN(n)||n<=0) ? {nullValue:null} : {timestampValue:new Date(n).toISOString()}; }
function _fbPatch(coll, docId, fields){
  try{
    if(typeof FB_PROJECT==='undefined' || typeof FB_KEY==='undefined' || !docId) return;
    var url='https://firestore.googleapis.com/v1/projects/'+FB_PROJECT+'/databases/(default)/documents/'+coll+'/'+encodeURIComponent(docId)+'?key='+FB_KEY;
    fetch(url,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:fields})}).catch(function(){});
  }catch(e){}
}
function fbMarcaDoc(p){
  if(!p || !p.id) return;
  var foto = (p.foto && String(p.foto).indexOf('http')===0) ? p.foto : ''; // no guardamos base64 (muy pesado)
  _fbPatch('marcaciones', String(p.id), {
    id:_fbStr(p.id), orden:_fbNum(p.id), fecha:_fbStr(p.fecha), hora:_fbStr(p.hora_srv),
    usuario:_fbStr(String(p.usuario||'').trim()), tipo:_fbStr(p.tipo), dist:_fbStr(p.dist), vendedor:_fbStr(p.vendedor),
    lat:_fbNum(p.lat), lng:_fbNum(p.lng), ubic:_fbStr(p.ubic), bateria:_fbStr(p.bateria), fotoURL:_fbStr(foto), ts:_fbTs(p.id)
  });
}
function fbVentaFila(r){
  if(!r) return; var id=String(r[0]||''); if(!id) return; var ean=String(r[17]||'x');
  _fbPatch('ventas', id+'_'+ean, {
    id:_fbStr(r[0]), orden:_fbNum(r[0]), fecha:_fbStr(r[2]), hora:_fbStr(r[3]), usuario:_fbStr(String(r[4]||'').trim()),
    dist:_fbStr(r[5]), mesa:_fbStr(r[6]), vendedor:_fbStr(r[7]), pdv:_fbStr(r[8]), ruc:_fbStr(r[9]), direccion:_fbStr(r[10]),
    distrito:_fbStr(r[11]), provincia:_fbStr(r[12]), departamento:_fbStr(r[13]), giro:_fbStr(r[14]), subgiro:_fbStr(r[15]),
    pedido:_fbStr(r[16]), ean:_fbStr(r[17]), prod:_fbStr(r[18]), marca:_fbStr(r[19]), cantidad:_fbNum(r[20]), um:_fbStr(r[21]),
    precioUnit:_fbNum(r[22]), subtotal:_fbNum(r[23]), total:_fbNum(r[24]), causal:_fbStr(r[25]), causalDet:_fbStr(r[26]), obs:_fbStr(r[27]), ts:_fbTs(r[0])
  });
}
function fbStockFila(r){
  if(!r) return; var id=String(r[0]||''); if(!id) return; var ean=String(r[5]||'x');
  _fbPatch('stock', id+'_'+ean, {
    id:_fbStr(r[0]), orden:_fbNum(r[0]), fecha:_fbStr(r[1]), hora:_fbStr(r[2]), usuario:_fbStr(String(r[3]||'').trim()),
    dist:_fbStr(r[4]), ean:_fbStr(r[5]), prod:_fbStr(r[6]), marca:_fbStr(r[7]), cat:_fbStr(r[8]), top:_fbStr(r[9]), unidades:_fbNum(r[10]), ts:_fbTs(r[0])
  });
}
function fbMirror(data){
  if(!data || !data.accion) return;
  if(data.accion==='GUARDAR_MARCACION'){ fbMarcaDoc(data); }
  else if(data.accion==='GUARDAR' && data.filas){ data.filas.forEach(function(r){ fbVentaFila(r); }); }
  else if(data.accion==='GUARDAR_STOCK' && data.filas){ data.filas.forEach(function(r){ fbStockFila(r); }); }
}

function gasGet(params, cb) {
  if (!SCRIPT_URL || SCRIPT_URL === 'TU_SCRIPT_URL_AQUI') { if (cb) cb(null); return; }
  var qs = [];
  for (var k in params) qs.push(k + '=' + encodeURIComponent(params[k]));
  qs.push('tk=' + encodeURIComponent(APP_TOKEN));
  qs.push('t=' + Date.now());
  var xhr = new XMLHttpRequest();
  xhr.open('GET', SCRIPT_URL + '?' + qs.join('&'), true);
  xhr.timeout = 12000;
  xhr.onload = function() {
    try { var r = JSON.parse(xhr.responseText); if (cb) cb(r); }
    catch (e) { if (cb) cb(null); }
  };
  xhr.onerror = function() { if (cb) cb(null); };
  xhr.ontimeout = function() { if (cb) cb(null); };
  xhr.send();
}

function iniciarAutoSync() {
  if (SYNC_TIMER) clearInterval(SYNC_TIMER);
  SYNC_TIMER = setInterval(function() {
    if (navigator.onLine) procesarPendientes();
  }, 120000);
}

function procesarPendientes() {
  for (var i = 0; i < APP_PEND.length; i++) {
    if (APP_PEND[i].estado !== 'pendiente') continue;
    (function(item) {
      gasPost({accion: 'GUARDAR', filas: item.filas}, function(ok) {
        if (ok) {
          item.estado = 'enviado';
          for (var j = 0; j < APP_HIST.length; j++) if (APP_HIST[j].id === item.id) APP_HIST[j].synced = true;
          saveHist();
          actualizarConexion();
        }
      });
    })(APP_PEND[i]);
  }
}

// ─── ALERTAS DE CIERRE ───────────────────────────────────
function iniciarAlertas() {
  if (ALERT_TIMER) clearInterval(ALERT_TIMER);
  LAST_ALERT_HOUR = -1;
  ALERT_TIMER = setInterval(verificarAlerta, 5 * 60 * 1000);
  setTimeout(verificarAlerta, 4000);
}

function verificarAlerta() {
  if (!APP_USER || APP_IS_SUP) return;
  if (hasCierre()) return;
  var h = histHoy();
  if (!h.length) return;
  var now = new Date();
  var hh = now.getHours();
  if (hh < 18) return;
  if (hh === LAST_ALERT_HOUR) return;
  LAST_ALERT_HOUR = hh;
  var cv = 0, tot = 0;
  for (var i = 0; i < h.length; i++) if (h[i].modo === 'si') { cv++; tot += (h[i].total || 0); }
  mostrarAlerta('🔒 Cierre pendiente',
    'Son las ' + hora() + ' y aun no has cerrado el dia.\n\nVisitas: ' + h.length + ' | Con venta: ' + cv + ' | S/ ' + fmt(tot) + '\n\nRecuerda hacer tu Cierre del dia y Sincronizar.', '🔒');
}

function mostrarAlerta(titulo, msg, ico) {
  var i = ge('m-al-ico'); if (i) i.textContent = ico || '🔔';
  var t = ge('m-al-ttl'); if (t) t.textContent = titulo;
  var m = ge('m-al-msg'); if (m) m.textContent = msg;
  var b = ge('m-al-close');
  if (b) b.onclick = function() { closeModal('m-alerta'); };
  openModal('m-alerta');
}

function showAlertModal() {
  var h = histHoy();
  if (!h.length || hasCierre()) {
    mostrarAlerta('✅ Sin alertas', 'No tienes recordatorios pendientes.', '✅');
  } else {
    var cv = 0;
    for (var i = 0; i < h.length; i++) if (h[i].modo === 'si') cv++;
    mostrarAlerta('🔔 Recordatorio', 'Tienes ' + h.length + ' visita(s) registradas hoy (' + cv + ' con venta). Recuerda hacer tu cierre del dia antes de terminar la jornada.', '🔔');
  }
}

// ─── LOGIN ───────────────────────────────────────────────
function doLogin() {
  var ue = ge('l-user'); var pe = ge('l-pass'); var fe = ge('l-fecha');
  var u = ue ? (ue.value || '').trim().toUpperCase() : '';
  var p = pe ? (pe.value || '').trim() : '';
  var f = fe ? (fe.value || '').trim() : '';
  hideErr();

  if (!u)             { showErr('Ingresa tu usuario'); return; }
  if (!USERS[u])      { showErr('Usuario "' + u + '" no encontrado'); return; }
  if (p !== USERS[u]) { showErr('Contrasena incorrecta'); return; }
  if (!f)             { f = today(); if (fe) fe.value = f; }
  if (f > today())    { showErr('No puedes ingresar con una fecha futura'); return; }

  APP_USER   = u;
  APP_FECHA  = f;
  APP_IS_SUP = esSup(u);
  setupPing();
  verificarUbicacion();

  var dias = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
  var dt = new Date(f + 'T12:00:00');
  var n = ge('conf-nombre'); if (n) n.textContent = APP_IS_SUP ? (SUP_NAMES[u] || u) : u;
  var cf = ge('conf-fecha'); if (cf) cf.textContent = fmtS(f);
  var cd = ge('conf-dia');   if (cd) cd.textContent = dias[dt.getDay()];

  if (f < today()) {
    var ps = ge('past-sel'); if (ps) ps.textContent = fmtS(f);
    var ph = ge('past-hoy'); if (ph) ph.textContent = fmtS(today());
    G('s-conf-past');
  } else {
    G('s-conf');
  }
}

function confirmLogin() {
  if (APP_IS_SUP) { supRedirect(); return; }   // supervisión migrada al dashboard web
  loadHist();
  APP_DD = loadDD();
  cargarEstructuraFFVV();

  var av = ge('h-av');       if (av) av.textContent = APP_USER.slice(0, 2);
  var hu = ge('h-user');     if (hu) hu.textContent = APP_USER;
  var hf = ge('h-fecha');    if (hf) hf.textContent = fmtS(APP_FECHA);
  var rs = ge('rel-sub');    if (rs) rs.textContent = APP_USER + ' \u00b7 ' + fmtS(APP_FECHA);
  var cs = ge('cierre-sub'); if (cs) cs.textContent = APP_USER + ' \u00b7 ' + fmtS(APP_FECHA);

  refreshHome();
  iniciarAutoSync();
  iniciarAlertas();
  G('s-home');

  // Mostrar frase motivadora del dia (solo 1 vez por dia)
  setTimeout(mostrarFraseMotivacional, 600);
}

// ─── CERRAR SESION ───────────────────────────────────────
function confirmarSalida() {
  var h = histHoy();
  var pend = 0;
  for (var i = 0; i < h.length; i++) if (!h[i].synced) pend++;
  var ico  = ge('salida-ico');
  var ttl  = ge('salida-ttl');
  var msg  = ge('salida-msg');
  var btns = ge('salida-btns');
  if (!msg || !btns) { openModal('m-salida'); return; }

  if (!APP_IS_SUP && h.length > 0 && !hasCierre()) {
    if (ico) ico.textContent = '\u26a0\ufe0f';
    if (ttl) ttl.textContent = 'Tienes registros sin cerrar';
    msg.innerHTML = 'Tienes <strong>' + h.length + ' visita(s)</strong> registradas hoy' +
      (pend > 0 ? ' y <strong>' + pend + ' pendiente(s) de sincronizar</strong>' : '') +
      '.<br><br><span style="color:#DC2626;font-weight:600">\u00bfDeseas cerrar la sesion sin haber sincronizado tu cierre?</span><br><br>Tus datos quedan guardados en el telefono.';
    btns.innerHTML =
      '<button class="btn" style="background:#DC2626;color:#fff;margin-bottom:10px" onclick="ejecutarSalida()">Si, cerrar sesion sin cerrar el dia</button>' +
      '<button class="btn btn-dark" style="margin-bottom:10px" onclick="closeModal(\'m-salida\');G(\'s-cierre\')">Ir al cierre del dia primero</button>' +
      '<button class="btn btn-white" onclick="closeModal(\'m-salida\')">Cancelar</button>';
  } else if (!APP_IS_SUP && h.length > 0 && hasCierre() && pend > 0) {
    if (ico) ico.textContent = '\ud83d\udd04';
    if (ttl) ttl.textContent = 'Pendientes de sincronizar';
    msg.innerHTML = 'Tienes <strong>' + pend + ' registro(s)</strong> pendientes de sincronizar.<br><br>Se enviaran automaticamente cuando vuelvas a abrir el app con conexion.';
    btns.innerHTML =
      '<button class="btn btn-dark" style="margin-bottom:10px" onclick="ejecutarSalida()">\ud83d\udd13 Si, cerrar sesion</button>' +
      '<button class="btn btn-white" onclick="closeModal(\'m-salida\')">Cancelar</button>';
  } else {
    if (ico) ico.textContent = '\ud83d\udd13';
    if (ttl) ttl.textContent = 'Cerrar sesion';
    msg.innerHTML = 'Hasta luego, <strong>' + APP_USER + '</strong>.';
    btns.innerHTML =
      '<button class="btn btn-dark" style="margin-bottom:10px" onclick="ejecutarSalida()">\ud83d\udd13 Si, cerrar sesion</button>' +
      '<button class="btn btn-white" onclick="closeModal(\'m-salida\')">Cancelar</button>';
  }
  openModal('m-salida');
}

function ejecutarSalida() {
  closeModal('m-salida');
  if (SYNC_TIMER)  { clearInterval(SYNC_TIMER);  SYNC_TIMER  = null; }
  if (ALERT_TIMER) { clearInterval(ALERT_TIMER); ALERT_TIMER = null; }
  APP_USER = ''; APP_FECHA = ''; APP_IS_SUP = false;
  APP_DD = null; APP_HIST = []; APP_PEND = []; APP_WARN_DD = false;
  _pdvCache = null;
  var ue = ge('l-user'); if (ue) ue.value = '';
  var pe = ge('l-pass'); if (pe) pe.value = '';
  var fe = ge('l-fecha'); if (fe) { fe.value = today(); fe.max = today(); }
  hideErr();
  G('s-login');
}

// ─── HOME ────────────────────────────────────────────────
function histHoy() {
  var h = [];
  for (var i = 0; i < APP_HIST.length; i++) if (APP_HIST[i].fecha === APP_FECHA) h.push(APP_HIST[i]);
  return h;
}

function metricas(h) {
  var vis = h.length;
  var ext = 0;
  for (var i = 0; i < h.length; i++) {
    if (h[i].modo === 'no' && h[i].causal !== null && h[i].causal !== undefined) {
      var c = CAUSALES[h[i].causal];
      if (c && !c.promotor) ext++;
    }
  }
  var neto = vis - ext;
  var cv = 0, tot = 0;
  for (var i = 0; i < h.length; i++) if (h[i].modo === 'si') { cv++; tot += (h[i].total || 0); }
  var ef = neto > 0 ? Math.round(cv / neto * 100) : 0;
  return {vis: vis, ext: ext, neto: neto, cv: cv, sv: vis - cv, ef: ef, tot: tot};
}

// ── Botón único de marcación (inicio → fin con vendedor) ──
// Estado de la marcación de hoy: 'ninguno' | 'sola' | 'conVendedor' | 'fin'
function _estadoMarca() {
  try {
    if (_corrPendiente()) return 'pendienteCorr';
    var last = JSON.parse(localStorage.getItem('s2s_mc_last_' + APP_USER) || 'null');
    if (!last || last.fecha !== APP_FECHA) return 'ninguno';
    if (last.tipo === 'FIN') return 'fin';
    if (last.tipo === 'CONVEND') return 'conVendedor';
    if (last.tipo === 'INICIO' && last.modo === 'SOLA') return 'sola';
    return 'conVendedor'; // inicio con vendedor de una
  } catch (e) { return 'ninguno'; }
}
function _inicioHechoHoy() { return _estadoMarca() !== 'ninguno'; }
function updateMarcaBtn() {
  var lbl = ge('btn-marca-lbl'), ico = ge('btn-marca-ico');
  var est = _estadoMarca();
  if (est === 'sola') {
    // Salió sola (amarillo) → debe marcar con el vendedor cuando llegue
    if (lbl) lbl.textContent = 'Marcar con vendedor';
    if (ico) { ico.textContent = '👥'; ico.className = 'abt-ico ai-amber'; }
  } else if (est === 'conVendedor') {
    // Ya está con vendedor (verde) → siguiente es fin de ruta
    if (lbl) lbl.textContent = 'Fin de ruta con vendedor';
    if (ico) { ico.textContent = '🏁'; ico.className = 'abt-ico ai-navy'; }
  } else if (est === 'pendienteCorr') {
    // Pidió corrección: espera aprobación del supervisor
    if (lbl) lbl.textContent = 'Corrección en revisión…';
    if (ico) { ico.textContent = '⏳'; ico.className = 'abt-ico ai-amber'; }
  } else if (est === 'fin') {
    if (lbl) lbl.textContent = 'Ruta finalizada ✓';
    if (ico) { ico.textContent = '✅'; ico.className = 'abt-ico ai-green'; }
  } else {
    // Sin marcar
    if (lbl) lbl.textContent = 'Marcar inicio de ruta';
    if (ico) { ico.textContent = '📍'; ico.className = 'abt-ico ai-green'; }
  }
  // Botón "marqué con vendedor por error": solo visible estando con vendedor
  var cb = _ensureCorrBtn();
  if (cb) cb.style.display = (est === 'conVendedor') ? '' : 'none';
}
function marcaToggle() {
  var est = _estadoMarca();
  if (est === 'sola') {
    // Repregunta: evita marcar "con vendedor" por error estando sola
    asperyAsk({
      titulo:'¿El vendedor ya está contigo?',
      msg:'Marca CON vendedor solo si ya llegó y está contigo. Si lo marcas por error, tendrás que pedir una corrección a tu supervisor.',
      opciones:[
        {txt:'Sí, el vendedor ya está', sub:'Marcar con vendedor', val:'si', color:'green'},
        {txt:'No, todavía estoy sola', sub:'Volver', val:'no', color:'gray'}
      ]
    }, function(v){ if(v==='si') iniciarMarcacion('CONVEND'); });
  }
  else if (est === 'conVendedor') confirmarFinDeRuta();      // fin de ruta (con repregunta + hora)
  else if (est === 'pendienteCorr') { alert('Tu corrección está en revisión. Cuando tu supervisor la apruebe, podrás volver a marcar.'); }
  else if (est === 'fin') { alert('Ya finalizaste tu ruta de hoy. ✓'); }
  else iniciarMarcacion('INICIO');                          // primer inicio (con opciones claras)
}
// ── Botón de sincronizar: solo visible si hay relevos sin subir ──
function updateSyncBtn() {
  var n = 0;
  for (var i = 0; i < APP_PEND.length; i++) if (APP_PEND[i].estado === 'pendiente') n++;
  var b = ge('abt-sync');
  var l = ge('abt-sync-lbl');
  if (b) b.style.display = n > 0 ? '' : 'none';
  if (l) l.textContent = 'Sincronizar ' + n + ' pendiente(s)';
}

function refreshHome() {
  if (_corrPendiente()) _startCorrPoll();   // reanudar chequeo de corrección si quedó pendiente
  var h = histHoy();
  var m = metricas(h);
  updateMarcaBtn();
  updateSyncBtn();

  var ht = ge('h-total'); if (ht) ht.textContent = 'S/ ' + fmt(m.tot);
  var hu = ge('h-upd');   if (hu) hu.textContent = m.vis > 0 ? m.vis + ' visita(s) registradas' : 'Sin visitas aun';
  var e1 = ge('st-v');    if (e1) e1.textContent = m.vis;
  var e2 = ge('st-cv');   if (e2) e2.textContent = m.cv;
  var e3 = ge('st-n');    if (e3) e3.textContent = m.neto;
  var e4 = ge('st-ef');   if (e4) e4.textContent = m.ef + '%';
  var eb = ge('ef-bar');  if (eb) eb.style.width = m.ef + '%';

  var rl = ge('recent-list');
  if (rl) {
    var rec = h.slice(-3).reverse();
    if (!rec.length) {
      rl.innerHTML = '<div class="empty-state">Sin visitas aun</div>';
    } else {
      var html = '';
      for (var i = 0; i < rec.length; i++) {
        var r = rec[i];
        html += '<div class="ri"><div><p class="ri-nm">' + r.pdv + '</p>';
        html += '<p class="ri-dt">' + (r.hora || '--:--') + ' \u00b7 ' + (r.dist || '') + '</p></div>';
        html += '<span class="tag ' + (r.modo === 'si' ? 'tg-green' : 'tg-amber') + '">' + (r.modo === 'si' ? 'S/ ' + fmt(r.total) : 'Sin pedido') + '</span></div>';
      }
      rl.innerHTML = html;
    }
  }

  var ddl = ge('abt-dd-lbl');
  if (ddl) ddl.textContent = APP_DD ? ('\u2713 ' + APP_DD.dist.split(' ')[0] + ' \u00b7 ' + APP_DD.mesa) : 'Distribuidora del dia';

  try{ renderAvanceVendedor(); }catch(e){}
  actualizarConexion();
}

// ─── DISTRIBUIDORA DEL DIA ───────────────────────────────
// ─── ESTRUCTURA FFVV (vendedores por distribuidora, desde Firebase) ───
var EST_FFVV = null;   // { distribuidoraNormalizada: ["NOMBRE", ...] }
function _estNorm(s){ return String(s||'').toUpperCase().replace(/\s+/g,' ').trim(); }
function cargarEstructuraFFVV(){
  try{ var ch=localStorage.getItem('aspery_estructura_v2'); if(ch) EST_FFVV=JSON.parse(ch); }catch(e){}
  if(typeof FB_PROJECT==='undefined' || typeof FB_KEY==='undefined') return;
  if(!navigator.onLine) return;
  var url='https://firestore.googleapis.com/v1/projects/'+FB_PROJECT+'/databases/(default)/documents/estructura?pageSize=300&key='+FB_KEY;
  fetch(url).then(function(r){ return r.status===200 ? r.json() : null; }).then(function(j){
    if(!j || !j.documents) return;
    var map={};
    j.documents.forEach(function(doc){
      try{
        var f=doc.fields||{};
        var dn=f.distName ? f.distName.stringValue : '';
        var vs=f.vendedores ? JSON.parse(f.vendedores.stringValue) : [];
        if(dn) map[_estNorm(dn)]={ vend: (Array.isArray(vs)?vs:[]), fc: (f.fechaCorte?f.fechaCorte.stringValue:''), sa: (f.savedAt?f.savedAt.timestampValue:'') };
      }catch(e){}
    });
    if(Object.keys(map).length){
      EST_FFVV=map;
      try{ localStorage.setItem('aspery_estructura_v2', JSON.stringify(map)); }catch(e){}
      var dd=ge('dd-dist'); if(dd && dd.value) onDistChange();
      try{ renderAvanceVendedor(); }catch(e){}
    }
  }).catch(function(){});
}
// Devuelve la lista de vendedores para una distribuidora (match tolerante por marca/prefijo)
function _vendDe(dist){
  if(!EST_FFVV) return null;
  var D=_estNorm(dist); if(!D) return null;
  var keys=Object.keys(EST_FFVV), res=[], usados={};
  function add(entry){ var arr=(entry&&entry.vend)||[]; arr.forEach(function(v){ if(!v||!v.n) return; var k=_estNorm(v.n); if(!usados[k]){ usados[k]=1; res.push(v); } }); }
  if(EST_FFVV[D]){ add(EST_FFVV[D]); return res; }
  keys.forEach(function(k){ if(D===k || D.indexOf(k+' ')===0 || k.indexOf(D+' ')===0) add(EST_FFVV[k]); });
  if(res.length) return res;
  var t=D.split(' ')[0];
  keys.forEach(function(k){ if(k.split(' ')[0]===t) add(EST_FFVV[k]); });
  return res.length ? res : null;
}
function _infoDe(dist){
  if(!EST_FFVV) return null;
  var D=_estNorm(dist); if(!D) return null;
  var keys=Object.keys(EST_FFVV), i, k, t;
  if(EST_FFVV[D]) return EST_FFVV[D];
  for(i=0;i<keys.length;i++){ k=keys[i]; if(D===k||D.indexOf(k+' ')===0||k.indexOf(D+' ')===0) return EST_FFVV[k]; }
  t=D.split(' ')[0];
  for(i=0;i<keys.length;i++){ if(keys[i].split(' ')[0]===t) return EST_FFVV[keys[i]]; }
  return null;
}
function _avanceVend(dist, nombre){
  var vs=_vendDe(dist); if(!vs) return null;
  var N=_estNorm(nombre);
  for(var i=0;i<vs.length;i++){ if(_estNorm(vs[i].n)===N) return vs[i]; }
  return null;
}
function _fmtFechaCorte(f){
  var m=String(f||'').match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? (m[3]+'/'+m[2]+'/'+m[1]) : String(f||'');
}
function _soles(n){ try{ return (Number(n)||0).toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2}); }catch(e){ return String(Math.round((Number(n)||0)*100)/100); } }
function renderAvanceVendedor(){
  var card=ge('av-vend-card'); if(!card) return;
  if(!APP_DD || !APP_DD.vend || !APP_DD.dist){ card.style.display='none'; return; }
  var v=_avanceVend(APP_DD.dist, APP_DD.vend);
  if(!v || (!(v.q>0) && !(v.a>0))){ card.style.display='none'; return; }
  var info=_infoDe(APP_DD.dist);
  var pct=(typeof v.p==='number') ? v.p : (v.q>0 ? (v.a/v.q*100) : 0);
  var grad = pct>=100 ? 'linear-gradient(135deg,#1f8a4c,#14623a)' : (pct>=70 ? 'linear-gradient(135deg,#d9901f,#b4720f)' : 'linear-gradient(135deg,#d0493c,#9e3328)');
  var fc=info && info.fc ? info.fc : '';
  card.style.display='';
  card.innerHTML =
    '<div style="background:'+grad+';border-radius:16px;padding:15px 16px;margin-bottom:14px;color:#fff;box-shadow:0 6px 16px rgba(2,6,23,.14)">'+
      '<div style="font-size:11px;opacity:.85;letter-spacing:.4px">AVANCE DEL VENDEDOR</div>'+
      '<div style="font-size:15px;font-weight:800;margin-top:1px">'+String(APP_DD.vend)+'</div>'+
      '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:12px">'+
        '<div>'+
          '<div style="font-size:11px;opacity:.85">Cuota</div>'+
          '<div style="font-size:15px;font-weight:700">S/ '+_soles(v.q)+'</div>'+
          '<div style="font-size:11px;opacity:.85;margin-top:7px">Avance (s/IGV)</div>'+
          '<div style="font-size:15px;font-weight:700">S/ '+_soles(v.a)+'</div>'+
        '</div>'+
        '<div style="text-align:right">'+
          '<div style="font-size:11px;opacity:.85">% avance</div>'+
          '<div style="font-size:38px;font-weight:900;line-height:.95">'+(Math.round(pct*10)/10)+'%</div>'+
        '</div>'+
      '</div>'+
      (fc ? '<div style="font-size:10.5px;opacity:.82;margin-top:11px;border-top:1px solid rgba(255,255,255,.25);padding-top:7px">Última actualización · avance al '+_fmtFechaCorte(fc)+'</div>' : '')+
    '</div>';
}
// ── Buscador de vendedor (filtra por nombre o apellidos; permite escribir si no está) ──
function _vendMatch(vends, q){
  q=_estNorm(q);
  if(!q) return vends.slice(0,60);
  var starts=[], contains=[];
  vends.forEach(function(v){
    var n=_estNorm(v.n);
    if(n.indexOf(q)===0 || n.split(' ').some(function(t){ return t.indexOf(q)===0; })) starts.push(v);
    else if(n.indexOf(q)>=0) contains.push(v);
  });
  return starts.concat(contains).slice(0,60);
}
function onVendInput(scope){
  var distId=scope==='dd'?'dd-dist':'mc-dist', inpId=scope==='dd'?'dd-vend':'mc-vend', listId=scope==='dd'?'dd-vend-list':'mc-vend-list';
  var dist=ge(distId)?ge(distId).value:'', inp=ge(inpId), list=ge(listId);
  if(!inp||!list) return;
  var vends = dist ? _vendDe(dist) : null;
  if(!vends || !vends.length){ list.style.display='none'; return; }
  var m=_vendMatch(vends, inp.value||'');
  if(!m.length){ list.style.display='none'; return; }
  var h='';
  for(var i=0;i<m.length;i++) h+='<div class="vend-opt" onmousedown="pickVend(\''+scope+'\',this)">'+String(m[i].n).replace(/[<>]/g,'')+'</div>';
  list.innerHTML=h; list.style.display='';
}
function pickVend(scope, el){
  var inpId=scope==='dd'?'dd-vend':'mc-vend', listId=scope==='dd'?'dd-vend-list':'mc-vend-list';
  var inp=ge(inpId), list=ge(listId);
  if(inp) inp.value=el.textContent;
  if(list) list.style.display='none';
}
function hideVendList(scope){
  var listId=scope==='dd'?'dd-vend-list':'mc-vend-list';
  setTimeout(function(){ var l=ge(listId); if(l) l.style.display='none'; }, 180);
}
function onDistChange(){
  var l=ge('dd-vend-list'); if(l) l.style.display='none';
  var inp=ge('dd-vend'); if(inp) inp.value='';
}

// ═══ MÓDULO: Avance de vendedores (por supervisor, filtrable) ═══
function _avancesData(){
  if(!EST_FFVV) return [];
  var misDist=(typeof DIST_MAP!=='undefined'?(DIST_MAP[APP_USER]||[]):[]).map(_estNorm), out=[];
  Object.keys(EST_FFVV).forEach(function(k){
    var match = misDist.some(function(D){ return D===k || D.indexOf(k+' ')===0 || k.indexOf(D+' ')===0 || D.split(' ')[0]===k.split(' ')[0]; });
    if(!misDist.length) match=true; // si no hay mapa, mostrar todo
    if(!match) return;
    var e=EST_FFVV[k];
    (e.vend||[]).forEach(function(v){
      if(!v||!v.n) return;
      out.push({ dist:k, nombre:v.n, cod:v.c||'', cuota:(v.q||0), avance:(v.a||0),
        pct:(typeof v.p==='number'?v.p:(v.q>0?v.a/v.q*100:0)), sup:(v.s||'(sin supervisor)'), sede:(v.z||'(sin sede)'), fc:(e.fc||'') });
    });
  });
  return out;
}
function _llenarFiltro(id, valores, etiqueta){
  var s=ge(id); if(!s) return;
  var actual=s.value, h='<option value="">'+etiqueta+'</option>';
  valores.forEach(function(v){ h+='<option'+(v===actual?' selected':'')+'>'+String(v).replace(/[<>]/g,'')+'</option>'; });
  s.innerHTML=h;
}
function _s0(n){ try{ return (Number(n)||0).toLocaleString('es-PE',{maximumFractionDigits:0}); }catch(e){ return String(Math.round(Number(n)||0)); } }
function abrirAvances(){
  G('s-avances');
  try{ cargarEstructuraFFVV(); }catch(e){}
  var data=_avancesData();
  function uniq(arr){ var o={},r=[]; arr.forEach(function(x){ if(x && !o[x]){o[x]=1;r.push(x);} }); r.sort(); return r; }
  _llenarFiltro('av-f-dist', uniq(data.map(function(x){return x.dist;})), 'Distribuidora: todas');
  _llenarFiltro('av-f-sede', uniq(data.map(function(x){return x.sede;})), 'Sede: todas');
  _llenarFiltro('av-f-sup',  uniq(data.map(function(x){return x.sup;})),  'Supervisor: todos');
  renderAvances();
}
function renderAvances(){
  var cont=ge('av-list'); if(!cont) return;
  var data=_avancesData();
  var fd=ge('av-f-dist')?ge('av-f-dist').value:'', fse=ge('av-f-sede')?ge('av-f-sede').value:'', fsu=ge('av-f-sup')?ge('av-f-sup').value:'';
  var q=_estNorm(ge('av-f-buscar')?ge('av-f-buscar').value:'');
  var fil=data.filter(function(x){
    if(fd && x.dist!==fd) return false;
    if(fse && x.sede!==fse) return false;
    if(fsu && x.sup!==fsu) return false;
    if(q && _estNorm(x.nombre).indexOf(q)<0 && String(x.cod).indexOf(q)<0) return false;
    return true;
  });
  var fc=fil.length?fil[0].fc:(data.length?data[0].fc:'');
  var sub=ge('av-sub'); if(sub) sub.textContent = fc ? ('Avance al '+_fmtFechaCorte(fc)) : 'Por supervisor · tus distribuidoras';
  var kp=ge('av-kpis');
  if(kp){
    var tc=fil.reduce(function(a,x){return a+x.cuota;},0), ta=fil.reduce(function(a,x){return a+x.avance;},0), tp=tc>0?ta/tc*100:0;
    function kc(l,v,c){ return '<div style="flex:1;background:#f8fafc;border:1px solid #eef2f7;border-radius:12px;padding:9px 6px;text-align:center"><div style="font-size:10px;color:#64748b;text-transform:uppercase;letter-spacing:.3px">'+l+'</div><div style="font-size:16px;font-weight:800;color:'+(c||'#0f172a')+'">'+v+'</div></div>'; }
    kp.innerHTML = kc('Vendedores', fil.length) + kc('Avance S/', _s0(ta)) + kc('% avance',(Math.round(tp*10)/10)+'%', tp>=100?'#1f8a4c':(tp>=70?'#c97e12':'#c0392b'));
  }
  if(!fil.length){ cont.innerHTML='<div class="empty-state">Sin datos aún. Pide a tu supervisor que cargue el avance en el Cruce.</div>'; return; }
  var grupos={}, orden=[];
  fil.forEach(function(x){ if(!grupos[x.sup]){ grupos[x.sup]=[]; orden.push(x.sup); } grupos[x.sup].push(x); });
  orden.sort();
  var html='';
  orden.forEach(function(sup){
    var vs=grupos[sup]; vs.sort(function(a,b){ return a.pct-b.pct; });
    var gc=vs.reduce(function(a,x){return a+x.cuota;},0), ga=vs.reduce(function(a,x){return a+x.avance;},0), gp=gc>0?ga/gc*100:0;
    html+='<div style="margin-bottom:14px">';
    html+='<div style="display:flex;justify-content:space-between;align-items:center;background:#0f172a;color:#fff;border-radius:10px 10px 0 0;padding:9px 12px">'+
          '<div style="font-size:13px;font-weight:700">'+String(sup)+' <span style="opacity:.6;font-weight:500">('+vs.length+')</span></div>'+
          '<div style="font-size:13px;font-weight:800;color:'+(gp>=100?'#4ade80':(gp>=70?'#fbbf24':'#f87171'))+'">'+(Math.round(gp*10)/10)+'%</div></div>';
    html+='<div style="border:1px solid #eef2f7;border-top:0;border-radius:0 0 10px 10px;overflow:hidden">';
    vs.forEach(function(x){
      var col=x.pct>=100?'#1f8a4c':(x.pct>=70?'#c97e12':'#c0392b'), w=Math.max(2,Math.min(100,x.pct));
      html+='<div style="padding:9px 12px;border-bottom:1px solid #f1f5f9">'+
        '<div style="display:flex;justify-content:space-between;gap:8px"><div style="font-size:12.5px;font-weight:600;color:#0f172a">'+String(x.nombre)+'</div><div style="font-size:13px;font-weight:800;color:'+col+'">'+(Math.round(x.pct*10)/10)+'%</div></div>'+
        '<div style="font-size:10.5px;color:#94a3b8;margin:2px 0 5px">'+String(x.sede)+' · Cuota S/ '+_s0(x.cuota)+' · Avance S/ '+_s0(x.avance)+'</div>'+
        '<div style="height:5px;background:#eef2f7;border-radius:3px;overflow:hidden"><div style="height:100%;width:'+w+'%;background:'+col+'"></div></div>'+
        '</div>';
    });
    html+='</div></div>';
  });
  cont.innerHTML=html;
}

function initDD() {
  var dists = DIST_MAP[APP_USER] || [];
  var sel = ge('dd-dist');
  if (sel) {
    var opts = '<option value="">Seleccionar distribuidora</option>';
    for (var i = 0; i < dists.length; i++) opts += '<option>' + dists[i] + '</option>';
    opts += '<option>OTRA DISTRIBUIDORA</option>';
    sel.innerHTML = opts;
  }
  var ds = ge('dd-set'); var df = ge('dd-form');
  if (APP_DD) {
    if (ds) ds.style.display = 'block';
    if (df) df.style.display = 'none';
    var r1 = ge('dd-res-dist'); if (r1) r1.textContent = APP_DD.dist;
    var r2 = ge('dd-res-mesa'); if (r2) r2.textContent = 'Mesa: ' + APP_DD.mesa;
    var r3 = ge('dd-res-vend'); if (r3) r3.textContent = 'Vendedor: ' + APP_DD.vend;
  } else {
    if (ds) ds.style.display = 'none';
    if (df) df.style.display = 'block';
  }
  onDistChange();
}

function guardarDD() {
  var d = ge('dd-dist'); var m = ge('dd-mesa');
  var dist = d ? d.value : '';
  var mesa = m ? m.value : '';
  var inp = ge('dd-vend');
  var vend = inp ? (inp.value||'').trim().toUpperCase() : '';
  if (!dist) { alert('Selecciona la distribuidora'); return; }
  if (!mesa) { alert('Selecciona el tipo de mesa'); return; }
  if (!vend) { alert('Selecciona o escribe el nombre del vendedor'); return; }
  APP_DD = {dist: dist, mesa: mesa, vend: vend};
  saveDD();
  gasPost({accion: 'DIST_DIA', usuario: APP_USER, fecha: APP_FECHA, dist: dist, mesa: mesa, vendedor: vend}, null);
  refreshHome();
  G('s-home');
}

function editarDD() {
  // Mostrar el formulario y pre-cargar los valores actuales
  if (!APP_DD) return;
  var ds = ge('dd-set');  if (ds) ds.style.display = 'none';
  var df = ge('dd-form'); if (df) df.style.display = 'block';
  var dDist = ge('dd-dist'); if (dDist) dDist.value = APP_DD.dist;
  var dMesa = ge('dd-mesa'); if (dMesa) dMesa.value = APP_DD.mesa;
  onDistChange();
  var inp = ge('dd-vend'); if (inp) inp.value = APP_DD.vend || '';
}

function irARelevear() {
  if (!APP_DD && !APP_WARN_DD) {
    APP_WARN_DD = true;
    var i = ge('m-al-ico'); if (i) i.textContent = '\ud83d\ude9a';
    var t = ge('m-al-ttl'); if (t) t.textContent = 'Sin distribuidora del dia';
    var m = ge('m-al-msg'); if (m) m.textContent = 'Te recomendamos configurarla antes de relevar para asociar todos tus registros del dia. Puedes continuar sin hacerlo.';
    var b = ge('m-al-close');
    if (b) b.onclick = function() { closeModal('m-alerta'); G('s-relevo'); };
    openModal('m-alerta');
    return;
  }
  G('s-relevo');
}

// ─── RELEVO ──────────────────────────────────────────────
function initRelevo() {
  fillSubgiros();
  var w = ge('rel-dd-warn'); var inf = ge('rel-dd-info');
  if (APP_DD) {
    if (w) w.style.display = 'none';
    if (inf) inf.style.display = 'block';
    var nm = ge('rel-dd-nm');  if (nm) nm.textContent = APP_DD.dist;
    var sb = ge('rel-dd-sub'); if (sb) sb.textContent = 'Mesa: ' + APP_DD.mesa + ' \u00b7 ' + APP_DD.vend;
  } else {
    if (w) w.style.display = 'block';
    if (inf) inf.style.display = 'none';
  }
}

function fillSubgiros() {
  var sel = ge('f-sub');
  if (!sel || typeof SUBGIROS === 'undefined') return;
  if (sel.options.length > 1) return;
  var opts = '<option value="">Seleccionar</option>';
  for (var i = 0; i < SUBGIROS.length; i++) opts += '<option>' + SUBGIROS[i] + '</option>';
  sel.innerHTML = opts;
}

// ─── BUSQUEDA PDV ────────────────────────────────────────
var _pdvCache = null;
var _pdvHits  = [];

function getPDVBase() {
  if (_pdvCache) return _pdvCache;
  if (typeof BASE_PDV === 'undefined') return [];
  var ref = BASE_PDV[APP_USER];
  if (!ref) return [];
  _pdvCache = (ref === '__LIMA__') ? (BASE_PDV['__LIMA__'] || []) : ref;
  return _pdvCache;
}

function buscarPDV(q) {
  var drop = ge('pdv-drop');
  if (!q || q.length < 2) { if (drop) drop.style.display = 'none'; return; }
  var base = getPDVBase();
  var t = norm(q);
  _pdvHits = [];
  for (var i = 0; i < base.length && _pdvHits.length < 8; i++) {
    var p = base[i];
    if (norm(p[0]).indexOf(t) >= 0 || norm(p[4]).indexOf(t) >= 0 || norm(p[3]).indexOf(t) >= 0) _pdvHits.push(p);
  }
  if (!_pdvHits.length) { if (drop) drop.style.display = 'none'; return; }
  var html = '';
  for (var i = 0; i < _pdvHits.length; i++) {
    var p = _pdvHits[i];
    html += '<div class="pdv-row" onclick="selPDV(' + i + ')">';
    html += '<p class="pdv-nm">' + p[0] + '</p>';
    html += '<p class="pdv-loc">\ud83d\udccd ' + p[1] + ' \u00b7 ' + p[4] + '</p></div>';
  }
  if (drop) { drop.innerHTML = html; drop.style.display = 'block'; }
}

function selPDV(idx) {
  var p = _pdvHits[idx];
  if (!p) return;
  aplicarPDV(p);
}

function aplicarPDV(p) {
  REL_PDV = {n: p[0], d: p[1], dep: p[2], prov: p[3], dist: p[4]};
  var inp = ge('pdv-inp');  if (inp) inp.value = p[0];
  var dr  = ge('pdv-drop'); if (dr) dr.style.display = 'none';
  var sel = ge('pdv-sel');  if (sel) sel.style.display = 'block';
  var nm  = ge('pdv-sel-nm');  if (nm) nm.textContent = p[0];
  var lc  = ge('pdv-sel-loc'); if (lc) lc.textContent = p[1];
  var tg  = ge('pdv-sel-tags');
  if (tg) tg.innerHTML = '<span class="tag tg-teal">' + p[4] + '</span> <span class="tag tg-blue">' + p[3] + '</span> <span class="tag tg-gray">' + p[2] + '</span>';
  var np = ge('np-panel'); if (np) np.style.display = 'none';
  var bn = ge('btn-np');   if (bn) bn.textContent = '\uff0b Crear nuevo punto de venta';
  REL_NP = false;
}

function limpiarPDV() {
  REL_PDV = null;
  var inp = ge('pdv-inp');  if (inp) inp.value = '';
  var sel = ge('pdv-sel');  if (sel) sel.style.display = 'none';
  var dr  = ge('pdv-drop'); if (dr) dr.style.display = 'none';
}

function toggleNP() {
  REL_NP = !REL_NP;
  var np = ge('np-panel'); if (np) np.style.display = REL_NP ? 'block' : 'none';
  var bn = ge('btn-np');   if (bn) bn.textContent = REL_NP ? '\u2715 Cancelar' : '\uff0b Crear nuevo punto de venta';
  if (REL_NP) fillGeoDeptos();
}

function fillGeoDeptos() {
  var geo = GEO_MAP[APP_USER] || {};
  var sel = ge('np-dep');
  if (!sel) return;
  var deps = Object.keys(geo).sort();
  var opts = '<option value="">Seleccionar</option>';
  for (var i = 0; i < deps.length; i++) opts += '<option>' + deps[i] + '</option>';
  sel.innerHTML = opts;
  var ps = ge('np-prov'); if (ps) { ps.innerHTML = '<option value="">Primero departamento</option>'; ps.disabled = true; }
  var ds = ge('np-dist'); if (ds) { ds.innerHTML = '<option value="">Primero provincia</option>'; ds.disabled = true; }
  if (deps.length === 1) { sel.value = deps[0]; fillProv(deps[0]); }
}

function fillProv(dep) {
  var geo = GEO_MAP[APP_USER] || {};
  var ps = ge('np-prov'); var ds = ge('np-dist');
  var provs = dep ? Object.keys(geo[dep] || {}).sort() : [];
  if (ps) {
    var opts = '<option value="">Seleccionar</option>';
    for (var i = 0; i < provs.length; i++) opts += '<option>' + provs[i] + '</option>';
    ps.innerHTML = opts;
    ps.disabled = !provs.length;
  }
  if (ds) { ds.innerHTML = '<option value="">Primero provincia</option>'; ds.disabled = true; }
}

function fillDist(dep, prov) {
  var geo = GEO_MAP[APP_USER] || {};
  var ds = ge('np-dist');
  var dists = (dep && prov && geo[dep] && geo[dep][prov]) ? geo[dep][prov].slice().sort() : [];
  if (ds) {
    var opts = '<option value="">Seleccionar</option>';
    for (var i = 0; i < dists.length; i++) opts += '<option>' + dists[i] + '</option>';
    ds.innerHTML = opts;
    ds.disabled = !dists.length;
  }
}

function crearPDV() {
  var n   = (ge('np-nm').value || '').trim().toUpperCase();
  var d   = (ge('np-dir').value || '').trim().toUpperCase();
  var dep = ge('np-dep').value || '';
  var pv  = ge('np-prov').value || '';
  var dst = ge('np-dist').value || '';
  if (!n || !d || !dep || !pv || !dst) { alert('Completa todos los campos del nuevo PDV'); return; }
  var np = [n, d, dep, pv, dst];
  if (!_pdvCache) _pdvCache = [];
  _pdvCache.unshift(np);
  gasPost({accion: 'NUEVO_PDV', usuario: APP_USER, nombre: n, dir: d, dep: dep, prov: pv, dist: dst}, null);
  aplicarPDV(np);
  var f1 = ge('np-nm'); if (f1) f1.value = '';
  var f2 = ge('np-dir'); if (f2) f2.value = '';
}

// ─── MODO SI/NO ──────────────────────────────────────────
function setModo(m) {
  REL_MODO = m;
  REL_CAUSAL = null;
  var ts = ge('tog-si'); if (ts) ts.className = 'tog' + (m === 'si' ? ' si' : '');
  var tn = ge('tog-no'); if (tn) tn.className = 'tog' + (m === 'no' ? ' no' : '');
  var pp = ge('p-prod'); if (pp) pp.style.display = m === 'si' ? 'block' : 'none';
  var pn = ge('p-no');   if (pn) pn.style.display = m === 'no' ? 'block' : 'none';
  if (m === 'no') {
    renderCausales();
    var cs = ge('caus-sel'); if (cs) cs.value = '';
    var cd = ge('caus-detail'); if (cd) { cd.innerHTML = ''; cd.style.display = 'none'; }
  }
}

// ─── BUSQUEDA SKU (pedido) ───────────────────────────────
var _skuHits = [];

function buscarSKU(q) {
  var drop = ge('sku-drop');
  if (!q || q.length < 2) { if (drop) drop.style.display = 'none'; return; }
  var t = norm(q);
  var ya = {};
  for (var i = 0; i < REL_PEDIDO.length; i++) ya[REL_PEDIDO[i].e] = true;
  _skuHits = [];
  for (var i = 0; i < CATALOGO.length && _skuHits.length < 6; i++) {
    var p = CATALOGO[i];
    if (!ya[p.e] && (norm(p.n).indexOf(t) >= 0 || p.e.indexOf(t) >= 0 || norm(p.m).indexOf(t) >= 0)) _skuHits.push(p);
  }
  if (!_skuHits.length) { if (drop) drop.style.display = 'none'; return; }
  var html = '';
  for (var i = 0; i < _skuHits.length; i++) {
    var p = _skuHits[i];
    html += '<div class="pdv-row" onclick="addSKU(' + i + ')">';
    html += '<p class="pdv-nm">' + p.n + '</p>';
    html += '<p class="pdv-loc">' + p.m + ' \u00b7 ' + p.e + '</p></div>';
  }
  if (drop) { drop.innerHTML = html; drop.style.display = 'block'; }
}

function addSKU(idx) {
  var p = _skuHits[idx];
  if (!p) return;
  REL_PEDIDO.push({e: p.e, n: p.n, m: p.m, qty: 1, price: 0});
  var inp = ge('sku-inp'); if (inp) inp.value = '';
  var dr = ge('sku-drop'); if (dr) dr.style.display = 'none';
  renderPedido();
}

function renderPedido() {
  var ew = ge('ped-empty'); var pw = ge('ped-wrap');
  if (!REL_PEDIDO.length) {
    if (ew) ew.style.display = 'block';
    if (pw) pw.style.display = 'none';
    var pl0 = ge('prod-lbl'); if (pl0) pl0.textContent = 'Agrega productos';
    return;
  }
  if (ew) ew.style.display = 'none';
  if (pw) pw.style.display = 'block';
  var body = ge('ped-body');
  if (body) {
    var html = '';
    for (var i = 0; i < REL_PEDIDO.length; i++) {
      var p = REL_PEDIDO[i];
      html += '<tr>';
      html += '<td class="ped-nm">' + p.n + '</td>';
      html += '<td><div class="qty-row">';
      html += '<button class="qbtn" onclick="chgQ(' + i + ',-1)">\u2212</button>';
      html += '<input class="qty-inp" value="' + p.qty + '" onchange="setQ(' + i + ',this.value)" inputmode="numeric"/>';
      html += '<button class="qbtn" onclick="chgQ(' + i + ',1)">+</button>';
      html += '</div></td>';
      html += '<td><input class="price-inp" value="' + (p.price || '') + '" placeholder="0.00" onchange="setP(' + i + ',this.value)" inputmode="decimal"/></td>';
      html += '<td class="ped-tot-cell">' + fmt(p.qty * (p.price || 0)) + '</td>';
      html += '<td><button class="del-btn" onclick="remSKU(' + i + ')">\ud83d\uddd1</button></td>';
      html += '</tr>';
    }
    body.innerHTML = html;
  }
  var tot = 0;
  for (var i = 0; i < REL_PEDIDO.length; i++) tot += REL_PEDIDO[i].qty * (REL_PEDIDO[i].price || 0);
  var pt = ge('ped-tot'); if (pt) pt.textContent = fmt(tot);
  var pc = ge('ped-cnt'); if (pc) pc.textContent = REL_PEDIDO.length + ' SKU(s)';
  var pl = ge('prod-lbl'); if (pl) pl.textContent = REL_PEDIDO.length + ' SKUs \u00b7 S/ ' + fmt(tot);
}

function chgQ(i, d) { REL_PEDIDO[i].qty = Math.max(1, REL_PEDIDO[i].qty + d); renderPedido(); }
function setQ(i, v) { REL_PEDIDO[i].qty = Math.max(1, parseInt(v, 10) || 1); renderPedido(); }
function setP(i, v) { REL_PEDIDO[i].price = parseFloat(v) || 0; renderPedido(); }
function remSKU(i)  { REL_PEDIDO.splice(i, 1); renderPedido(); }

// ═══════════════════════════════════════════════════════════
// MODULO: REGISTRO DE STOCK POR DISTRIBUIDORA (sabados)
// ═══════════════════════════════════════════════════════════
var STK_DIST  = null;   // distribuidora seleccionada
var STK_ITEMS = [];     // [{e,n,m,c,t,qty}]
var _stkHits  = [];

// Sabado = getDay() === 6
function esSabado(f) {
  try { return new Date((f || APP_FECHA) + 'T12:00:00').getDay() === 6; }
  catch (e) { return false; }
}
// Alertas de stock: disponibles cualquier día (un quiebre puede pasar en cualquier momento)
function stockHabilitado() { return true; }

// Distribuidoras del usuario: promotor -> las suyas; supervisor -> union de su equipo
function distsStock() {
  if (esSup(APP_USER)) {
    var proms = SUP_MAP[APP_USER] || [];
    var set = {};
    for (var i = 0; i < proms.length; i++) {
      var ds = DIST_MAP[proms[i]] || [];
      for (var j = 0; j < ds.length; j++) set[ds[j]] = true;
    }
    return Object.keys(set).sort();
  }
  return (DIST_MAP[APP_USER] || []).slice();
}

// ── Cola local de pendientes de stock (sobrevive sin conexion) ──
function stkPendKey() { return 's2s_stkpend_' + APP_USER; }
function loadStkPend() { try { return JSON.parse(localStorage.getItem(stkPendKey()) || '[]'); } catch (e) { return []; } }
function saveStkPend(a) { try { localStorage.setItem(stkPendKey(), JSON.stringify(a)); } catch (e) {} }
function flushStkPend() {
  var arr = loadStkPend();
  if (!arr.length || !navigator.onLine) return;
  for (var i = 0; i < arr.length; i++) {
    if (arr[i].estado !== 'pendiente') continue;
    (function(item) {
      gasPost({accion: 'GUARDAR_STOCK', filas: item.filas}, function(ok) {
        if (ok) { item.estado = 'enviado'; saveStkPend(arr); }
      });
    })(arr[i]);
  }
}

function initStock() {
  flushStkPend();
  STK_DIST = null; STK_ITEMS = [];
  var sub = ge('stk-sub'); if (sub) sub.textContent = APP_USER + ' \u00b7 ' + fmtS(APP_FECHA);
  var gate = ge('stk-gate'); var body = ge('stk-body');
  if (!stockHabilitado()) {
    if (gate) gate.style.display = 'block';
    if (body) body.style.display = 'none';
    return;
  }
  if (gate) gate.style.display = 'none';
  if (body) body.style.display = 'block';
  // Precargar la distribuidora del inicio de ruta (editable: puede tocar otra)
  try {
    var last = JSON.parse(localStorage.getItem('s2s_mc_last_' + APP_USER) || 'null');
    if (last && last.dist && distsStock().indexOf(last.dist) >= 0) STK_DIST = last.dist;
  } catch (e) {}
  renderStockDists();
  if (STK_DIST) {
    var w2 = ge('stk-search-wrap'); if (w2) w2.style.display = 'block';
    var l2 = ge('stk-dist-sel'); if (l2) l2.textContent = STK_DIST;
  } else {
    var wrap = ge('stk-search-wrap'); if (wrap) wrap.style.display = 'none';
  }
  var sinp = ge('stk-sku-inp'); if (sinp) sinp.value = '';
  var sdrop = ge('stk-sku-drop'); if (sdrop) sdrop.style.display = 'none';
  renderStock();
}

function renderStockDists() {
  var cont = ge('stk-dist-list'); if (!cont) return;
  var dists = distsStock();
  if (!dists.length) { cont.innerHTML = '<div class="empty-state" style="padding:14px">No tienes distribuidoras asociadas.</div>'; return; }
  var html = '';
  for (var i = 0; i < dists.length; i++) {
    var d = dists[i];
    var on = (d === STK_DIST) ? ' stk-dist-on' : '';
    html += '<button type="button" class="stk-dist-btn' + on + '" onclick="selStockDist(' + i + ')">' + d + '</button>';
  }
  cont.innerHTML = html;
}

function selStockDist(idx) {
  var dists = distsStock();
  var d = dists[idx]; if (!d) return;
  STK_DIST = d;
  renderStockDists();
  var wrap = ge('stk-search-wrap'); if (wrap) wrap.style.display = 'block';
  var lbl = ge('stk-dist-sel'); if (lbl) lbl.textContent = d;
}

function buscarStockSKU(q) {
  var drop = ge('stk-sku-drop');
  if (!q || q.length < 2) { if (drop) drop.style.display = 'none'; return; }
  var t = norm(q);
  var ya = {};
  for (var i = 0; i < STK_ITEMS.length; i++) ya[STK_ITEMS[i].e] = true;
  _stkHits = [];
  for (var i = 0; i < CATALOGO.length && _stkHits.length < 6; i++) {
    var p = CATALOGO[i];
    if (!ya[p.e] && (norm(p.n).indexOf(t) >= 0 || p.e.indexOf(t) >= 0 || norm(p.m).indexOf(t) >= 0)) _stkHits.push(p);
  }
  if (!_stkHits.length) { if (drop) drop.style.display = 'none'; return; }
  var html = '';
  for (var i = 0; i < _stkHits.length; i++) {
    var p = _stkHits[i];
    html += '<div class="pdv-row" onclick="addStockSKU(' + i + ')">';
    html += '<p class="pdv-nm">' + p.n + '</p>';
    html += '<p class="pdv-loc">' + p.m + ' \u00b7 ' + p.e + '</p></div>';
  }
  if (drop) { drop.innerHTML = html; drop.style.display = 'block'; }
}

function addStockSKU(idx) {
  var p = _stkHits[idx]; if (!p) return;
  STK_ITEMS.push({e: p.e, n: p.n, m: p.m, c: p.c, t: p.t, qty: 0, estado: 'quiebre'});
  var inp = ge('stk-sku-inp'); if (inp) inp.value = '';
  var dr = ge('stk-sku-drop'); if (dr) dr.style.display = 'none';
  renderStock();
}

function renderStock() {
  var ew = ge('stk-empty'); var pw = ge('stk-wrap');
  if (!STK_ITEMS.length) {
    if (ew) ew.style.display = 'block';
    if (pw) pw.style.display = 'none';
    var b0 = ge('stk-btn-rev'); if (b0) b0.disabled = true;
    var c0 = ge('stk-cnt'); if (c0) c0.textContent = '0 SKU(s)';
    return;
  }
  if (ew) ew.style.display = 'none';
  if (pw) pw.style.display = 'block';
  var body = ge('stk-body-rows');
  if (body) {
    var html = '';
    for (var i = 0; i < STK_ITEMS.length; i++) {
      var p = STK_ITEMS[i];
      var est = p.estado || 'quiebre';
      html += '<tr>';
      html += '<td class="ped-nm">' + p.n + '<div style="font-size:11px;color:var(--t2)">' + p.m + '</div></td>';
      html += '<td>';
      html += '<div style="display:flex;gap:6px' + (est==='pre'?';margin-bottom:6px':'') + '">';
      html += '<button type="button" class="alk-b' + (est==='quiebre'?' alk-q':'') + '" onclick="setStkEstado(' + i + ',\'quiebre\')">Quiebre</button>';
      html += '<button type="button" class="alk-b' + (est==='pre'?' alk-p':'') + '" onclick="setStkEstado(' + i + ',\'pre\')">Prequiebre</button>';
      html += '</div>';
      if (est === 'pre') {
        html += '<div class="qty-row" style="justify-content:flex-start"><span style="font-size:11px;color:var(--t2);margin-right:6px">Quedan:</span><button class="qbtn" onclick="chgStkQ(' + i + ',-1)">\u2212</button><input class="qty-inp" value="' + p.qty + '" onchange="setStkQ(' + i + ',this.value)" inputmode="numeric"/><button class="qbtn" onclick="chgStkQ(' + i + ',1)">+</button></div>';
      }
      html += '</td>';
      html += '<td><button class="del-btn" onclick="remStkSKU(' + i + ')">\ud83d\uddd1</button></td>';
      html += '</tr>';
    }
    body.innerHTML = html;
  }
  var c = ge('stk-cnt'); if (c) c.textContent = STK_ITEMS.length + ' SKU(s)';
  var b = ge('stk-btn-rev'); if (b) b.disabled = false;
}

// Cambiar estado de alerta de un SKU: quiebre (0 und) o prequiebre (indica unidades)
function setStkEstado(i, est) {
  if (!STK_ITEMS[i]) return;
  STK_ITEMS[i].estado = est;
  if (est === 'quiebre') STK_ITEMS[i].qty = 0;
  else if (!(STK_ITEMS[i].qty > 0)) STK_ITEMS[i].qty = 1;
  renderStock();
}

// Unidades pueden ser 0 (0 = quiebre, dato valido)
function chgStkQ(i, d) { STK_ITEMS[i].qty = Math.max(0, (parseInt(STK_ITEMS[i].qty, 10) || 0) + d); renderStock(); }
function setStkQ(i, v) { STK_ITEMS[i].qty = Math.max(0, parseInt(v, 10) || 0); renderStock(); }
function remStkSKU(i)  { STK_ITEMS.splice(i, 1); renderStock(); }

function revisarStock() {
  if (!STK_DIST) { alert('Selecciona una distribuidora'); return; }
  if (!STK_ITEMS.length) { alert('Agrega al menos un SKU'); return; }
  var html = '';
  html += '<div class="rev-item"><p class="rev-lbl">Distribuidora</p><p class="rev-val">' + STK_DIST + '</p><p class="rev-sub">' + APP_USER + ' \u00b7 ' + fmtS(APP_FECHA) + '</p></div>';
  var quiebres = 0;
  html += '<div class="rev-item rev-green"><p class="rev-lbl">Stock reportado (' + STK_ITEMS.length + ' SKU)</p>';
  for (var i = 0; i < STK_ITEMS.length; i++) {
    var p = STK_ITEMS[i];
    if (p.qty === 0) quiebres++;
    html += '<p class="rev-sub">' + p.n + ' \u2014 <strong>' + p.qty + ' und</strong>' + (p.qty === 0 ? ' \u26a0\ufe0f' : '') + '</p>';
  }
  html += '</div>';
  if (quiebres > 0) html += '<div class="rev-item rev-red"><p class="rev-lbl">Alerta de quiebres</p><p class="rev-val" style="color:#DC2626">' + quiebres + ' SKU en 0 unidades</p></div>';
  var cont = ge('stk-rev-body'); if (cont) cont.innerHTML = html;
  openModal('m-stock-rev');
}

function enviarStock() {
  if (!STK_DIST || !STK_ITEMS.length) { closeModal('m-stock-rev'); return; }
  var id = String(Date.now());
  var fch = APP_FECHA; var hr = hora();
  // Fila: [ID,Fecha,Hora,Usuario,Distribuidora,EAN,Producto,Marca,Categoria,TopTier,Unidades]
  var filas = [];
  for (var i = 0; i < STK_ITEMS.length; i++) {
    var it = STK_ITEMS[i];
    filas.push([id, fch, hr, APP_USER, STK_DIST, it.e, it.n, it.m, it.c || '', it.t || '', it.qty]);
  }
  // Guardar en pendientes ANTES de enviar (no perder si falla)
  var pend = loadStkPend();
  pend.push({id: id, estado: 'pendiente', filas: filas});
  saveStkPend(pend);
  var nSku = STK_ITEMS.length, dist = STK_DIST;
  closeModal('m-stock-rev');
  gasPost({accion: 'GUARDAR_STOCK', filas: filas}, function(ok) {
    var p = loadStkPend();
    for (var i = 0; i < p.length; i++) if (p[i].id === id) p[i].estado = ok ? 'enviado' : 'pendiente';
    saveStkPend(p);
    if (ok) alert('\u2705 Alerta enviada: ' + nSku + ' SKU(s) en ' + dist + '.');
    else    alert('\u26a0\ufe0f Sin conexion. El reporte quedo guardado y se enviara al reconectar.');
    STK_DIST = null; STK_ITEMS = [];
    G('s-home');
  });
}

// ═══════════════════════════════════════════════════════════
// MODULO: MARCACION DE INICIO / FIN (foto + GPS + hora servidor)
// ═══════════════════════════════════════════════════════════
var MC_TIPO='INICIO', MC_MODO='VENDEDOR', MC_STREAM=null, MC_RAW=null, MC_PHOTO=null;
var MC_LAT='', MC_LNG='', MC_ACC='', MC_UBIC='';
var MC_SRV_TS=null, MC_EQ_TS=null, MC_DELTA=0, MC_ALTERADA=false, MC_SRV_OK=false;
var MC_FECHA='', MC_HORA='', MC_BAT='';
var MC_DIST='', MC_VEND='', MC_MESA='';

function mcFecha(iso){ if(!iso) return ''; var p=iso.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; }
function mcHora(hms){ if(!hms) return ''; var p=hms.split(':'); var h=parseInt(p[0],10)||0; var ap=h>=12?'p. m.':'a. m.'; var hh=h%12; if(hh===0)hh=12; return ('0'+hh).slice(-2)+':'+(p[1]||'00')+' '+ap; }
function setMC(id,txt){ var e=ge(id); if(e) e.textContent=txt; }

// Cola offline de marcaciones
function mcPendKey(){ return 's2s_mcpend_'+APP_USER; }
function mcLoadPend(){ try{ return JSON.parse(localStorage.getItem(mcPendKey())||'[]'); }catch(e){ return []; } }
function mcSavePend(a){ try{ localStorage.setItem(mcPendKey(), JSON.stringify(a)); }catch(e){} }
function mcFlushPend(){
  var arr=mcLoadPend(); if(!arr.length||!navigator.onLine) return;
  for(var i=0;i<arr.length;i++){ if(arr[i].estado!=='pendiente') continue;
    (function(it){ gasPost(it.payload, function(ok){ if(ok){ it.estado='enviado'; mcSavePend(arr); } }); })(arr[i]);
  }
}

// ── Diálogo de confirmación con opciones claras (reutilizable, marca Aspery) ──
function asperyAsk(cfg, cb){
  var prev=document.getElementById('apk-ask-ov'); if(prev){ try{document.body.removeChild(prev);}catch(e){} }
  var colors={green:'#16A34A',amber:'#F59E0B',navy:'#051D3A',gray:'#64748B',blue:'#0EA5F9'};
  var ov=document.createElement('div'); ov.id='apk-ask-ov';
  ov.style.cssText='position:fixed;inset:0;background:rgba(5,29,58,.72);display:flex;align-items:center;justify-content:center;padding:22px;z-index:99999;font-family:-apple-system,system-ui,sans-serif';
  var box=document.createElement('div');
  box.style.cssText='background:#fff;border-radius:18px;max-width:380px;width:100%;padding:24px 22px;box-shadow:0 20px 50px rgba(0,0,0,.35)';
  var h='<div style="font-size:18px;font-weight:800;color:#051D3A;margin-bottom:8px">'+(cfg.titulo||'')+'</div>';
  if(cfg.msg) h+='<div style="font-size:14px;color:#475569;line-height:1.5;margin-bottom:18px">'+cfg.msg+'</div>';
  box.innerHTML=h;
  (cfg.opciones||[]).forEach(function(op){
    var b=document.createElement('button'); var c=colors[op.color]||colors.blue;
    b.style.cssText='display:block;width:100%;text-align:left;padding:13px 15px;margin-top:10px;border-radius:12px;border:2px solid '+c+';background:'+c+';color:#fff;font-size:15px;font-weight:700;cursor:pointer';
    if(op.color==='gray'){ b.style.background='#fff'; b.style.color='#475569'; b.style.borderColor='#CBD5E1'; }
    b.innerHTML=op.txt+(op.sub?('<div style="font-size:12px;font-weight:500;opacity:.85;margin-top:2px">'+op.sub+'</div>'):'');
    b.onclick=function(){ try{document.body.removeChild(ov);}catch(e){} cb(op.val); };
    box.appendChild(b);
  });
  ov.appendChild(box); document.body.appendChild(ov);
}
function _horaLocalTxt(){ var d=new Date(); var h=d.getHours(),m=d.getMinutes(); var ap=h>=12?'p. m.':'a. m.'; var hh=h%12; if(hh===0)hh=12; return hh+':'+('0'+m).slice(-2)+' '+ap; }

// ─── CORRECCIÓN DE MARCACIÓN (la promotora pide rebote al supervisor) ───────
function _corrPendiente(){ try{ var p=JSON.parse(localStorage.getItem('s2s_corr_pend_'+APP_USER)||'null'); return !!(p && p.fecha===APP_FECHA); }catch(e){ return false; } }

function _ensureCorrBtn(){
  var ex=document.getElementById('btn-corregir'); if(ex) return ex;
  var marca=document.getElementById('btn-marca'); if(!marca || !marca.parentNode) return null;
  var b=document.createElement('button');
  b.id='btn-corregir'; b.type='button'; b.className='abt'; b.style.marginTop='8px'; b.style.display='none';
  b.onclick=pedirCorreccionMarca;
  b.innerHTML='<div class="abt-ico ai-amber">↩️</div><span class="abt-lbl">Marqué con vendedor por error</span>';
  marca.parentNode.insertBefore(b, marca.nextSibling);
  return b;
}

function pedirCorreccionMarca(){
  var last=null; try{ last=JSON.parse(localStorage.getItem('s2s_mc_last_'+APP_USER)||'null'); }catch(e){}
  if(!last || last.tipo!=='CONVEND' || !last.id){ alert('No hay una marcación "con vendedor" de hoy para corregir.'); return; }
  var sup = (typeof supervisorDe==='function') ? supervisorDe(APP_USER) : '';
  asperyAsk({
    titulo:'¿Pedir corrección?',
    msg:'Tu supervisor revisará y, si aprueba, se anulará tu marca "con vendedor" para que vuelvas a marcar correctamente.',
    opciones:[
      {txt:'Sí, pedir corrección', sub:(sup?('Avisar a '+sup):'Enviar al supervisor'), val:'si', color:'amber'},
      {txt:'No, cancelar', val:'no', color:'gray'}
    ]
  }, function(v){
    if(v!=='si') return;
    var payload={ accion:'SOLICITAR_CORRECCION_MARCA', usuario:APP_USER, supervisor:sup,
                  id_marca:last.id, tipo_marca:'CONVEND', motivo:'Marcó con vendedor estando sola' };
    gasPost(payload, function(ok){
      if(!ok){ alert('No se pudo enviar la solicitud. Revisa tu señal e inténtalo de nuevo.'); return; }
      try{ localStorage.setItem('s2s_corr_pend_'+APP_USER, JSON.stringify({idMarca:last.id, fecha:APP_FECHA})); }catch(e){}
      _startCorrPoll();
      refreshHome();
      alert('✓ Solicitud enviada'+(sup?(' a '+sup):'')+'.\n\nEspera la aprobación. En cuanto tu supervisor la apruebe, podrás volver a marcar.');
    });
  });
}

var _CORR_TIMER=null;
function _startCorrPoll(){
  if(_CORR_TIMER) return;
  _CORR_TIMER=setInterval(revisarCorreccion, 30000);
  setTimeout(revisarCorreccion, 2000);
}
function revisarCorreccion(){
  if(!_corrPendiente()){ if(_CORR_TIMER){ clearInterval(_CORR_TIMER); _CORR_TIMER=null; } return; }
  if(!navigator.onLine) return;
  var pend=null; try{ pend=JSON.parse(localStorage.getItem('s2s_corr_pend_'+APP_USER)||'null'); }catch(e){}
  if(!pend || !pend.idMarca) return;
  gasGet({accion:'correcciones_marca', promotora:APP_USER}, function(r){
    if(!r || r.status!=='ok' || !r.filas) return;
    var estado='';
    for(var i=0;i<r.filas.length;i++){
      // CAB_CORR: [0]ID [2]Promotora [4]ID Marcacion [7]Estado
      if(String(r.filas[i][4])===String(pend.idMarca) && String(r.filas[i][7]).toUpperCase()!=='PENDIENTE'){
        estado=String(r.filas[i][7]||'').toUpperCase(); break;
      }
    }
    if(estado==='APROBADA'){
      // Rebote aprobado: vuelve al estado "sola" para re-marcar con la foto correcta
      var lastN=null; try{ lastN=JSON.parse(localStorage.getItem('s2s_mc_last_'+APP_USER)||'null'); }catch(e){}
      var base={fecha:APP_FECHA, tipo:'INICIO', modo:'SOLA', dist:(lastN&&lastN.dist)||'', vend:(lastN&&lastN.vend)||'', id:''};
      try{ localStorage.setItem('s2s_mc_last_'+APP_USER, JSON.stringify(base)); }catch(e){}
      try{ localStorage.removeItem('s2s_corr_pend_'+APP_USER); }catch(e){}
      if(_CORR_TIMER){ clearInterval(_CORR_TIMER); _CORR_TIMER=null; }
      refreshHome();
      alert('✅ Tu supervisor aprobó la corrección.\n\nYa puedes marcar "con vendedor" correctamente cuando el vendedor esté contigo.');
    } else if(estado==='RECHAZADA'){
      try{ localStorage.removeItem('s2s_corr_pend_'+APP_USER); }catch(e){}
      if(_CORR_TIMER){ clearInterval(_CORR_TIMER); _CORR_TIMER=null; }
      refreshHome();
      alert('Tu supervisor no aprobó la corrección. Tu marca "con vendedor" se mantiene.');
    }
  });
}

// ─── ANULACIÓN DESDE EL PANEL: el jefe/supervisor anuló una marca → la promotora re-marca ───
function _anulDone(){ try{ return JSON.parse(localStorage.getItem('s2s_anul_done_'+APP_USER)||'[]'); }catch(e){ return []; } }
function _anulMark(id){ try{ var a=_anulDone(); if(a.indexOf(id)<0){ a.push(id); localStorage.setItem('s2s_anul_done_'+APP_USER, JSON.stringify(a.slice(-50))); } }catch(e){} }
function _revertMarcaPorTipo(tipo){
  var key='s2s_mc_last_'+APP_USER;
  var last=null; try{ last=JSON.parse(localStorage.getItem(key)||'null'); }catch(e){}
  if(tipo==='FIN'){            // se anuló el fin → vuelve a "con vendedor" para re-marcar fin
    if(last && last.fecha===APP_FECHA){ last.tipo='CONVEND'; try{ localStorage.setItem(key, JSON.stringify(last)); }catch(e){} }
  } else if(tipo==='CONVEND'){ // se anuló "con vendedor" → vuelve a "sola"
    if(last && last.fecha===APP_FECHA){ last.tipo='INICIO'; last.modo='SOLA'; try{ localStorage.setItem(key, JSON.stringify(last)); }catch(e){} }
  } else {                     // se anuló el inicio → sin marcar (re-marca desde cero)
    try{ localStorage.removeItem(key); }catch(e){}
  }
}
function revisarAnulacionJefe(){
  if(!APP_USER || !navigator.onLine) return;
  gasGet({accion:'correcciones_marca', promotora:APP_USER, estado:'ANULADA_JEFE'}, function(r){
    if(!r || r.status!=='ok' || !r.filas || !r.filas.length) return;
    var done=_anulDone(), pick=null;
    for(var i=0;i<r.filas.length;i++){
      var f=r.filas[i];
      var idC=String(f[0]||''), fechaC=String(f[1]||'');
      if(fechaC.indexOf(APP_FECHA)!==0) continue;   // solo de hoy
      if(done.indexOf(idC)>=0) continue;            // ya procesada
      if(!pick || idC>String(pick[0])) pick=f;
    }
    if(!pick) return;
    var idP=String(pick[0]||''), tipoP=String(pick[5]||'').toUpperCase();
    _anulMark(idP);
    _revertMarcaPorTipo(tipoP);
    try{ localStorage.removeItem('s2s_corr_pend_'+APP_USER); }catch(e){}
    if(_CORR_TIMER){ clearInterval(_CORR_TIMER); _CORR_TIMER=null; }
    refreshHome();
    var etq = tipoP==='FIN' ? 'fin de ruta' : (tipoP==='CONVEND' ? 'con vendedor' : 'inicio de ruta');
    alert('Tu supervisor anuló tu marcación de "'+etq+'".\n\nPor favor vuélvela a marcar con la foto correcta.');
  });
}

// ─── SUPERVISIÓN MOVIDA AL DASHBOARD: el app ya no muestra el módulo de supervisor ───
function supRedirect(){
  var el=ge('s-sup');
  if(el){
    el.innerHTML='<div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center;background:#051D3A;color:#fff">'
      +'<div style="font-size:30px;font-weight:800;margin-bottom:12px">Asper<span style="color:#0EA5F9">y</span></div>'
      +'<div style="font-size:18px;font-weight:700;margin-bottom:14px">La supervisión ahora está en el panel web</div>'
      +'<p style="font-size:14px;color:#CBD5E1;line-height:1.6;max-width:320px">Toda tu gestión —equipo, aprobaciones y rebotes— está en <b>Seguimiento y Control Aspery</b> (el panel web). Ingresa ahí con tu mismo usuario y contraseña.</p>'
      +'<button onclick="ejecutarSalida()" style="margin-top:26px;background:#0EA5F9;color:#fff;border:none;border-radius:10px;padding:13px 26px;font-size:15px;font-weight:700;cursor:pointer">Entendido</button>'
      +'</div>';
  }
  G('s-sup');
}

// ── Validación de FIN DE RUTA (repregunta + aviso por hora, corte 12:00 m.) ──
function confirmarFinDeRuta(){
  var temprano = (new Date().getHours() < 12);
  asperyAsk({
    titulo: temprano ? '¿Cerrar ruta tan temprano?' : 'Confirmar fin de ruta',
    msg: temprano
      ? ('Son las '+_horaLocalTxt()+'. El fin de ruta normalmente se marca pasado el mediodía. ¿Segura que ya terminaste tu ruta de hoy? Al confirmar cierras tu día y no podrás marcar más.')
      : ('¿Confirmas que vas a marcar tu FIN de ruta? Ya no podrás marcar más por hoy.'),
    opciones:[
      {txt:'No, todavía sigo en ruta', val:'no', color:'gray'},
      {txt: temprano ? 'Sí, ya terminé — cerrar ruta' : 'Sí, es mi fin de ruta', val:'si', color:'navy'}
    ]
  }, function(v){ if(v==='si') iniciarMarcacion('FIN'); });
}

function iniciarMarcacion(tipo){
  MC_TIPO = (tipo==='FIN') ? 'FIN' : (tipo==='CONVEND' ? 'CONVEND' : 'INICIO');
  MC_RAW=null; MC_PHOTO=null; MC_LAT=''; MC_LNG=''; MC_UBIC=''; MC_SRV_OK=false; MC_ALTERADA=false;
  if(MC_TIPO==='INICIO'){
    // Inicio con opciones CLARAS: con vendedor o sola (esperando al vendedor)
    asperyAsk({
      titulo:'¿Cómo vas a iniciar tu ruta?',
      msg:'Elige según tu situación ahora mismo:',
      opciones:[
        {txt:'👥 Marcar CON vendedor', sub:'El vendedor ya está conmigo', val:'VENDEDOR', color:'green'},
        {txt:'🧍‍♀️ Marcar SOLA', sub:'Esperando al vendedor', val:'SOLA', color:'amber'}
      ]
    }, function(v){
      if(!v) return;
      MC_MODO = (v==='VENDEDOR') ? 'VENDEDOR' : 'SOLA';
      G('s-marca-cam');
    });
    return;
  }
  MC_MODO = 'VENDEDOR';
  G('s-marca-cam');
}

function initMarcaCam(){
  mcFlushPend();
  var t=ge('mc-cam-ttl'); if(t) t.textContent = (MC_TIPO==='FIN'?'Marcar fin de ruta':(MC_TIPO==='CONVEND'?'Marcar con vendedor':(MC_MODO==='SOLA'?'Inicio (esperando vendedor)':'Marcar inicio de ruta')));
  setMC('mc-cam-loc','Obteniendo ubicación…');
  setMC('mc-cam-hora','Sincronizando hora…');
  capturarContexto();
  startMarcaCam();
}

function startMarcaCam(){
  var v=ge('mc-video'); if(!v) return;
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){ alert('Este equipo no permite abrir la cámara desde el navegador.'); return; }
  navigator.mediaDevices.getUserMedia({video:{facingMode:'user', width:{ideal:1280}, height:{ideal:1280}}, audio:false})
    .then(function(stream){ MC_STREAM=stream; v.srcObject=stream; v.setAttribute('playsinline',''); v.play(); })
    .catch(function(e){ alert('No se pudo abrir la cámara. Debes permitir el acceso a la cámara.'); });
}
function stopMarcaCam(){ if(MC_STREAM){ try{ MC_STREAM.getTracks().forEach(function(t){t.stop();}); }catch(e){} MC_STREAM=null; } }

function capturarContexto(){
  // 1) Hora del servidor (anti-fraude)
  gasGet({accion:'hora_servidor'}, function(r){
    MC_EQ_TS = Date.now();
    if(r && r.status==='ok'){
      MC_SRV_TS=r.ts; MC_FECHA=r.fecha; MC_HORA=r.hora; MC_SRV_OK=true;
      MC_DELTA=Math.round((MC_EQ_TS - r.ts)/1000);
      MC_ALTERADA=Math.abs(MC_DELTA)>120;
      setMC('mc-cam-hora','Hora: '+mcHora(MC_HORA)+(MC_ALTERADA?' ⚠':''));
    } else {
      var d=new Date();
      MC_SRV_OK=false; MC_ALTERADA=false; MC_DELTA=0;
      MC_FECHA=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
      MC_HORA=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+':'+('0'+d.getSeconds()).slice(-2);
      setMC('mc-cam-hora','Hora (equipo): '+mcHora(MC_HORA));
    }
  });
  // 2) Ubicación GPS + dirección
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(function(pos){
      MC_LAT=pos.coords.latitude.toFixed(6); MC_LNG=pos.coords.longitude.toFixed(6);
      MC_ACC=Math.round(pos.coords.accuracy||0);
      setMC('mc-cam-loc','📍 '+MC_LAT+', '+MC_LNG);
      mcReverseGeo(MC_LAT,MC_LNG,function(dir){ if(dir){ MC_UBIC=dir; setMC('mc-cam-loc','📍 '+dir); } });
    }, function(err){ setMC('mc-cam-loc','⚠ Activa el GPS / permite ubicación'); }, {enableHighAccuracy:true, timeout:12000, maximumAge:0});
  } else { setMC('mc-cam-loc','⚠ Este equipo no da ubicación'); }
  // 3) Batería
  try{ if(navigator.getBattery){ navigator.getBattery().then(function(b){ MC_BAT=Math.round(b.level*100)+'%'; }); } }catch(e){}
}

function mcReverseGeo(lat,lng,cb){
  try{
    var x=new XMLHttpRequest();
    x.open('GET','https://api.bigdatacloud.net/data/reverse-geocode-client?latitude='+lat+'&longitude='+lng+'&localityLanguage=es',true);
    x.timeout=6000;
    x.onload=function(){ try{ var r=JSON.parse(x.responseText); var p=[r.locality,r.city,r.principalSubdivision].filter(function(z){return z;}); cb(p.join(', ')); }catch(e){ cb(''); } };
    x.onerror=function(){ cb(''); }; x.ontimeout=function(){ cb(''); };
    x.send();
  }catch(e){ cb(''); }
}

function tomarFotoMarca(){
  var v=ge('mc-video');
  if(!v || !v.videoWidth){ alert('Espera un momento a que cargue la cámara.'); return; }
  var cv=document.createElement('canvas'); cv.width=v.videoWidth; cv.height=v.videoHeight;
  cv.getContext('2d').drawImage(v,0,0,cv.width,cv.height);
  MC_RAW=cv.toDataURL('image/jpeg',0.9);
  stopMarcaCam();
  hacerMarcaAgua(MC_RAW, function(url){
    MC_PHOTO=url;
    var im=ge('mc-conf-img'); if(im) im.src=url;
    G('s-marca-conf');
  });
}

function hacerMarcaAgua(src, cb){
  var img=new Image();
  img.onload=function(){
    var W=img.width, H=img.height;
    var cv=document.createElement('canvas'); cv.width=W; cv.height=H;
    var ctx=cv.getContext('2d');
    ctx.drawImage(img,0,0,W,H);
    // Degradado inferior
    var gh=Math.round(H*0.30);
    var g=ctx.createLinearGradient(0,H-gh,0,H);
    g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(0,0,0,0.82)');
    ctx.fillStyle=g; ctx.fillRect(0,H-gh,W,gh);
    var pad=Math.round(W*0.038);
    var fs=Math.max(20, Math.round(W*0.042));
    ctx.textBaseline='top';
    var y=H - gh + pad*1.2;
    ctx.font='800 '+Math.round(fs*1.15)+'px -apple-system,system-ui,sans-serif';
    ctx.fillStyle='#ffffff'; ctx.fillText('Aspery', pad, y);
    ctx.font='600 '+fs+'px -apple-system,system-ui,sans-serif';
    ctx.fillStyle='#e2e8f0'; ctx.fillText(mcFecha(MC_FECHA)+'   '+mcHora(MC_HORA), pad, y+Math.round(fs*1.5));
    var ub=MC_UBIC || (MC_LAT+', '+MC_LNG);
    ctx.fillText(mcClip(ctx, ub, W-pad*2), pad, y+Math.round(fs*2.9));
    ctx.font='500 '+Math.round(fs*0.82)+'px -apple-system,system-ui,sans-serif';
    ctx.fillStyle='#a3b1c6'; ctx.fillText(MC_LAT+', '+MC_LNG, pad, y+Math.round(fs*4.1));
    // Etiqueta superior
    var tag=(MC_TIPO==='FIN')?'FIN DE DIA':'INICIO DE DIA';
    ctx.font='800 '+fs+'px -apple-system,system-ui,sans-serif';
    var tw=ctx.measureText(tag).width;
    ctx.fillStyle=(MC_TIPO==='FIN')?'rgba(15,23,42,0.9)':'rgba(5,150,105,0.92)';
    mcRoundRect(ctx,pad,pad,tw+pad*1.2,fs*1.8,10); ctx.fill();
    ctx.fillStyle='#fff'; ctx.fillText(tag, pad+pad*0.6, pad+fs*0.42);
    cb(cv.toDataURL('image/jpeg',0.85));
  };
  img.onerror=function(){ cb(src); };
  img.src=src;
}
function mcClip(ctx, txt, maxW){ if(ctx.measureText(txt).width<=maxW) return txt; var t=txt; while(t.length>4 && ctx.measureText(t+'…').width>maxW) t=t.slice(0,-1); return t+'…'; }
function mcRoundRect(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }

function repetirMarca(){ G('s-marca-cam'); }
function usarFotoMarca(){ G('s-marca-datos'); }

function onMcDistChange(){
  var l=ge('mc-vend-list'); if(l) l.style.display='none';
  var inp=ge('mc-vend'); if(inp) inp.value='';
}

function renderMarcaDatos(){
  var soloEspera = (MC_TIPO==='INICIO' && MC_MODO==='SOLA');
  var t=ge('mc-datos-ttl'); if(t) t.textContent=(MC_TIPO==='FIN'?'Datos de fin':(soloEspera?'Inicio (esperando vendedor)':'Datos de inicio'));
  // Distribuidoras del usuario
  var sel=ge('mc-dist');
  if(sel){
    var ds = (typeof distsStock==='function') ? distsStock() : (DIST_MAP[APP_USER]||[]);
    var h='<option value="">Selecciona…</option>';
    for(var i=0;i<ds.length;i++) h+='<option value="'+ds[i]+'">'+ds[i]+'</option>';
    sel.innerHTML=h;
  }
  var vv=ge('mc-vend'); if(vv){ vv.value=''; vv.placeholder = soloEspera ? 'Opcional — aún esperando al vendedor' : 'Nombre del vendedor'; }
  // Precargar distribuidora y vendedor de la última marcación del día (preescrito, editable)
  var lastVend='';
  try{
    var last=JSON.parse(localStorage.getItem('s2s_mc_last_'+APP_USER)||'null');
    if(last && last.fecha===MC_FECHA){ if(sel && last.dist) sel.value=last.dist; if(last.mesa && ge('mc-mesa')) ge('mc-mesa').value=last.mesa; if(last.vend) lastVend=last.vend; }
  }catch(e){}
  onMcDistChange();
  var mvi=ge('mc-vend'); if(mvi) mvi.value=lastVend||'';
  // Resumen capturado
  setMC('mc-r-hora', mcHora(MC_HORA));
  setMC('mc-r-loc', MC_UBIC || (MC_LAT+', '+MC_LNG) || '—');
  setMC('mc-r-bat', MC_BAT || '—');
  var alt=ge('mc-r-alt');
  if(alt){
    if(!MC_SRV_OK){ alt.textContent='Sin verificar (sin conexión)'; alt.className='mc-badge mc-badge-a'; }
    else if(MC_ALTERADA){ alt.textContent='⚠ Hora del equipo alterada'; alt.className='mc-badge mc-badge-r'; }
    else { alt.textContent='✓ Hora correcta'; alt.className='mc-badge mc-badge-g'; }
  }
  var im=ge('mc-datos-img'); if(im) im.src=MC_PHOTO||'';
}

// La marcación de inicio de ruta MANDA: replica distribuidora+mesa+vendedor a
// "Distribuidora del Día" (es el mismo dato). El fin de ruta no la cambia.
function _replicarADD(){
  if(MC_TIPO==='FIN') return;
  var d=MC_DIST, m=MC_MESA||(APP_DD&&APP_DD.mesa)||'', v=MC_VEND||(APP_DD&&APP_DD.vend)||'';
  if(!d) return;
  var cambio = !APP_DD || APP_DD.dist!==d || APP_DD.mesa!==m || APP_DD.vend!==v;
  APP_DD = {dist:d, mesa:m, vend:v};
  try{ saveDD(); }catch(e){}
  if(cambio){ gasPost({accion:'DIST_DIA', usuario:APP_USER, fecha:APP_FECHA, dist:d, mesa:m, vendedor:v}, null); }
  try{ refreshHome(); }catch(e){}
}

function compartirMarca(){
  var sel=ge('mc-dist'), vv=ge('mc-vend'), mm=ge('mc-mesa');
  MC_DIST = sel?sel.value:'';
  MC_MESA = mm?mm.value:'';
  MC_VEND = vv?(vv.value||'').trim().toUpperCase():'';
  if(!MC_DIST){ alert('Selecciona la distribuidora'); return; }
  var soloEspera = (MC_TIPO==='INICIO' && MC_MODO==='SOLA');
  if(!MC_MESA && !soloEspera){ alert('Selecciona el tipo de mesa (mayorista/minorista)'); return; }
  if(!MC_VEND && !soloEspera){ alert('Ingresa el nombre del vendedor'); return; }
  if(!MC_PHOTO){ alert('Falta la foto'); return; }
  var tipoTxt = (MC_TIPO==='FIN') ? '🏁 FIN DE DÍA'
              : (soloEspera ? '🟡 INICIO DE RUTA (esperando vendedor)' : '🟢 INICIO DE RUTA (con vendedor)');
  var hLbl=(MC_TIPO==='FIN')?'Hora de fin':'Hora de inicio';
  var txt = tipoTxt+' — '+mcFecha(MC_FECHA)+'\n'+
            '👤 '+APP_USER+'\n'+
            '🚚 Distribuidora: '+MC_DIST+'\n'+
            '🧑‍💼 Vendedor: '+(MC_VEND || '(por confirmar)')+'\n'+
            '🕐 '+hLbl+': '+mcHora(MC_HORA)+'\n'+
            '📍 Ubicación: '+(MC_UBIC || (MC_LAT+', '+MC_LNG))+'\n'+
            '🌐 https://maps.google.com/?q='+MC_LAT+','+MC_LNG;
  var _mcId = String(Date.now());
  guardarMarcacion(_mcId);
  // Recordar distribuidora/vendedor + ID de la marca (necesario para poder corregirla)
  try{ localStorage.setItem('s2s_mc_last_'+APP_USER, JSON.stringify({fecha:MC_FECHA, dist:MC_DIST, mesa:MC_MESA, vend:MC_VEND, modo:MC_MODO, tipo:MC_TIPO, id:_mcId})); }catch(e){}
  _replicarADD();
  compartirNativo(txt);
}

function guardarMarcacion(id){
  var payload={ accion:'GUARDAR_MARCACION', id:id, fecha:MC_FECHA, hora_srv:MC_HORA,
    hora_eq: new Date().toTimeString().slice(0,8), delta:MC_DELTA, alterada:MC_ALTERADA,
    usuario:APP_USER, tipo:MC_TIPO, dist:MC_DIST, vendedor:MC_VEND,
    lat:MC_LAT, lng:MC_LNG, ubic:MC_UBIC, bateria:MC_BAT, foto:MC_PHOTO };
  var pend=mcLoadPend(); pend.push({id:id, estado:'pendiente', payload:payload}); mcSavePend(pend);
  gasPost(payload, function(ok){
    var p=mcLoadPend(); for(var i=0;i<p.length;i++) if(p[i].id===id) p[i].estado=ok?'enviado':'pendiente'; mcSavePend(p);
  });
}

function compartirNativo(txt){
  // En la APK: la FOTO lleva marca de agua con TODA la info (fecha/hora/ubicación),
  // así que lo prioritario es que la FOTO se envíe. Si el combo foto+texto falla en
  // algún equipo, se reintenta con la FOTO SOLA (nunca cae a "solo texto").
  try{
    if(esNativo() && window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Filesystem && Capacitor.Plugins.Share){
      var FS=Capacitor.Plugins.Filesystem, SH=Capacitor.Plugins.Share;
      var nombre='marcacion_'+MC_TIPO.toLowerCase()+'_'+Date.now()+'.jpg';
      var b64=(String(MC_PHOTO||'').split(',')[1]||'');
      if(!b64){ SH.share({ text:txt }).then(function(){ finMarca(); }).catch(function(){ finMarca(); }); return; }
      var compartirConUri=function(uri){
        // La FOTO lleva toda la info en la marca de agua. Se comparte el ARCHIVO (files),
        // SIN 'url', para que WhatsApp no lo trate como enlace y descarte la imagen.
        SH.share({ text:txt, files:[uri], dialogTitle:'Enviar foto de marcación' })
          .then(function(){ finMarca(); })
          .catch(function(){
            // reintento: solo la foto, sin texto (algunos equipos no aceptan texto+imagen juntos)
            SH.share({ files:[uri], dialogTitle:'Enviar foto de marcación' })
              .then(function(){ finMarca(); })
              .catch(function(){
                // estilo Capacitor v3: un solo archivo en 'url'
                SH.share({ url:uri, dialogTitle:'Enviar foto de marcación' })
                  .then(function(){ finMarca(); })
                  .catch(function(){
                    SH.share({ text:txt }).then(function(){ finMarca(); }).catch(function(){ finMarca(); });
                  });
              });
          });
      };
      FS.writeFile({ path:nombre, data:b64, directory:'CACHE' })
        .then(function(res){
          if(res && res.uri){ compartirConUri(res.uri); }
          else { FS.getUri({ path:nombre, directory:'CACHE' }).then(function(u){ compartirConUri(u.uri); }).catch(function(){ SH.share({ text:txt }).then(function(){ finMarca(); }).catch(function(){ finMarca(); }); }); }
        })
        .catch(function(){
          SH.share({ text:txt }).then(function(){ finMarca(); }).catch(function(){ finMarca(); });
        });
      return;
    }
  }catch(e){}
  // Navegador (PWA): Web Share API con archivo
  try{
    var arr=MC_PHOTO.split(','), bstr=atob(arr[1]), n=bstr.length, u8=new Uint8Array(n);
    while(n--) u8[n]=bstr.charCodeAt(n);
    var file=new File([u8], 'marcacion_'+MC_TIPO.toLowerCase()+'_'+MC_FECHA+'.jpg', {type:'image/jpeg'});
    if(navigator.canShare && navigator.canShare({files:[file]})){
      navigator.share({files:[file], text:txt})
        .then(function(){ finMarca(); })
        .catch(function(){ /* usuario canceló: no cerramos, puede reintentar */ });
      return;
    }
  }catch(e){}
  // Fallback final: descargar foto y abrir WhatsApp con el texto
  try{
    var a=document.createElement('a'); a.href=MC_PHOTO; a.download='marcacion_'+MC_TIPO.toLowerCase()+'.jpg';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }catch(e){}
  window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
  finMarca();
}

function finMarca(){
  alert('✅ Marcación de '+(MC_TIPO==='FIN'?'fin':'inicio')+' registrada.');
  MC_RAW=null; MC_PHOTO=null;
  G('s-home');
}

// ═══════════════════════════════════════════════════════════
// PING DE UBICACION EN TIEMPO REAL (mientras el app este abierto)
// Se dispara: al iniciar sesion, cada vez que la promotora vuelve
// al app (agarra el telefono) y cada 1 min mientras este visible.
// ═══════════════════════════════════════════════════════════
var _pingLast=0, _pingMin=25000, _pingTimer=null, _pingSetup=false;
var _ANUL_TIMER=null;           // revisa anulaciones del panel
var PING_INTERVALO_MS = 300000;  // respaldo (app a la vista): cada 5 min
// ── Seguimiento en vivo (rastreo nativo en la APK) ──
// El envío se adapta a si la promotora se movió o no:
//  · QUIETA  → 1 envío cada 5 min. Es solo el "latido": avisa que el app sigue
//              vivo. No guarda punto de recorrido (20 puntos sobre la misma
//              bodega no dibujan nada y gastan cupo de Firebase).
//  · MOVIÉNDOSE → hasta 1 envío cada 90 s, y SÍ guarda punto de recorrido.
//              Así el trazo por calles queda igual de detallado que antes.
var SEG_MIN_MS     = 300000;  // latido estando quieta: 5 min
var SEG_MOV_MS     = 90000;   // moviéndose: como máximo 1 envío cada 90 s
var SEG_MOV_METROS = 40;      // a partir de cuántos metros se considera movimiento
                              // (40 m evita que el vaivén normal del GPS cuente como caminata)
var SEG_HORA_INI = 6;      // empieza a registrar a las 6:00 am
var SEG_HORA_FIN = 20;     // deja de registrar a las 8:00 pm (fuera de ese rango NO guarda ubicación)

function setupPing(){
  if(_pingSetup) return; _pingSetup=true;
  // Al volver a ver el app (desbloquear / cambiar de app y volver)
  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState==='visible'){ pingUbicacion(false); verificarUbicacion(); revisarAnulacionJefe(); }
  });
  window.addEventListener('focus', function(){ pingUbicacion(false); revisarAnulacionJefe(); });
  // Cada 1 minuto mientras el app este visible
  if(_pingTimer) clearInterval(_pingTimer);
  _pingTimer=setInterval(function(){
    if(document.visibilityState==='visible') pingUbicacion(false);
  }, PING_INTERVALO_MS);
  // Revisar anulaciones del panel cada minuto (y una vez al iniciar)
  if(_ANUL_TIMER) clearInterval(_ANUL_TIMER);
  _ANUL_TIMER=setInterval(function(){ if(document.visibilityState==='visible') revisarAnulacionJefe(); }, 60000);
  // Primer ping al iniciar sesion
  pingUbicacion(true);
  revisarAnulacionJefe();
  setupNavGuard();
}

// Evita que el app se cierre por accidente (botón atrás o cerrar): pide confirmación
var _navSetup=false;
function setupNavGuard(){
  if(_navSetup) return; _navSetup=true;
  // En la APK NO se usa el guardián: estorba al compartir por WhatsApp.
  if(esNativo()) return;
  try{ history.pushState({s2s:1}, ''); }catch(e){}
  window.addEventListener('popstate', function(){
    // Si no está en el inicio, el botón atrás regresa al inicio (no cierra)
    if(_curScreen && _curScreen!=='s-home' && _curScreen!=='s-login'){
      G('s-home');
      try{ history.pushState({s2s:1}, ''); }catch(e){}
      return;
    }
    // En el inicio: confirmar antes de salir
    if(confirm('¿Cerrar Aspery?\n\nRecomendado: mantén el app ABIERTO durante tu ruta para que registre tu ubicación automáticamente.')){
      history.back();
    } else {
      try{ history.pushState({s2s:1}, ''); }catch(e){}
    }
  });
  // Avisar al refrescar o cerrar la pestaña
  window.addEventListener('beforeunload', function(e){
    if(APP_USER){ e.preventDefault(); e.returnValue=''; return ''; }
  });
}

// ═══════════════════════════════════════════════════════════
// RASTREO EN SEGUNDO PLANO — SOLO en la APK nativa (Capacitor)
// En el navegador/PWA no hace nada (usa el ping normal con app abierto).
// Identifica por APP_USER · máximo cada 5 min · solo de 7am a 6pm.
// ═══════════════════════════════════════════════════════════
var _bgWatcher=null, _bgLastPost=0;

// Muestra/oculta la pantalla de bloqueo por permiso de ubicación
function mostrarBloqueoGPS(){ var e=document.getElementById('s-gps-block'); if(e) e.style.display='flex'; }
function ocultarBloqueoGPS(){ var e=document.getElementById('s-gps-block'); if(e) e.style.display='none'; }
function esNativo(){ return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); }

// Abre los ajustes del sistema para que active "Permitir siempre"
function abrirAjustesUbicacion(){
  try{
    var BG=window.Capacitor.Plugins && window.Capacitor.Plugins.BackgroundGeolocation;
    if(BG && BG.openSettings){ BG.openSettings(); return; }
  }catch(e){}
  verificarUbicacion();
}

// Verifica el permiso; si falta, bloquea; si está, arranca el rastreo. Solo aplica en la APK.
function verificarUbicacion(){
  if(!esNativo()){ ocultarBloqueoGPS(); return; } // en navegador no se bloquea
  try{
    var BG=window.Capacitor.Plugins && window.Capacitor.Plugins.BackgroundGeolocation;
    if(!BG){ ocultarBloqueoGPS(); return; }
    iniciarRastreoNativo();
  }catch(e){ ocultarBloqueoGPS(); }
}

function iniciarRastreoNativo(){
  try{
    if(!esNativo()) return;
    var BG = window.Capacitor.Plugins && window.Capacitor.Plugins.BackgroundGeolocation;
    if(!BG) return;
    if(_bgWatcher){ ocultarBloqueoGPS(); return; }
    BG.addWatcher({
      backgroundTitle: 'Aspery · Seguimiento en vivo',
      backgroundMessage: 'Tu ubicación está activa durante tu ruta (jornada)',
      requestPermissions: true,
      stale: false,
      distanceFilter: 0
    }, function(location, error){
      if(error){
        // Sin permiso (o "solo mientras se usa" sin background): bloquear el uso
        if(error.code === 'NOT_AUTHORIZED'){ mostrarBloqueoGPS(); }
        return;
      }
      ocultarBloqueoGPS();  // hay ubicación → permiso concedido
      if(!location) return;
      var h = new Date().getHours();
      if(h < SEG_HORA_INI || h >= SEG_HORA_FIN) return;  // solo dentro del horario de jornada
      var now = Date.now();

      // ¿Se movió desde el último envío?
      var movio = (_segLat===null) ||
                  (_segMetros(_segLat,_segLng,location.latitude,location.longitude) > SEG_MOV_METROS);
      // Quieta: basta el latido lento. Moviéndose: se reporta más seguido.
      var esperaMin = movio ? SEG_MOV_MS : SEG_MIN_MS;
      if(now - _bgLastPost < esperaMin) return;

      _bgLastPost = now;
      _segLat = location.latitude; _segLng = location.longitude;
      var bat = (location.battery && typeof location.battery.level==='number') ? Math.round(location.battery.level*100)+'%' : '';
      gasPost({ accion:'PING_UBICACION', usuario:APP_USER,
                lat:location.latitude, lng:location.longitude,
                precision:Math.round(location.accuracy||0), bateria:bat }, null);
      // La posición en vivo siempre se actualiza (es lo que ve el supervisor)
      fbWriteLive(location.latitude, location.longitude, Math.round(location.accuracy||0), bat);
      // El punto de recorrido, SOLO si hubo movimiento real
      if(movio) fbWriteHistory(location.latitude, location.longitude, Math.round(location.accuracy||0), bat);
    }).then(function(id){ _bgWatcher=id; }).catch(function(){ mostrarBloqueoGPS(); });
  }catch(e){}
}
// Distancia en metros entre dos coordenadas (fórmula de haversine)
var _segLat=null, _segLng=null;
function _segMetros(la1,ln1,la2,ln2){
  var R=6371000, r=Math.PI/180;
  var dLa=(la2-la1)*r, dLn=(ln2-ln1)*r;
  var a=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(la1*r)*Math.cos(la2*r)*Math.sin(dLn/2)*Math.sin(dLn/2);
  return 2*R*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

function detenerRastreoNativo(){
  try{ var BG=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.BackgroundGeolocation;
       if(BG&&_bgWatcher){ BG.removeWatcher({id:_bgWatcher}); _bgWatcher=null; } }catch(e){}
}
// ── Posición EN VIVO directo a Firestore (tiempo real) ──
// Escribe/sobrescribe 1 documento por promotora en la colección ubicaciones_live.
// Es "fire and forget": si falla, no pasa nada (Google Sheets queda de respaldo).
function fbWriteLive(lat, lng, acc, bat){
  try{
    if(!APP_USER) return;
    if(typeof FB_PROJECT==='undefined' || typeof FB_KEY==='undefined') return;
    var la=Number(lat), ln=Number(lng);
    if(isNaN(la) || isNaN(ln)) return;
    var now=new Date();
    var p2=function(n){ return (n<10?'0':'')+n; };
    var fecha=now.getFullYear()+'-'+p2(now.getMonth()+1)+'-'+p2(now.getDate());
    var hora=p2(now.getHours())+':'+p2(now.getMinutes())+':'+p2(now.getSeconds());
    var url='https://firestore.googleapis.com/v1/projects/'+FB_PROJECT+'/databases/(default)/documents/ubicaciones_live/'+encodeURIComponent(APP_USER)+'?key='+FB_KEY;
    var body={fields:{
      usuario:{stringValue:APP_USER},
      lat:{doubleValue:la},
      lng:{doubleValue:ln},
      precision:{doubleValue:(Number(acc)||0)},
      bateria:{stringValue:String(bat||'')},
      fecha:{stringValue:fecha},
      hora:{stringValue:hora},
      ts:{timestampValue:now.toISOString()}
    }};
    fetch(url,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).catch(function(){});
  }catch(e){}
}
// HISTORIAL de ubicación en Firebase → el recorrido del día se lee de aquí (rápido).
// Un documento por ping (clave única usuario_timestamp). Throttle propio ~2 min para cuidar el cupo.
var _lastHist=0;
function fbWriteHistory(lat, lng, acc, bat){
  try{
    if(!APP_USER) return;
    if(typeof FB_PROJECT==='undefined' || typeof FB_KEY==='undefined') return;
    var la=Number(lat), ln=Number(lng);
    if(isNaN(la) || isNaN(ln)) return;
    var nowMs=Date.now();
    if(nowMs-_lastHist < 85000) return;   // máx 1 cada ~90 s (el filtro real es el movimiento)
    _lastHist=nowMs;
    var now=new Date();
    var p2=function(n){ return (n<10?'0':'')+n; };
    var fecha=now.getFullYear()+'-'+p2(now.getMonth()+1)+'-'+p2(now.getDate());
    var hora=p2(now.getHours())+':'+p2(now.getMinutes())+':'+p2(now.getSeconds());
    var docId=APP_USER+'_'+nowMs;
    var url='https://firestore.googleapis.com/v1/projects/'+FB_PROJECT+'/databases/(default)/documents/ubicaciones/'+encodeURIComponent(docId)+'?key='+FB_KEY;
    var body={fields:{
      usuario:{stringValue:APP_USER},
      uf:{stringValue:APP_USER+'_'+fecha},   // clave combinada para consultar el recorrido sin índices
      lat:{doubleValue:la}, lng:{doubleValue:ln},
      precision:{doubleValue:(Number(acc)||0)}, bateria:{stringValue:String(bat||'')},
      fecha:{stringValue:fecha}, hora:{stringValue:hora}, ts:{timestampValue:now.toISOString()}
    }};
    fetch(url,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).catch(function(){});
  }catch(e){}
}
function pingUbicacion(force){
  if(!APP_USER || !navigator.onLine || !navigator.geolocation) return;
  var now=Date.now();
  if(!force && (now-_pingLast)<_pingMin) return; // evitar spam
  _pingLast=now;
  navigator.geolocation.getCurrentPosition(function(pos){
    var lat=pos.coords.latitude.toFixed(6), lng=pos.coords.longitude.toFixed(6);
    var acc=Math.round(pos.coords.accuracy||0);
    var enviar=function(bat){
      gasPost({accion:'PING_UBICACION', usuario:APP_USER, lat:lat, lng:lng, precision:acc, bateria:bat}, null);
      fbWriteLive(lat, lng, acc, bat);
      fbWriteHistory(lat, lng, acc, bat);
    };
    try{
      if(navigator.getBattery){ navigator.getBattery().then(function(b){ enviar(Math.round(b.level*100)+'%'); }, function(){ enviar(''); }); }
      else enviar('');
    }catch(e){ enviar(''); }
  }, function(){ _pingLast=0; /* reintentar en el próximo evento */ }, {enableHighAccuracy:false, timeout:10000, maximumAge:60000});
}

// ─── CAUSALES ────────────────────────────────────────────
function renderCausales() {
  // El dropdown ya esta poblado directamente en el HTML.
  // Esta funcion existe solo para compatibilidad con setModo.
  return;
}

function onCausalChange(val) {
  var det = ge('caus-detail');
  if (val === '' || val === null || val === undefined) {
    REL_CAUSAL = null;
    if (det) { det.innerHTML = ''; det.style.display = 'none'; }
    return;
  }
  var idx = parseInt(val, 10);
  REL_CAUSAL = idx;
  var c = CAUSALES[idx];
  if (!det) return;
  if (!c || c.tipo === 'simple') {
    det.innerHTML = '';
    det.style.display = 'none';
    return;
  }
  det.innerHTML = buildCausalDet(idx, c);
  det.style.display = 'block';
  // Scroll para que se vea el detalle
  setTimeout(function() {
    if (det.scrollIntoView) det.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  }, 100);
}

// Funcion legacy mantenida por compatibilidad (no se usa con el nuevo dropdown)
function selC(i) {
  var sel = ge('caus-sel');
  if (sel) { sel.value = String(i); onCausalChange(String(i)); }
}


function buildCausalDet(i, c) {
  var distGen  = (typeof DIST_GENERALES !== 'undefined') ? DIST_GENERALES : [];
  var distUser = DIST_MAP[APP_USER] || [];
  var catOpts  = '<option value="">Seleccionar producto</option>';
  for (var k = 0; k < CATALOGO.length; k++) {
    catOpts += '<option value="' + CATALOGO[k].e + '">' + CATALOGO[k].n + '</option>';
  }

  var h = '<div class="ci-det" onclick="event.stopPropagation()">';
  h += '<div class="ci-det-ttl">\u26a0 INFORMACION OBLIGATORIA</div>';

  if (c.tipo === 'stock') {
    h += '<p class="ci-lbl">\u00bfQUE SKUs TIENE EN STOCK? (hasta 3) <span class="req">*</span></p>';
    h += '<p style="font-size:11px;color:var(--t3);margin-bottom:10px">Por cada SKU completa unidades y precio de venta</p>';
    for (var n = 0; n < 3; n++) {
      h += '<div style="background:#fff;border:1.5px solid #93C5FD;border-radius:10px;padding:11px;margin-bottom:10px">';
      h += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:9px">';
      h += '<div class="sku-num">' + (n + 1) + '</div>';
      h += '<select id="cs' + i + 's' + n + '" class="ci-sel" style="margin-bottom:0;flex:1">' + catOpts + '</select>';
      h += '</div>';
      h += '<label class="ci-lbl" style="font-size:11px">Unidades aprox</label>';
      h += '<div class="qty-wrap" style="margin-bottom:8px">';
      h += '<button class="qbtn" onclick="qMinus(\'cs' + i + 'q' + n + '\')">\u2212</button>';
      h += '<input id="cs' + i + 'q' + n + '" value="1" class="qty-inp" inputmode="numeric"/>';
      h += '<button class="qbtn" onclick="qPlus(\'cs' + i + 'q' + n + '\')">+</button>';
      h += '<span class="qty-lbl">UNIDADES</span></div>';
      h += '<label class="ci-lbl" style="font-size:11px">Precio venta UND (solo numero)</label>';
      h += '<input id="cs' + i + 'p' + n + '" class="ci-inp" style="margin-bottom:0" type="number" step="0.01" min="0" inputmode="decimal" placeholder="Ej. 1.80"/>';
      h += '</div>';
    }
  }

  else if (c.tipo === 'precio') {
    h += '<label class="ci-lbl">\u00bfQUE MARCA COMPETIDORA TIENE? <span class="req">*</span></label>';
    h += '<input id="cpm' + i + '" class="ci-inp" placeholder="EJ. COLGATE, PALMOLIVE, DERSA..." oninput="this.value=this.value.toUpperCase()"/>';
    h += '<label class="ci-lbl mt8">\u00bfA CUANTO VENDE LA UNIDAD O DOC (MAYORISTA)? <span class="req">*</span></label>';
    h += '<input id="cpp' + i + '" class="ci-inp" placeholder="Ej. S/ 1.50 x UND o S/ 15 x DOC"/>';
  }

  else if (c.tipo === 'margen') {
    h += '<p class="ci-lbl">\u00bfQUE SKUs TIENE EN STOCK? (hasta 3) <span class="req">*</span></p>';
    h += '<p style="font-size:11px;color:var(--t3);margin-bottom:10px">Por cada SKU completa precio de compra y de venta</p>';
    for (var n = 0; n < 3; n++) {
      h += '<div style="background:#fff;border:1.5px solid #93C5FD;border-radius:10px;padding:11px;margin-bottom:10px">';
      h += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:9px">';
      h += '<div class="sku-num">' + (n + 1) + '</div>';
      h += '<select id="cg' + i + 's' + n + '" class="ci-sel" style="margin-bottom:0;flex:1">' + catOpts + '</select>';
      h += '</div>';
      h += '<label class="ci-lbl" style="font-size:11px">Precio compra UND (solo numero)</label>';
      h += '<input id="cg' + i + 'c' + n + '" class="ci-inp" style="margin-bottom:8px" type="number" step="0.01" min="0" inputmode="decimal" placeholder="Ej. 1.20"/>';
      h += '<label class="ci-lbl" style="font-size:11px">Precio venta UND mayorista (solo numero)</label>';
      h += '<input id="cg' + i + 'v' + n + '" class="ci-inp" style="margin-bottom:0" type="number" step="0.01" min="0" inputmode="decimal" placeholder="Ej. 1.50"/>';
      h += '</div>';
    }
    h += '<label class="ci-lbl mt8">\u00bfA QUE DISTRIBUIDORA LE COMPRA? <span class="req">*</span></label>';
    var dOpts = '<option value="">Seleccionar distribuidora</option>';
    for (var d = 0; d < distUser.length; d++) dOpts += '<option>' + distUser[d] + '</option>';
    dOpts += '<option>OTRA DISTRIBUIDORA</option>';
    h += '<select id="cgd' + i + '" class="ci-sel" style="margin-bottom:0">' + dOpts + '</select>';
  }

  else if (c.tipo === 'calidad') {
    h += '<label class="ci-lbl">\u00bfA QUE PRODUCTO HACE REFERENCIA? <span class="req">*</span></label>';
    h += '<select id="cca' + i + '" class="ci-sel">' + catOpts + '</select>';
    h += '<label class="ci-lbl mt8">DETALLA EL COMENTARIO DEL CLIENTE <span class="req">*</span></label>';
    h += '<textarea id="ccc' + i + '" class="ci-ta" rows="3" placeholder="DESCRIBE LO QUE DICE EL CLIENTE..."></textarea>';
  }

  else if (c.tipo === 'diststock') {
    h += '<p class="ci-lbl">\u00bfQUE PRODUCTOS DESEA EL PDV? (hasta 6) <span class="req">*</span></p>';
    h += '<p style="font-size:11px;color:var(--t3);margin-bottom:10px">Selecciona los SKUs e indica la cantidad de cada uno</p>';
    for (var n = 0; n < 6; n++) {
      h += '<div style="background:#fff;border:1.5px solid #93C5FD;border-radius:10px;padding:11px;margin-bottom:10px">';
      h += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:9px">';
      h += '<div class="sku-num">' + (n + 1) + '</div>';
      h += '<select id="cds' + i + 'sku' + n + '" class="ci-sel" style="margin-bottom:0;flex:1">' + catOpts + '</select>';
      h += '</div>';
      h += '<label class="ci-lbl" style="font-size:11px">Cantidad deseada</label>';
      h += '<div class="qty-wrap" style="margin-bottom:0">';
      h += '<button class="qbtn" onclick="qMinus(\'cds' + i + 'qty' + n + '\')">\u2212</button>';
      h += '<input id="cds' + i + 'qty' + n + '" value="1" class="qty-inp" inputmode="numeric"/>';
      h += '<button class="qbtn" onclick="qPlus(\'cds' + i + 'qty' + n + '\')">+</button>';
      h += '<span class="qty-lbl">UNIDADES</span></div>';
      h += '</div>';
    }
  }

  else if (c.tipo === 'vendedor') {
    h += '<label class="ci-lbl">\u00bfQUE DISTRIBUIDORA VISITO EL PDV ANTES? <span class="req">*</span></label>';
    var gOpts = '<option value="">Seleccionar distribuidora</option>';
    for (var d = 0; d < distGen.length; d++) gOpts += '<option>' + distGen[d] + '</option>';
    gOpts += '<option>OTRA / NO IDENTIFICADA</option>';
    h += '<select id="cvd' + i + '" class="ci-sel">' + gOpts + '</select>';
  }

  h += '</div>';
  return h;
}


function qMinus(id) { var e = ge(id); if (e) e.value = Math.max(1, (parseInt(e.value, 10) || 1) - 1); }
function qPlus(id)  { var e = ge(id); if (e) e.value = (parseInt(e.value, 10) || 1) + 1; }

function skuNombre(ean) {
  for (var k = 0; k < CATALOGO.length; k++) if (CATALOGO[k].e === ean) return CATALOGO[k].n;
  return ean;
}

function getCausalDet() {
  if (REL_CAUSAL === null) return '';
  var c = CAUSALES[REL_CAUSAL];
  var i = REL_CAUSAL;
  var parts = [];
  var el;

  if (c.tipo === 'stock') {
    var lineas = [];
    for (var n = 0; n < 3; n++) {
      var sk = ge('cs' + i + 's' + n);
      if (!sk || !sk.value) continue;
      var nm = skuNombre(sk.value);
      var qt = ge('cs' + i + 'q' + n);
      var pr = ge('cs' + i + 'p' + n);
      var linea = nm;
      if (qt && qt.value) linea += ' (' + qt.value + ' UND';
      if (pr && pr.value) linea += (qt && qt.value ? ', ' : ' (') + 'S/ ' + fmt(pr.value);
      if (qt && qt.value || pr && pr.value) linea += ')';
      lineas.push(linea);
    }
    if (lineas.length) parts.push('SKUs: ' + lineas.join(' | '));
  }
  else if (c.tipo === 'precio') {
    el = ge('cpm' + i); if (el && el.value) parts.push('Marca: ' + el.value);
    el = ge('cpp' + i); if (el && el.value) parts.push('Precio: ' + el.value);
  }
  else if (c.tipo === 'margen') {
    var lineas2 = [];
    for (var n = 0; n < 3; n++) {
      var sk2 = ge('cg' + i + 's' + n);
      if (!sk2 || !sk2.value) continue;
      var nm2 = skuNombre(sk2.value);
      var pc = ge('cg' + i + 'c' + n);
      var pv = ge('cg' + i + 'v' + n);
      var linea2 = nm2;
      var extras = [];
      if (pc && pc.value) extras.push('compra S/ ' + fmt(pc.value));
      if (pv && pv.value) extras.push('venta S/ ' + fmt(pv.value));
      if (extras.length) linea2 += ' (' + extras.join(', ') + ')';
      lineas2.push(linea2);
    }
    if (lineas2.length) parts.push('SKUs: ' + lineas2.join(' | '));
    el = ge('cgd' + i); if (el && el.value) parts.push('Dist compra: ' + el.value);
  }
  else if (c.tipo === 'calidad') {
    el = ge('cca' + i); if (el && el.value) parts.push('Producto: ' + skuNombre(el.value));
    el = ge('ccc' + i); if (el && el.value) parts.push('Comentario: ' + el.value);
  }
  else if (c.tipo === 'diststock') {
    var lineas3 = [];
    for (var n = 0; n < 6; n++) {
      var sk3 = ge('cds' + i + 'sku' + n);
      if (!sk3 || !sk3.value) continue;
      var nm3 = skuNombre(sk3.value);
      var qt3 = ge('cds' + i + 'qty' + n);
      var linea3 = nm3;
      if (qt3 && qt3.value) linea3 += ' (' + qt3.value + ' UND)';
      lineas3.push(linea3);
    }
    if (lineas3.length) parts.push('Productos deseados: ' + lineas3.join(' | '));
  }
  else if (c.tipo === 'vendedor') {
    el = ge('cvd' + i); if (el && el.value) parts.push('Distribuidora que visito antes: ' + el.value);
  }
  return parts.join(' | ');
}


function validarCausal() {
  if (REL_CAUSAL === null) { alert('Selecciona una causal de no venta'); return false; }
  var c = CAUSALES[REL_CAUSAL];
  var i = REL_CAUSAL;
  var el;

  if (c.tipo === 'stock') {
    el = ge('cs' + i + 's0'); if (!el || !el.value) { alert('Selecciona al menos 1 SKU que tiene en stock'); return false; }
    // Para cada SKU seleccionado, exigir precio venta numerico
    for (var n = 0; n < 3; n++) {
      var sk = ge('cs' + i + 's' + n);
      if (sk && sk.value) {
        var pr = ge('cs' + i + 'p' + n);
        var prNum = pr ? parseFloat(pr.value) : NaN;
        if (!pr || !pr.value || isNaN(prNum) || prNum <= 0) {
          alert('Ingresa un precio de venta valido (solo numero, mayor a 0) para el SKU ' + (n+1));
          if (pr) pr.focus();
          return false;
        }
      }
    }
  }
  if (c.tipo === 'precio') {
    el = ge('cpm' + i); if (!el || !el.value.trim()) { alert('Indica la marca competidora'); return false; }
    el = ge('cpp' + i); if (!el || !el.value.trim()) { alert('Indica a cuanto vende'); return false; }
  }
  if (c.tipo === 'margen') {
    el = ge('cg' + i + 's0'); if (!el || !el.value) { alert('Selecciona al menos 1 SKU en stock'); return false; }
    el = ge('cgd' + i);        if (!el || !el.value) { alert('Selecciona la distribuidora a la que le compra'); return false; }
    // Para cada SKU seleccionado, exigir compra y venta numericos
    for (var n = 0; n < 3; n++) {
      var sk2 = ge('cg' + i + 's' + n);
      if (sk2 && sk2.value) {
        var pc = ge('cg' + i + 'c' + n);
        var pcNum = pc ? parseFloat(pc.value) : NaN;
        if (!pc || !pc.value || isNaN(pcNum) || pcNum <= 0) {
          alert('Ingresa un precio de COMPRA valido (solo numero, mayor a 0) para el SKU ' + (n+1));
          if (pc) pc.focus();
          return false;
        }
        var pv = ge('cg' + i + 'v' + n);
        var pvNum = pv ? parseFloat(pv.value) : NaN;
        if (!pv || !pv.value || isNaN(pvNum) || pvNum <= 0) {
          alert('Ingresa un precio de VENTA valido (solo numero, mayor a 0) para el SKU ' + (n+1));
          if (pv) pv.focus();
          return false;
        }
      }
    }
  }
  if (c.tipo === 'calidad') {
    el = ge('cca' + i); if (!el || !el.value)        { alert('Selecciona el producto'); return false; }
    el = ge('ccc' + i); if (!el || !el.value.trim()) { alert('Detalla el comentario del cliente'); return false; }
  }
  if (c.tipo === 'diststock') {
    el = ge('cds' + i + 'sku0'); if (!el || !el.value) { alert('Selecciona al menos 1 producto que desea el PDV'); return false; }
  }
  if (c.tipo === 'vendedor') {
    el = ge('cvd' + i); if (!el || !el.value) { alert('Selecciona la distribuidora que visito el PDV antes'); return false; }
  }
  return true;
}


// ─── REVISAR / CONFIRMAR ─────────────────────────────────
function revisarRelevo() {
  if (!REL_PDV)                                { alert('Selecciona un PDV primero'); return; }
  var g = ge('f-giro'); var sg = ge('f-sub');
  if (!g || !g.value)                          { alert('Selecciona el Giro'); return; }
  if (!sg || !sg.value)                        { alert('Selecciona el Sub-Giro'); return; }
  if (REL_MODO === 'si' && !REL_PEDIDO.length) { alert('Agrega al menos un producto'); return; }
  if (REL_MODO === 'no' && !validarCausal())   return;

  var tot = 0;
  for (var i = 0; i < REL_PEDIDO.length; i++) tot += REL_PEDIDO[i].qty * (REL_PEDIDO[i].price || 0);
  var dd = APP_DD || {dist: 'No configurada', mesa: '-', vend: '-'};
  var html = '';
  html += '<div class="rev-item"><p class="rev-lbl">PDV</p><p class="rev-val">' + REL_PDV.n + '</p><p class="rev-sub">' + REL_PDV.dist + ' \u00b7 ' + REL_PDV.dep + '</p></div>';
  html += '<div class="rev-item"><p class="rev-lbl">Giro / Sub-Giro</p><p class="rev-val">' + g.value + ' \u00b7 ' + sg.value + '</p></div>';
  html += '<div class="rev-item"><p class="rev-lbl">Distribuidora del dia</p><p class="rev-val">' + dd.dist + '</p><p class="rev-sub">Mesa: ' + dd.mesa + ' \u00b7 ' + dd.vend + '</p></div>';

  if (REL_MODO === 'si') {
    html += '<div class="rev-item rev-green"><p class="rev-lbl">Pedido</p>';
    for (var i = 0; i < REL_PEDIDO.length; i++) {
      var p = REL_PEDIDO[i];
      html += '<p class="rev-sku">\u2022 ' + p.n + ' \u2014 ' + p.qty + ' UND x S/ ' + fmt(p.price || 0) + ' = <strong>S/ ' + fmt(p.qty * (p.price || 0)) + '</strong></p>';
    }
    html += '<p class="rev-total">Total: S/ ' + fmt(tot) + '</p></div>';
  } else {
    var det = getCausalDet();
    html += '<div class="rev-item rev-red"><p class="rev-lbl">Causal de no venta</p><p class="rev-val" style="color:#DC2626">' + CAUSALES[REL_CAUSAL].t + '</p>' + (det ? '<p class="rev-sub">' + det + '</p>' : '') + '</div>';
  }
  var ob = ge('f-obs');
  if (ob && ob.value) html += '<div class="rev-item"><p class="rev-lbl">Observaciones</p><p class="rev-val">' + ob.value + '</p></div>';

  var rc = ge('m-rev-content');
  if (rc) rc.innerHTML = html;
  openModal('m-revisar');
}

function confirmarRelevo() {
  var tot = 0;
  for (var i = 0; i < REL_PEDIDO.length; i++) tot += REL_PEDIDO[i].qty * (REL_PEDIDO[i].price || 0);
  var dd = APP_DD || {dist: '-', mesa: '-', vend: '-'};
  var hr = hora();
  var id = Date.now();
  var ob = ge('f-obs'); var obsVal = ob ? ob.value : '';
  var g = ge('f-giro'); var sg = ge('f-sub'); var ruc = ge('f-ruc');
  var causalTxt = REL_CAUSAL !== null ? CAUSALES[REL_CAUSAL].t : '';
  var causalDet = getCausalDet();

  var baseRow = [
    id, 'RELEVO', APP_FECHA, hr, APP_USER,
    dd.dist, dd.mesa, dd.vend,
    REL_PDV.n, ruc ? ruc.value : '', REL_PDV.d,
    REL_PDV.dist, REL_PDV.prov, REL_PDV.dep,
    g ? g.value : '', sg ? sg.value : '',
    REL_MODO === 'si' ? 'SI' : 'NO'
  ];

  var filas = [];
  if (REL_MODO === 'si' && REL_PEDIDO.length > 0) {
    for (var i = 0; i < REL_PEDIDO.length; i++) {
      var p = REL_PEDIDO[i];
      filas.push(baseRow.concat([p.e, p.n, p.m, p.qty, 'UND', p.price, p.qty * p.price, tot, '', '', obsVal]));
    }
  } else {
    filas.push(baseRow.concat(['', '', '', 0, '', 0, 0, 0, causalTxt, causalDet, obsVal]));
  }

  var reg = {
    id: id, fecha: APP_FECHA, hora: hr, user: APP_USER,
    pdv: REL_PDV.n, dist: REL_PDV.dist, dep: REL_PDV.dep,
    giro: g ? g.value : '', sub: sg ? sg.value : '',
    modo: REL_MODO, pedido: REL_PEDIDO.slice(),
    causal: REL_CAUSAL, causalTxt: causalTxt, causalDet: causalDet,
    obs: obsVal, total: REL_MODO === 'si' ? tot : 0,
    synced: false, filas: filas
  };

  APP_HIST.push(reg);
  saveHist();

  gasPost({accion: 'GUARDAR', filas: filas}, function(ok) {
    reg.synced = ok;
    if (!ok) APP_PEND.push({id: id, estado: 'pendiente', filas: filas});
    saveHist();
    actualizarConexion();
    refreshHome();
  });

  closeModal('m-revisar');
  resetRelevo();
  refreshHome();
  G('s-home');
}

function resetRelevo() {
  REL_PDV = null; REL_PEDIDO = []; REL_CAUSAL = null; REL_MODO = 'si'; REL_NP = false;
  var cs = ge('caus-sel'); if (cs) cs.value = '';
  var cd = ge('caus-detail'); if (cd) { cd.innerHTML = ''; cd.style.display = 'none'; }
  var ids = ['pdv-inp', 'f-giro', 'f-sub', 'f-ruc', 'f-obs', 'sku-inp', 'np-nm', 'np-dir'];
  for (var i = 0; i < ids.length; i++) { var el = ge(ids[i]); if (el) el.value = ''; }
  var hideIds = ['pdv-sel', 'pdv-drop', 'np-panel', 'sku-drop'];
  for (var i = 0; i < hideIds.length; i++) { var el = ge(hideIds[i]); if (el) el.style.display = 'none'; }
  var bn = ge('btn-np'); if (bn) bn.textContent = '\uff0b Crear nuevo punto de venta';
  var ew = ge('ped-empty'); if (ew) ew.style.display = 'block';
  var pw = ge('ped-wrap');  if (pw) pw.style.display = 'none';
  setModo('si');
}

// ─── HISTORIAL ───────────────────────────────────────────
function renderHist() {
  var h = histHoy();
  var hs = ge('hist-sub');
  if (hs) hs.textContent = h.length + ' visita(s)';
  fHist('all', null);
}

function fHist(f, btn) {
  if (btn) {
    var chips = document.querySelectorAll('#hist-chips .chip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.remove('on');
    btn.classList.add('on');
  }
  var h = histHoy();
  var fil = [];
  for (var i = 0; i < h.length; i++) if (f === 'all' || h[i].modo === f) fil.push(h[i]);
  var list = ge('hist-list');
  if (!list) return;
  if (!fil.length) { list.innerHTML = '<div class="empty-state">Sin registros</div>'; return; }

  var html = '';
  for (var i = 0; i < fil.length; i++) {
    var r = fil[i];
    var pedHtml = '';
    if (r.modo === 'si' && r.pedido && r.pedido.length) {
      pedHtml = '<div class="ped-det">';
      for (var j = 0; j < r.pedido.length; j++) {
        var p = r.pedido[j];
        pedHtml += '<p class="ped-det-row">\u2022 ' + p.n + ' \u2014 ' + p.qty + ' UND x S/ ' + fmt(p.price || 0) + ' = <strong>S/ ' + fmt(p.qty * (p.price || 0)) + '</strong></p>';
      }
      pedHtml += '<p class="ped-det-total">Total: S/ ' + fmt(r.total) + '</p></div>';
    }
    var cauHtml = '';
    if (r.modo === 'no') {
      cauHtml = '<p class="hist-caus">' + (r.causalTxt || '') + '</p>';
      if (r.causalDet) cauHtml += '<p class="hist-det">' + r.causalDet + '</p>';
    }
    html += '<div class="hi"><div class="hi-top">';
    html += '<div class="hi-nm">' + r.pdv + '</div>';
    html += '<div class="hi-dt">' + (r.hora || '--:--') + ' \u00b7 ' + (r.dist || '') + ' \u00b7 ' + (r.dep || '') + '</div>';
    html += '<div class="hi-tags">';
    html += '<span class="tag ' + (r.modo === 'si' ? 'tg-green' : 'tg-amber') + '">' + (r.modo === 'si' ? '\u2713 S/ ' + fmt(r.total) : '\u2715 Sin pedido') + '</span>';
    html += '<span class="tag tg-gray">' + (r.giro || '') + '</span>';
    html += '<span class="tag ' + (r.synced ? 'tg-teal' : 'tg-amber') + '">' + (r.synced ? '\u2713 Sync' : 'Pendiente') + '</span>';
    if (r.pendienteBorrar)  html += '<span class="tag tg-red">\u23f3 Solicitud de eliminacion enviada</span>';
    if (r.pendienteEdicion) html += '<span class="tag tg-blue">\u23f3 Edicion enviada al supervisor</span>';
    html += '</div>' + pedHtml + cauHtml;
    if (r.obs) html += '<p class="hist-obs">\ud83d\udcac ' + r.obs + '</p>';
    html += '</div><div class="hi-foot">';
    if (r.modo === 'si') {
      html += '<button class="btn-xs" style="background:#DBEAFE;color:#1E40AF" onclick="solicitarEditarRelevo(\'' + r.id + '\')">\u270f\ufe0f Solicitar editar</button>';
    }
    html += '<button class="btn-xs btn-del" onclick="solicitarBorrarRelevo(\'' + r.id + '\')">\ud83d\uddd1 Solicitar eliminar</button>';
    html += '</div></div>';
  }
  list.innerHTML = html;
}

// ─── BUSCAR SUPERVISOR A CARGO DE LA PROMOTORA ───────────
function supervisorDe(usuario) {
  if (typeof SUP_MAP === 'undefined') return '';
  for (var sup in SUP_MAP) {
    var lista = SUP_MAP[sup] || [];
    for (var i = 0; i < lista.length; i++) {
      if (lista[i] === usuario) return sup;
    }
  }
  return '';
}

// ─── SOLICITAR BORRAR (promotora pide aprobacion al supervisor) ───
function solicitarBorrarRelevo(idr) {
  var reg = null;
  for (var i = 0; i < APP_HIST.length; i++) {
    if (String(APP_HIST[i].id) === String(idr)) { reg = APP_HIST[i]; break; }
  }
  if (!reg) { alert('No se encontro el relevo'); return; }
  if (!confirm('\u00bfSolicitar eliminar este relevo?\n\nPDV: ' + reg.pdv + '\n\nTu supervisor debera aprobar esta solicitud antes de que se elimine del sistema.')) return;

  var sup = supervisorDe(APP_USER);
  if (!sup) { alert('No se encontro tu supervisor a cargo. Avisale antes de solicitar la eliminacion.'); return; }

  var antes = '';
  if (reg.modo === 'si') {
    antes = 'Pedido S/ ' + fmt(reg.total || 0);
    if (reg.pedido && reg.pedido.length) {
      antes += ' (' + reg.pedido.length + ' SKU' + (reg.pedido.length !== 1 ? 's' : '') + ')';
    }
  } else {
    antes = 'Sin pedido' + (reg.causalTxt ? ' \u2014 ' + reg.causalTxt : '');
  }

  gasPost({
    accion: 'SOLICITAR_MOD',
    usuario: APP_USER,
    supervisor: sup,
    tipo: 'BORRAR',
    id_relevo: String(idr),
    pdv: reg.pdv || '',
    fecha_relevo: reg.fecha || APP_FECHA,
    antes: antes,
    despues: 'ELIMINAR este relevo',
    payload: null
  }, function(ok) {
    if (ok) {
      // Marcar visualmente en local (sin borrar) que esta esperando aprobacion
      reg.pendienteBorrar = true;
      saveHist();
      renderHist();
      alert('\u2713 Solicitud enviada a tu supervisor (' + sup + ').\n\nEl relevo se eliminara cuando el supervisor la apruebe.');
    } else {
      alert('\u26a0\ufe0f No se pudo enviar la solicitud. Verifica tu conexion.');
    }
  });
}

// ─── SOLICITAR EDITAR (abre modal con SKUs editables) ───
var _editProm = null;

function solicitarEditarRelevo(idr) {
  var reg = null;
  for (var i = 0; i < APP_HIST.length; i++) {
    if (String(APP_HIST[i].id) === String(idr)) { reg = APP_HIST[i]; break; }
  }
  if (!reg) { alert('No se encontro el relevo'); return; }
  if (reg.modo !== 'si' || !reg.pedido || !reg.pedido.length) {
    alert('Solo se pueden editar relevos CON pedido.');
    return;
  }
  // Clonar items para edicion
  _editProm = {
    id: String(idr),
    pdv: reg.pdv,
    items: JSON.parse(JSON.stringify(reg.pedido))
  };
  renderEditPromModal();
  openModal('m-edit-prom');
}

function renderEditPromModal() {
  if (!_editProm) return;
  var tit = ge('editp-titulo');
  if (tit) tit.textContent = _editProm.pdv;
  var body = ge('editp-body');
  if (!body) return;
  var html = '';
  for (var i = 0; i < _editProm.items.length; i++) {
    var it = _editProm.items[i];
    html += '<div style="background:#F8FAFC;border-radius:10px;padding:11px;margin-bottom:9px">';
    html += '<p style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:8px">' + it.n + '</p>';
    html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
    html += '<div><label class="lbl" style="font-size:10px">Cantidad</label>';
    html += '<input id="editp-qty-' + i + '" class="inp" type="number" min="1" step="1" inputmode="numeric" value="' + it.qty + '" style="height:40px"/></div>';
    html += '<div><label class="lbl" style="font-size:10px">Precio UND S/</label>';
    html += '<input id="editp-price-' + i + '" class="inp" type="number" min="0" step="0.01" inputmode="decimal" value="' + it.price + '" style="height:40px"/></div>';
    html += '</div></div>';
  }
  body.innerHTML = html;
}

function enviarSolicitudEdicion() {
  if (!_editProm) return;
  var items = _editProm.items;
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    var qe = ge('editp-qty-' + i);
    var pe = ge('editp-price-' + i);
    var q  = qe ? parseInt(qe.value, 10) : items[i].qty;
    var p  = pe ? parseFloat(pe.value)  : items[i].price;
    if (isNaN(q) || q < 1) { alert('Cantidad invalida en SKU ' + (i+1)); return; }
    if (isNaN(p) || p < 0) { alert('Precio invalido en SKU ' + (i+1)); return; }
    items[i].qty = q;
    items[i].price = p;
    total += q * p;
  }
  var sup = supervisorDe(APP_USER);
  if (!sup) { alert('No se encontro tu supervisor a cargo. Avisale antes de solicitar la edicion.'); return; }

  // Buscar el relevo original para el "antes"
  var reg = null;
  for (var j = 0; j < APP_HIST.length; j++) {
    if (String(APP_HIST[j].id) === _editProm.id) { reg = APP_HIST[j]; break; }
  }
  var antes = reg ? 'S/ ' + fmt(reg.total || 0) + ' (' + (reg.pedido || []).length + ' SKUs)' : '';
  var despues = 'S/ ' + fmt(total) + ' (' + items.length + ' SKUs)';

  closeModal('m-edit-prom');
  if (!confirm('\u00bfEnviar solicitud de edicion a tu supervisor?\n\nNuevo total: S/ ' + fmt(total) + '\n\nTu supervisor (' + sup + ') debera aprobarla para que se actualice en el sistema.')) {
    return;
  }

  gasPost({
    accion: 'SOLICITAR_MOD',
    usuario: APP_USER,
    supervisor: sup,
    tipo: 'EDITAR',
    id_relevo: _editProm.id,
    pdv: _editProm.pdv,
    fecha_relevo: reg ? reg.fecha : APP_FECHA,
    antes: antes,
    despues: despues,
    payload: {items: items, total: total}
  }, function(ok) {
    if (ok) {
      // Marcar visualmente en local
      if (reg) {
        reg.pendienteEdicion = true;
        saveHist();
        renderHist();
      }
      alert('\u2713 Solicitud enviada a tu supervisor (' + sup + ').\n\nLos cambios se aplicaran cuando el supervisor apruebe la solicitud.');
    } else {
      alert('\u26a0\ufe0f No se pudo enviar la solicitud. Verifica tu conexion.');
    }
  });
  _editProm = null;
}

// ─── BORRAR LOCAL (solo se llama tras aprobacion del supervisor — uso interno) ───

function borrarRelevo(id) {
  if (!confirm('\u00bfEliminar este relevo?')) return;
  var nh = [];
  for (var i = 0; i < APP_HIST.length; i++) if (APP_HIST[i].id !== id) nh.push(APP_HIST[i]);
  APP_HIST = nh;
  gasPost({accion: 'BORRAR', id: String(id)}, null);
  saveHist();
  renderHist();
  refreshHome();
}

// ─── CIERRE ──────────────────────────────────────────────
function buildCierre() {
  var h = histHoy();
  var m = metricas(h);

  var stats = ge('cierre-stats');
  if (stats) {
    var data = [
      ['\ud83c\udfea', m.vis, 'PDVs visitados'],
      ['\u2705', m.cv, 'Con venta'],
      ['\u274c', m.sv, 'Sin venta'],
      ['\ud83d\udcca', m.neto, 'Neto visitados'],
      ['\ud83d\udcc8', m.ef + '%', 'Efectividad'],
      ['\ud83d\udcb0', 'S/ ' + fmt(m.tot), 'Total']
    ];
    var html = '';
    for (var i = 0; i < data.length; i++) {
      html += '<div class="cst"><div class="cst-ico">' + data[i][0] + '</div><div class="cst-val">' + data[i][1] + '</div><div class="cst-lbl">' + data[i][2] + '</div></div>';
    }
    stats.innerHTML = html;
  }

  // Consolidar SKUs vendidos del dia: agrupar por EAN y sumar cantidades + total
  var skuMap = {};
  for (var i = 0; i < h.length; i++) {
    if (h[i].modo !== 'si' || !h[i].pedido) continue;
    for (var j = 0; j < h[i].pedido.length; j++) {
      var p = h[i].pedido[j];
      if (!skuMap[p.e]) skuMap[p.e] = {n: p.n, qty: 0, tot: 0};
      skuMap[p.e].qty += (p.qty || 0);
      skuMap[p.e].tot += (p.qty || 0) * (p.price || 0);
    }
  }
  var skuLines = [];
  for (var k in skuMap) {
    skuLines.push('\u2022 ' + skuMap[k].n + ' (' + skuMap[k].qty + ' UND) = S/ ' + fmt(skuMap[k].tot));
  }

  var lines = [];
  lines.push('\ud83d\udccb CIERRE DEL DIA \u2014 ' + fmtS(APP_FECHA));
  lines.push('\ud83d\udc64 ' + APP_USER);
  var _dd = APP_DD;
  if(!_dd || !_dd.vend){ try{ var _lm=JSON.parse(localStorage.getItem('s2s_mc_last_'+APP_USER)||'null'); if(_lm && _lm.fecha===APP_FECHA && _lm.dist) _dd={dist:_lm.dist, mesa:_lm.mesa||'', vend:_lm.vend||''}; }catch(e){} }
  if (_dd && _dd.dist) {
    lines.push('\ud83d\ude9a Distribuidora: ' + _dd.dist);
    if(_dd.mesa) lines.push('\ud83e\ude91 Mesa: ' + _dd.mesa);
    if(_dd.vend) lines.push('\ud83d\udc68\u200d\ud83d\udcbc Vendedor: ' + _dd.vend);
  }
  lines.push('');
  lines.push('\ud83c\udfea PDVs visitados: ' + m.vis);
  lines.push('\u2705 Con venta: ' + m.cv);
  lines.push('\u274c Sin venta: ' + m.sv);
  lines.push('\ud83d\udcca Neto visitados: ' + m.neto);
  lines.push('\ud83d\udcc8 Efectividad: ' + m.ef + '%');
  lines.push('\ud83d\udcb0 Total S/: ' + fmt(m.tot));
  if (skuLines.length) {
    lines.push('');
    lines.push('\ud83d\udce6 SKUs vendidos:');
    for (var i = 0; i < skuLines.length; i++) lines.push(skuLines[i]);
  }
  lines.push('');
  lines.push('Enviado desde Aspery');

  var cm = ge('cierre-msg');
  if (cm) cm.value = lines.join('\n');
  setCierre();
}

function compartir() {
  var m = ge('cierre-msg');
  if (m) window.open('https://wa.me/?text=' + encodeURIComponent(m.value));
}

function copiar() {
  var m = ge('cierre-msg');
  if (!m) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(m.value).then(function() { alert('\u00a1Mensaje copiado!'); }).catch(function() { copiarFallback(m); });
  } else { copiarFallback(m); }
}

function copiarFallback(m) {
  m.select();
  try { document.execCommand('copy'); alert('\u00a1Mensaje copiado!'); }
  catch (e) { alert('Manten presionado el texto para copiarlo'); }
}

// ─── SINCRONIZAR ─────────────────────────────────────────
// Timer global para autocierre tras sincronizacion exitosa
var _syncAutoCloseTimer = null;
var _syncCountdownInt   = null;

function initSync() {
  // Cancelar cualquier timer anterior si vuelve a entrar
  if (_syncAutoCloseTimer) { clearTimeout(_syncAutoCloseTimer); _syncAutoCloseTimer = null; }
  if (_syncCountdownInt)   { clearInterval(_syncCountdownInt);  _syncCountdownInt = null; }
  var h = histHoy();
  var sy = 0;
  for (var i = 0; i < h.length; i++) if (h[i].synced) sy++;
  var sa = ge('sy-app');  if (sa) sa.textContent = h.length;
  var ss = ge('sy-sh');   if (ss) ss.textContent = sy;
  var sp = ge('sy-pend'); if (sp) sp.textContent = h.length - sy;
  var so = ge('sync-ok'); if (so) so.style.display = 'none';
  var sv = ge('sy-volver'); if (sv) sv.style.display = 'none';
  var btn = ge('sy-btn');
  if (btn) { btn.style.display = 'flex'; btn.disabled = false; btn.textContent = '\ud83d\udd04 Validar y sincronizar'; }
}

function doSync() {
  var btn = ge('sy-btn');
  if (btn) { btn.disabled = true; btn.textContent = '\u23f3 Verificando en Google Sheets...'; }
  var h = histHoy();
  if (!h.length) { syncDone(0, 0); return; }

  // 1. Consultar que hay en Sheets
  gasGet({accion: 'listar', usuario: APP_USER, fecha: APP_FECHA}, function(resp) {
    var idsSheets = {};
    if (resp && resp.status === 'ok' && resp.filas) {
      for (var i = 0; i < resp.filas.length; i++) idsSheets[String(resp.filas[i][0])] = true;
    }
    // 2. Marcar los que ya estan; reenviar faltantes
    var faltantes = [];
    for (var i = 0; i < h.length; i++) {
      if (idsSheets[String(h[i].id)]) { h[i].synced = true; }
      else if (!h[i].synced) { faltantes.push(h[i]); }
    }
    if (!faltantes.length) { saveHist(); contarYFinalizar(h); return; }

    var procesados = 0;
    for (var i = 0; i < faltantes.length; i++) {
      (function(reg) {
        gasPost({accion: 'GUARDAR', filas: reg.filas}, function(ok) {
          if (ok) reg.synced = true;
          procesados++;
          if (procesados === faltantes.length) { saveHist(); contarYFinalizar(h); }
        });
      })(faltantes[i]);
    }
  });
}

function contarYFinalizar(h) {
  var sy = 0;
  for (var i = 0; i < h.length; i++) if (h[i].synced) sy++;
  syncDone(sy, h.length);
}

function syncDone(synced, total) {
  var ss = ge('sy-sh');   if (ss) ss.textContent = synced;
  var sp = ge('sy-pend'); if (sp) sp.textContent = total - synced;
  var btn = ge('sy-btn');
  if (synced === total) {
    var so = ge('sync-ok'); if (so) so.style.display = 'block';
    var st = ge('sy-ok-txt'); if (st) st.textContent = total + ' de ' + total + ' relevos almacenados';
    if (btn) btn.style.display = 'none';
    var sv = ge('sy-volver'); if (sv) sv.style.display = 'block';
    // Iniciar autocierre de sesion en 60 segundos con countdown
    iniciarAutoCierre(60);
  } else {
    if (btn) { btn.disabled = false; btn.textContent = '\ud83d\udd04 Reintentar (' + (total - synced) + ' pendientes)'; }
  }
}

function iniciarAutoCierre(segundos) {
  // Limpiar timers previos
  if (_syncAutoCloseTimer) { clearTimeout(_syncAutoCloseTimer); _syncAutoCloseTimer = null; }
  if (_syncCountdownInt)   { clearInterval(_syncCountdownInt);  _syncCountdownInt = null; }
  var restante = segundos;
  var cdNum = ge('sy-cd-num');
  if (cdNum) cdNum.textContent = restante;
  // Actualizar contador cada segundo
  _syncCountdownInt = setInterval(function() {
    restante--;
    var n = ge('sy-cd-num');
    if (n) n.textContent = restante > 0 ? restante : 0;
    if (restante <= 0) {
      clearInterval(_syncCountdownInt);
      _syncCountdownInt = null;
    }
  }, 1000);
  // Cerrar sesion al cumplir el tiempo
  _syncAutoCloseTimer = setTimeout(function() {
    finalizarDia();
  }, segundos * 1000);
}

function finalizarDia() {
  // Limpiar timers de autocierre antes de salir
  if (_syncAutoCloseTimer) { clearTimeout(_syncAutoCloseTimer); _syncAutoCloseTimer = null; }
  if (_syncCountdownInt)   { clearInterval(_syncCountdownInt);  _syncCountdownInt = null; }
  setCierre();
  ejecutarSalida();
}

// ─── SUPERVISOR ──────────────────────────────────────────
var _supProms = [];
var _supFecha = '';
var _supData  = {};   // usuario -> {tot,v,cv,n,ef,cierre,visitas[]}

function initSup() {
  _supProms = SUP_MAP[APP_USER] || [];
  _supFecha = APP_FECHA;
  var av = ge('sup-av');   if (av) av.textContent = APP_USER.slice(3, 5);
  var su = ge('sup-user'); if (su) su.textContent = APP_USER;
  var ss = ge('sup-sub');  if (ss) ss.textContent = SUP_NAMES[APP_USER] || APP_USER;
  var tb = ge('sup-team-badge'); if (tb) tb.textContent = _supProms.length + ' promotoras';
  actualizarFechaSupTxt();
  cargarDataEquipo();
  renderApro();
  G('s-sup');
}

function actualizarFechaSupTxt() {
  var dias = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
  var dt = new Date(_supFecha + 'T12:00:00');
  var ft = ge('sup-fecha-txt');
  if (ft) ft.textContent = dias[dt.getDay()] + ', ' + fmtS(_supFecha);
}

function cargarDataEquipo() {
  _supData = {};
  // Consultar GAS por equipo
  gasGet({accion: 'listar_equipo', promotoras: _supProms.join(','), fecha: _supFecha}, function(resp) {
    if (resp && resp.status === 'ok' && resp.filas) {
      procesarFilasEquipo(resp.filas);
    }
    renderSupTotales();
    renderProms('all');
  });
  // Render inicial (vacio o con lo que haya)
  renderSupTotales();
  renderProms('all');
}

function procesarFilasEquipo(filas) {
  // Agrupar por usuario y por ID (un relevo puede tener varias filas-producto)
  var porUser = {};
  for (var i = 0; i < filas.length; i++) {
    var f = filas[i];
    var u = String(f[4]);
    var idr = String(f[0]);
    if (!porUser[u]) porUser[u] = {};
    if (!porUser[u][idr]) {
      porUser[u][idr] = {
        id: idr,
        pdv: f[8],
        hora: f[3],
        fecha: f[2],
        pedido: String(f[16]) === 'SI',
        total: 0,
        causal: f[25] || '',
        causalDet: f[26] || '',
        obs: f[27] || '',
        items: []   // SKUs vendidos
      };
    }
    if (String(f[16]) === 'SI') {
      porUser[u][idr].total = parseFloat(f[24]) || porUser[u][idr].total;
      porUser[u][idr].items.push({
        e: f[17], n: f[18], m: f[19],
        qty: parseInt(f[20], 10) || 0,
        price: parseFloat(f[22]) || 0
      });
    }
  }
  for (var u in porUser) {
    var regs = porUser[u];
    var v = 0, cv = 0, tot = 0, ext = 0;
    var visitas = [];
    for (var idr in regs) {
      var r = regs[idr];
      v++;
      if (r.pedido) { cv++; tot += r.total; }
      else {
        // identificar si causal es externa
        for (var k = 0; k < CAUSALES.length; k++) {
          if (CAUSALES[k].t === r.causal && !CAUSALES[k].promotor) { ext++; break; }
        }
      }
      visitas.push(r);
    }
    var neto = v - ext;
    var ef = neto > 0 ? Math.round(cv / neto * 100) : 0;
    _supData[u] = {tot: tot, v: v, cv: cv, n: neto, ef: ef, cierre: false, visitas: visitas};
  }
}

function renderSupTotales() {
  var tot = 0, tv = 0, tcv = 0, tn = 0;
  for (var i = 0; i < _supProms.length; i++) {
    var d = _supData[_supProms[i]];
    if (d) { tot += d.tot; tv += d.v; tcv += d.cv; tn += d.n; }
  }
  var tef = tn > 0 ? Math.round(tcv / tn * 100) : 0;
  var st = ge('sup-total'); if (st) st.textContent = 'S/ ' + fmt(tot);
  var ts = ge('sup-tot-stats');
  if (ts) {
    var data = [[tv, 'Visitados', 'var(--text)'], [tcv, 'Con venta', 'var(--green)'], [tn, 'Neto', 'var(--blue)'], [tef + '%', 'Efect.', 'var(--text)']];
    var html = '';
    for (var i = 0; i < data.length; i++) {
      html += '<div class="sup-stat"><div class="sup-stat-val" style="color:' + data[i][2] + '">' + data[i][0] + '</div><div class="sup-stat-lbl">' + data[i][1] + '</div></div>';
    }
    ts.innerHTML = html;
  }
}

function fProm(f, btn) {
  var chips = document.querySelectorAll('#sup-chips .chip');
  for (var i = 0; i < chips.length; i++) chips[i].classList.remove('on');
  if (btn) btn.classList.add('on');
  renderProms(f);
}

function renderProms(filter) {
  var list = ge('prom-list');
  if (!list) return;
  var PAL = {PROMLIM1: '#DBEAFE,#1E40AF', PROMLIM3: '#D1FAE5,#065F46', PROMLIM5: '#FEF3C7,#92400E', PROMLIM6: '#FEE2E2,#991B1B', PROMAQP: '#EDE9FE,#5B21B6', PROMCUS: '#FCE7F3,#9D174D', PROMTAC: '#E0F2FE,#075985', PROMHYO: '#ECFDF5,#064E3B', PROMTPP: '#FFF7ED,#7C2D12', PROMCIX: '#F1F5F9,#1E293B', PROMTRUX: '#FDF2F8,#831843', PROMICA: '#FFFBEB,#78350F', PROMPIU: '#EEF2FF,#3730A3'};
  var html = '';
  for (var i = 0; i < _supProms.length; i++) {
    var p = _supProms[i];
    var d = _supData[p] || {tot: 0, v: 0, cv: 0, n: 0, ef: 0, cierre: false, visitas: []};
    var tieneData = d.v > 0;
    if (filter === 'cierre' && !tieneData) continue;
    if (filter === 'no-cierre' && tieneData) continue;
    var clr = (PAL[p] || '#E2E8F0,#475569').split(',');
    var efCol = d.ef >= 70 ? 'var(--green)' : d.ef >= 55 ? 'var(--amber)' : 'var(--red)';
    html += '<div class="pcard" onclick="showDet(\'' + p + '\')">';
    html += '<div class="pc-top">';
    html += '<div class="pc-av" style="background:' + clr[0] + ';color:' + clr[1] + '">' + p.slice(-2) + '</div>';
    html += '<div style="flex:1"><p class="pc-nm">' + p + '</p><p class="pc-dist">' + ((DIST_MAP[p] || [])[0] || '-') + '</p></div>';
    html += '<div class="pc-monto"><p class="pc-tot">S/ ' + fmt(d.tot) + '</p><p class="pc-tot-lbl">vendido</p></div>';
    html += '</div><div class="pc-stats">';
    html += '<div class="ps"><div class="ps-val">' + d.v + '</div><div class="ps-lbl">Visitas</div></div>';
    html += '<div class="ps"><div class="ps-val" style="color:var(--green)">' + d.cv + '</div><div class="ps-lbl">Con venta</div></div>';
    html += '<div class="ps"><div class="ps-val" style="color:var(--blue)">' + d.n + '</div><div class="ps-lbl">Neto</div></div>';
    html += '<div class="ps"><div class="ps-val" style="color:' + efCol + '">' + d.ef + '%</div><div class="ps-lbl">Efect.</div></div>';
    html += '</div><div class="pc-status">';
    html += '<div class="dot ' + (tieneData ? 'dot-g' : 'dot-r') + '"></div>';
    html += '<p class="pc-status-txt">' + (tieneData ? '\u2705 ' + d.v + ' registros en Sheets' : '\u26a0\ufe0f Sin registros aun') + '</p>';
    html += '</div></div>';
  }
  list.innerHTML = html || '<div class="empty-state">Sin promotoras con ese filtro</div>';
}

function showDet(u) {
  var d = _supData[u] || {tot: 0, v: 0, cv: 0, n: 0, ef: 0, visitas: []};
  _detUserActual = u; // para los handlers de borrar/editar
  var t1 = ge('det-titulo'); if (t1) t1.textContent = u;
  var t2 = ge('det-sub');    if (t2) t2.textContent = (DIST_MAP[u] || [])[0] || '-';
  var t3 = ge('det-tot');    if (t3) t3.textContent = 'S/ ' + fmt(d.tot);
  var t4 = ge('det-v');      if (t4) t4.textContent = d.v;
  var t5 = ge('det-cv');     if (t5) t5.textContent = d.cv;
  var t6 = ge('det-n');      if (t6) t6.textContent = d.n;
  var t7 = ge('det-ef');     if (t7) t7.textContent = d.ef + '%';
  var al = ge('det-alert');  if (al) al.style.display = d.v > 0 ? 'none' : 'flex';
  var dv = ge('det-visitas');
  if (dv) {
    if (!d.visitas.length) {
      dv.innerHTML = '<div class="empty-state">Sin visitas registradas</div>';
    } else {
      var html = '';
      for (var i = 0; i < d.visitas.length; i++) {
        var v = d.visitas[i];
        html += '<div class="det-visit" style="flex-direction:column;align-items:stretch;gap:8px;padding:12px 14px">';
        html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">';
        html += '<div style="flex:1;min-width:0"><p class="dv-nm">' + v.pdv + '</p><p class="dv-dt">' + (v.hora || '--:--') + '</p></div>';
        html += '<span class="tag ' + (v.pedido ? 'tg-green' : 'tg-amber') + '">' + (v.pedido ? 'S/ ' + fmt(v.total) : 'Sin pedido') + '</span>';
        html += '</div>';
        if (!v.pedido && v.causal) {
          html += '<p style="font-size:12px;color:var(--red);font-weight:500">\u26a0\ufe0f ' + v.causal + '</p>';
          if (v.causalDet) html += '<p style="font-size:11px;color:var(--t2);background:var(--amber-l);border-radius:6px;padding:6px 8px">' + v.causalDet + '</p>';
        }
        if (v.pedido && v.items && v.items.length) {
          html += '<div style="background:#F8FAFC;border-radius:8px;padding:8px 10px;font-size:11px;color:var(--t2)">';
          for (var j = 0; j < v.items.length; j++) {
            var it = v.items[j];
            html += '<p style="margin-bottom:2px">\u2022 ' + it.n + ' \u2014 ' + it.qty + ' UND \u00d7 S/ ' + fmt(it.price) + ' = S/ ' + fmt(it.qty * it.price) + '</p>';
          }
          html += '</div>';
        }
        if (v.obs) html += '<p style="font-size:11px;color:var(--t2);font-style:italic">\ud83d\udcac ' + v.obs + '</p>';
        html += '<div style="display:flex;gap:8px;margin-top:4px">';
        html += '<button class="btn-xs btn-del" onclick="supBorrarRelevo(\'' + v.id + '\',\'' + u + '\')">\ud83d\uddd1 Eliminar</button>';
        html += '<button class="btn-xs" style="background:#DBEAFE;color:#1E40AF" onclick="supEditarRelevo(\'' + v.id + '\',\'' + u + '\')">\u270f\ufe0f Editar precio/cantidad</button>';
        html += '</div>';
        html += '</div>';
      }
      dv.innerHTML = html;
    }
  }
  G('s-sup-det');
}

var _detUserActual = '';

function supBorrarRelevo(idr, user) {
  // Validacion estricta del ID
  var idStr = String(idr || '').trim();
  if (!idStr || idStr.length < 10 || !/^\d+$/.test(idStr)) {
    alert('ID de relevo invalido. No se puede eliminar.\n\nID recibido: "' + idStr + '"');
    return;
  }
  // Mostrar contexto del relevo especifico que se va a borrar
  var d = _supData[user];
  var visita = null;
  if (d && d.visitas) {
    for (var i = 0; i < d.visitas.length; i++) {
      if (String(d.visitas[i].id) === idStr) { visita = d.visitas[i]; break; }
    }
  }
  var detVisita = visita ? (visita.pdv + ' (' + (visita.hora || '--:--') + ')') : ('ID ' + idStr);
  if (!confirm('\u00bfEliminar SOLO este relevo?\n\n' + detVisita + '\nUsuario: ' + user + '\n\nSe eliminaran unicamente las filas con el ID ' + idStr + '. Los otros relevos de la promotora NO se tocan.')) return;
  // Borrar en Google Sheets via GAS
  gasPost({accion: 'BORRAR', id: idStr}, function(ok, resp) {
    if (ok) {
      var n = (resp && resp.borradas) ? resp.borradas : '?';
      alert('\u2713 Relevo eliminado correctamente.\n\n' + n + ' fila(s) borrada(s) en Google Sheets.');
      // Recargar datos del equipo
      cargarDataEquipo();
      // Refrescar la pantalla actual
      setTimeout(function() { showDet(user); }, 800);
    } else {
      var msg = (resp && resp.msg) ? resp.msg : 'Verifica tu conexion e intenta de nuevo.';
      alert('\u26a0\ufe0f No se pudo eliminar.\n\n' + msg);
    }
  });
}

function supEditarRelevo(idr, user) {
  // Buscar la visita en _supData
  var d = _supData[user];
  if (!d) return;
  var visita = null;
  for (var i = 0; i < d.visitas.length; i++) {
    if (String(d.visitas[i].id) === String(idr)) { visita = d.visitas[i]; break; }
  }
  if (!visita) { alert('No se encontro el relevo'); return; }
  if (!visita.pedido) {
    alert('Solo se pueden editar relevos CON pedido. Para "Sin pedido" usa Eliminar y la promotora lo registra de nuevo.');
    return;
  }
  // Abrir modal de edicion con sus SKUs
  _editandoRelevo = {id: idr, user: user, items: JSON.parse(JSON.stringify(visita.items || [])), pdv: visita.pdv};
  renderEditModal();
  openModal('m-edit-relevo');
}

var _editandoRelevo = null;

function renderEditModal() {
  if (!_editandoRelevo) return;
  var tit = ge('edit-titulo');
  if (tit) tit.textContent = _editandoRelevo.pdv + ' \u00b7 ' + _editandoRelevo.user;
  var body = ge('edit-body');
  if (!body) return;
  var html = '';
  if (!_editandoRelevo.items.length) {
    html = '<p style="text-align:center;color:var(--t3);padding:20px">Sin productos para editar</p>';
  } else {
    for (var i = 0; i < _editandoRelevo.items.length; i++) {
      var it = _editandoRelevo.items[i];
      html += '<div style="background:#F8FAFC;border-radius:10px;padding:11px;margin-bottom:9px">';
      html += '<p style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:8px">' + it.n + '</p>';
      html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">';
      html += '<div><label class="lbl" style="font-size:10px">Cantidad</label>';
      html += '<input id="edit-qty-' + i + '" class="inp" type="number" min="1" step="1" inputmode="numeric" value="' + it.qty + '" style="height:40px"/></div>';
      html += '<div><label class="lbl" style="font-size:10px">Precio UND S/</label>';
      html += '<input id="edit-price-' + i + '" class="inp" type="number" min="0" step="0.01" inputmode="decimal" value="' + it.price + '" style="height:40px"/></div>';
      html += '</div></div>';
    }
  }
  body.innerHTML = html;
}

function guardarEdicionRelevo() {
  if (!_editandoRelevo) return;
  // Leer valores editados
  var items = _editandoRelevo.items;
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    var qe = ge('edit-qty-' + i);
    var pe = ge('edit-price-' + i);
    var q = qe ? parseInt(qe.value, 10) : items[i].qty;
    var p = pe ? parseFloat(pe.value) : items[i].price;
    if (isNaN(q) || q < 1) { alert('Cantidad invalida en SKU ' + (i+1)); return; }
    if (isNaN(p) || p < 0) { alert('Precio invalido en SKU ' + (i+1)); return; }
    items[i].qty = q;
    items[i].price = p;
    total += q * p;
  }
  // Enviar al GAS: accion ACTUALIZAR con los nuevos items
  var payload = {
    accion: 'ACTUALIZAR',
    id: String(_editandoRelevo.id),
    items: items,
    total: total
  };
  closeModal('m-edit-relevo');
  // Confirmar antes
  if (!confirm('Guardar cambios en Google Sheets?\n\nNuevo total: S/ ' + fmt(total))) return;
  gasPost(payload, function(ok) {
    if (ok) {
      alert('\u2713 Cambios guardados correctamente');
      var u = _editandoRelevo.user;
      _editandoRelevo = null;
      cargarDataEquipo();
      setTimeout(function() { showDet(u); }, 800);
    } else {
      alert('\u26a0\ufe0f No se pudieron guardar los cambios. Verifica tu conexion.');
    }
  });
}

function toggleDatePicker() {
  var pk = ge('date-picker');
  if (!pk) return;
  if (pk.style.display === 'block') { pk.style.display = 'none'; return; }
  var dias = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
  var html = '';
  for (var i = 0; i < 7; i++) {
    var d = new Date();
    d.setDate(d.getDate() - i);
    var y = d.getFullYear();
    var mm = ('0' + (d.getMonth() + 1)).slice(-2);
    var dd = ('0' + d.getDate()).slice(-2);
    var val = y + '-' + mm + '-' + dd;
    var lbl = (i === 0 ? 'Hoy \u2014 ' : '') + dias[d.getDay()] + ' ' + dd + '/' + mm + '/' + y;
    var active = val === _supFecha;
    html += '<button class="date-opt' + (active ? ' active' : '') + '" onclick="setSupFecha(\'' + val + '\')">' + lbl + (active ? ' \u2713' : '') + '</button>';
  }
  var dl = ge('date-list');
  if (dl) dl.innerHTML = html;
  pk.style.display = 'block';
}

function setSupFecha(val) {
  _supFecha = val;
  var pk = ge('date-picker');
  if (pk) pk.style.display = 'none';
  actualizarFechaSupTxt();
  cargarDataEquipo();
}

// ─── APROBACIONES ────────────────────────────────────────
var APRO = [];

function renderApro() {
  // Consultar modificaciones pendientes del GAS
  gasGet({accion: 'modificaciones', usuario: APP_USER}, function(resp) {
    APRO = [];
    if (resp && resp.status === 'ok' && resp.mods) {
      for (var i = 0; i < resp.mods.length; i++) {
        var m = resp.mods[i];
        APRO.push({
          id:     String(m[0]),
          fecha:  m[1],
          user:   m[2],
          pdv:    m[3],
          fechaRel: m[4],
          antes:  m[5],
          despues: m[6],
          tipo:   String(m[8] || 'EDITAR').toUpperCase(),
          idRel:  String(m[10] || '')
        });
      }
    }
    pintarApro();
  });
  pintarApro();
}

function pintarApro() {
  var sub = ge('apro-sub');
  if (sub) sub.textContent = APRO.length + ' pendiente(s)';
  var emp = ge('apro-empty');
  var list = ge('apro-list');
  if (!APRO.length) {
    if (emp) emp.style.display = 'block';
    if (list) list.innerHTML = '';
    return;
  }
  if (emp) emp.style.display = 'none';
  var html = '<button class="btn btn-dark" style="margin-bottom:12px" onclick="aproTodas()">\u2705 Aprobar todas las modificaciones</button>';
  for (var i = 0; i < APRO.length; i++) {
    var a = APRO[i];
    var tipoLbl = a.tipo === 'BORRAR' ? '\ud83d\uddd1 Eliminar relevo' : '\u270f\ufe0f Editar relevo';
    var tipoTag = a.tipo === 'BORRAR' ? 'tg-red' : 'tg-blue';
    html += '<div class="apr-item">';
    html += '<div class="apr-top">';
    html += '<div class="apr-av">' + (a.user || '').slice(-2) + '</div>';
    html += '<div style="flex:1"><p class="apr-user">' + a.user + '</p><p class="apr-fecha">' + a.fecha + '</p></div>';
    html += '<span class="tag ' + tipoTag + '">' + tipoLbl + '</span>';
    html += '</div>';
    html += '<div class="apr-det">';
    html += '<p class="apr-pdv">' + a.pdv + '</p>';
    html += '<p style="font-size:11px;color:var(--t3);margin-bottom:6px">Fecha relevo: ' + a.fechaRel + '</p>';
    html += '<p class="apr-antes">Antes: ' + a.antes + '</p>';
    html += '<p class="apr-despues">Despues: ' + a.despues + '</p>';
    html += '</div>';
    html += '<div class="apr-btns">';
    html += '<button class="btn-xs btn-del" onclick="resolverMod(\'' + a.id + '\',\'RECHAZAR\')">\u2715 Rechazar</button>';
    html += '<button class="btn-xs btn-apr" onclick="resolverMod(\'' + a.id + '\',\'APROBAR\')">\u2713 Aprobar</button>';
    html += '</div></div>';
  }
  if (list) list.innerHTML = html;
}

function resolverMod(id, res) {
  var accionLbl = res === 'APROBAR' ? 'aprobar' : 'rechazar';
  if (!confirm('\u00bfDeseas ' + accionLbl + ' esta solicitud?')) return;
  gasPost({accion: 'RESOLVER_MOD', id_mod: id, resolucion: res}, function(ok) {
    if (ok) {
      alert(res === 'APROBAR' ? '\u2713 Solicitud aprobada. Los cambios ya se reflejaron en Google Sheets.' : '\u2715 Solicitud rechazada.');
      // Quitar de la lista local
      var n = [];
      for (var i = 0; i < APRO.length; i++) if (APRO[i].id !== id) n.push(APRO[i]);
      APRO = n;
      pintarApro();
      // Recargar datos del equipo para reflejar cambios
      if (typeof cargarDataEquipo === 'function') cargarDataEquipo();
    } else {
      alert('\u26a0\ufe0f No se pudo procesar. Verifica tu conexion.');
    }
  });
}

function aproTodas() {
  for (var i = 0; i < APRO.length; i++) {
    gasPost({accion: 'RESOLVER_MOD', id_mod: APRO[i].id, resolucion: 'APROBAR'}, null);
  }
  APRO = [];
  pintarApro();
}

// ─── MANUALES ────────────────────────────────────────────
function initManualProm() {
  var body = ge('manual-prom-body');
  if (!body || body.getAttribute('data-loaded')) return;
  body.setAttribute('data-loaded', '1');
  var pasos = [
    ['\ud83d\udcf2','Instalar y entrar','Abre Aspery, permite Ubicaci\u00f3n ("Permitir siempre") y C\u00e1mara, e ingresa con tu usuario.'],
    ['\ud83d\udccd','Marcar inicio de ruta','Toca "Marcar inicio". Si el vendedor ya lleg\u00f3, elige "S\u00ed"; si vas sola, elige "Voy sola". T\u00f3mate la selfie.'],
    ['\ud83d\udc65','Marcar con vendedor','Si iniciaste sola, cuando llegue el vendedor toca "Marcar con vendedor" y t\u00f3mate la nueva selfie. Tu estado pasa a verde.'],
    ['\u2795','Relevar pedido','En cada punto de venta: elige el cliente, busca el SKU, pon la cantidad y guarda. Es obligatorio en cada visita.'],
    ['\u26a0\ufe0f','Alertas de stock','Reporta quiebre (0 unidades) o prequiebre (quedan pocas) de cualquier SKU. Tu supervisor lo ve al instante.'],
    ['\ud83c\udfc1','Fin de ruta','Al terminar, toca "Fin de ruta con vendedor" y comparte tu cierre por WhatsApp.'],
    ['\ud83d\udd04','Sincronizar','Si el bot\u00f3n de sincronizar aparece, t\u00f3calo para subir los relevos pendientes cuando tengas se\u00f1al.']
  ];
  var reglas = [
    'Mant\u00e9n Aspery ABIERTO durante tu ruta (registra tu ubicaci\u00f3n sola).',
    'Nunca cambies la fecha ni la hora de tu tel\u00e9fono.',
    'Marca inicio y fin SIEMPRE, con foto.',
    'Ten bater\u00eda suficiente para toda la jornada.'
  ];
  var html = '';
  html += '<div class="man-hero man-hero-blue"><p class="man-hero-ico">\ud83d\udcf1</p><p class="man-hero-ttl">Manual de Aspery</p><p class="man-hero-sub">Gu\u00eda completa para promotoras</p></div>';
  html += '<div class="sec"><div class="sec-body">';
  html += '<p style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:12px">\ud83d\udccb Paso a paso</p>';
  for (var i = 0; i < pasos.length; i++) {
    html += '<div class="man-step"><span class="man-step-ico">' + pasos[i][0] + '</span><div><p class="man-step-ttl">' + pasos[i][1] + '</p><p class="man-step-sub">' + pasos[i][2] + '</p></div></div>';
  }
  html += '</div></div>';
  html += '<div class="sec"><div class="sec-body">';
  html += '<p style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:12px">\u2b50 Reglas de oro</p>';
  for (var j = 0; j < reglas.length; j++) {
    html += '<div class="man-step"><span class="man-step-ico">\u2713</span><div><p class="man-step-sub" style="color:var(--text)">' + reglas[j] + '</p></div></div>';
  }
  html += '</div></div>';
  html += '<div style="text-align:center;font-size:11px;color:var(--t3);padding:14px">Aspery \u00b7 Desarrollado por SPG</div>';
  body.innerHTML = html;
}

function initManualSup() {
  var body = ge('manual-sup-body');
  if (!body || body.getAttribute('data-loaded')) return;
  body.setAttribute('data-loaded', '1');
  var pasos = [
    ['\ud83d\udcbb','Ingresa a Aspery Dash','Desde tu celular o PC, entra con tu usuario. Ver\u00e1s solo a tu equipo.'],
    ['\ud83d\udd50','Controla las horas','En Personal > Marcaciones ves ingreso, hora con vendedor, salida y total trabajado con vendedor.'],
    ['\ud83d\uddfa\ufe0f','Seguimiento en vivo','Toca "Ver recorrido" para ver el Status Day: el trayecto del d\u00eda punto por punto, en vivo.'],
    ['\u2705','Control de relevos','En "D\u00edas relevados" ves qui\u00e9n relev\u00f3 (\u2713) y qui\u00e9n no (\u2717), y qui\u00e9n est\u00e1 pendiente hoy.'],
    ['\ud83d\udea8','Atiende alertas','Hora manipulada, quiebres de stock y usuarios sin registros.']
  ];
  var html = '';
  html += '<div class="man-hero" style="background:linear-gradient(135deg,#0284C7,#0A2E52)"><p class="man-hero-ico">\ud83d\udcca</p><p class="man-hero-ttl">Manual del Supervisor</p><p class="man-hero-sub">Aspery Dash \u00b7 seguimiento del equipo</p></div>';
  html += '<div class="sec"><div class="sec-body">';
  html += '<p style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:12px">\ud83d\udccb Paso a paso</p>';
  for (var i = 0; i < pasos.length; i++) {
    html += '<div class="man-step"><span class="man-step-ico">' + pasos[i][0] + '</span><div><p class="man-step-ttl">' + pasos[i][1] + '</p><p class="man-step-sub">' + pasos[i][2] + '</p></div></div>';
  }
  html += '</div></div>';
  html += '<div style="text-align:center;font-size:11px;color:var(--t3);padding:14px">Aspery \u00b7 Desarrollado por SPG</div>';
  body.innerHTML = html;
}

function goBackManualSup() {
  if (APP_IS_SUP) supRedirect(); else G('s-home');
}

// ─── SERVICE WORKER / UPDATE ─────────────────────────────
function mostrarBannerUpdate() {
  var b = ge('banner-update');
  if (b) b.style.display = 'flex';
}

function aplicarActualizacion() {
  window.location.reload();
}

// ─── INICIALIZACION ──────────────────────────────────────
window.addEventListener('load', function() {
  // 1. Fecha de hoy autocargada, max = hoy
  var fe = ge('l-fecha');
  if (fe) {
    var td = today();
    fe.value = td;
    fe.max = td;
    fe.addEventListener('change', function() {
      if (this.value > today()) {
        this.value = today();
        showErr('Solo puedes seleccionar hoy o fechas anteriores');
      } else {
        hideErr();
      }
    });
  }

  // 2. Enter para avanzar en login
  var ue = ge('l-user');
  if (ue) ue.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') { var p = ge('l-pass'); if (p) p.focus(); }
  });
  var pe = ge('l-pass');
  if (pe) pe.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') doLogin();
  });

  // 3. Conexion
  window.addEventListener('online', function() { actualizarConexion(); procesarPendientes(); });
  window.addEventListener('offline', actualizarConexion);
  actualizarConexion();

  // 4. Cerrar dropdowns al tocar fuera
  document.addEventListener('click', function(e) {
    var t = e.target;
    var dentroP = false, dentroS = false;
    var n = t;
    while (n) {
      if (n.id === 'pdv-inp' || n.id === 'pdv-drop') dentroP = true;
      if (n.id === 'sku-inp' || n.id === 'sku-drop') dentroS = true;
      n = n.parentElement;
    }
    if (!dentroP) { var d1 = ge('pdv-drop'); if (d1) d1.style.display = 'none'; }
    if (!dentroS) { var d2 = ge('sku-drop'); if (d2) d2.style.display = 'none'; }
  });

  // 5. Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then(function(reg) {
      reg.addEventListener('updatefound', function() {
        var nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', function() {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) mostrarBannerUpdate();
        });
      });
    }).catch(function(e) { console.warn('SW:', e); });
    navigator.serviceWorker.addEventListener('message', function(e) {
      if (e.data && e.data.tipo === 'NUEVA_VERSION') mostrarBannerUpdate();
    });
  }

  console.log('S2S Point v2.0 listo');
});
