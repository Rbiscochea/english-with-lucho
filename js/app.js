// b = base, p = past, g = -ing, o = rest of sentence ({my} follows the subject), st = rarely used in -ing
var V = [
 {b:"work",p:"worked",g:"working",es:"trabajar",o:"at the office"},
 {b:"like",p:"liked",g:"liking",es:"gustar",o:"pizza",st:1},
 {b:"love",p:"loved",g:"loving",es:"amar",o:"{my} dog",st:1},
 {b:"want",p:"wanted",g:"wanting",es:"querer",o:"a coffee",st:1},
 {b:"need",p:"needed",g:"needing",es:"necesitar",o:"some help",st:1},
 {b:"call",p:"called",g:"calling",es:"llamar",o:"{my} mom"},
 {b:"ask",p:"asked",g:"asking",es:"preguntar",o:"a question"},
 {b:"answer",p:"answered",g:"answering",es:"responder",o:"the phone"},
 {b:"help",p:"helped",g:"helping",es:"ayudar",o:"{my} friend"},
 {b:"talk",p:"talked",g:"talking",es:"hablar",o:"to the teacher"},
 {b:"listen",p:"listened",g:"listening",es:"escuchar",o:"to music"},
 {b:"look",p:"looked",g:"looking",es:"mirar",o:"at the sky"},
 {b:"wait",p:"waited",g:"waiting",es:"esperar",o:"for the bus"},
 {b:"open",p:"opened",g:"opening",es:"abrir",o:"the door"},
 {b:"close",p:"closed",g:"closing",es:"cerrar",o:"the window"},
 {b:"start",p:"started",g:"starting",es:"empezar",o:"the class"},
 {b:"finish",p:"finished",g:"finishing",es:"terminar",o:"{my} homework"},
 {b:"stop",p:"stopped",g:"stopping",es:"parar",o:"the car"},
 {b:"live",p:"lived",g:"living",es:"vivir",o:"in a small house"},
 {b:"visit",p:"visited",g:"visiting",es:"visitar",o:"{my} grandma"},
 {b:"travel",p:"traveled",g:"traveling",es:"viajar",o:"to Spain",altP:["travelled"],altG:["travelling"]},
 {b:"arrive",p:"arrived",g:"arriving",es:"llegar",o:"at the airport"},
 {b:"stay",p:"stayed",g:"staying",es:"quedarse",o:"at home"},
 {b:"try",p:"tried",g:"trying",es:"intentar",o:"the soup"},
 {b:"use",p:"used",g:"using",es:"usar",o:"{my} phone"},
 {b:"dance",p:"danced",g:"dancing",es:"bailar",o:"salsa"},
 {b:"laugh",p:"laughed",g:"laughing",es:"reír",o:"at the joke"},
 {b:"cry",p:"cried",g:"crying",es:"llorar",o:"at the movie"},
 {b:"enjoy",p:"enjoyed",g:"enjoying",es:"disfrutar",o:"the party"},
 {b:"learn",p:"learned",g:"learning",es:"aprender",o:"English",altP:["learnt"]},
 {b:"wash",p:"washed",g:"washing",es:"lavar",o:"the dishes"},
 {b:"fix",p:"fixed",g:"fixing",es:"arreglar",o:"the car"},
 {b:"count",p:"counted",g:"counting",es:"contar",o:"the money"},
 {b:"invite",p:"invited",g:"inviting",es:"invitar",o:"{my} friends"},
 {b:"miss",p:"missed",g:"missing",es:"extrañar",o:"{my} family",st:1},
 {b:"blow",p:"blew",g:"blowing",es:"soplar",o:"out the candles"},
 {b:"fly",p:"flew",g:"flying",es:"volar",o:"to Paris"},
 {b:"cook",p:"cooked",g:"cooking",es:"cocinar",o:"lunch"},
 {b:"clean",p:"cleaned",g:"cleaning",es:"limpiar",o:"the kitchen"},
 {b:"water",p:"watered",g:"watering",es:"regar",o:"the plants"},
 {b:"charge",p:"charged",g:"charging",es:"cargar",o:"{my} phone"},
 {b:"jump",p:"jumped",g:"jumping",es:"saltar",o:"on the bed"},
 {b:"go",p:"went",g:"going",es:"ir",o:"to the gym"},
 {b:"wear",p:"wore",g:"wearing",es:"llevar puesto",o:"a blue shirt"},
 {b:"have",p:"had",g:"having",es:"tener / comer",o:"breakfast"},
 {b:"buy",p:"bought",g:"buying",es:"comprar",o:"a new shirt"},
 {b:"sleep",p:"slept",g:"sleeping",es:"dormir",o:"in the bedroom"},
 {b:"come",p:"came",g:"coming",es:"venir",o:"to the party"},
 {b:"sing",p:"sang",g:"singing",es:"cantar",o:"a song"},
 {b:"do",p:"did",g:"doing",es:"hacer",o:"{my} homework"},
 {b:"make",p:"made",g:"making",es:"hacer / preparar",o:"a cake"},
 {b:"get",p:"got",g:"getting",es:"conseguir",o:"a new job"},
 {b:"throw",p:"threw",g:"throwing",es:"lanzar",o:"the ball"},
 {b:"catch",p:"caught",g:"catching",es:"atrapar",o:"the bus"},
 {b:"sell",p:"sold",g:"selling",es:"vender",o:"old clothes"},
 {b:"eat",p:"ate",g:"eating",es:"comer",o:"dinner"},
 {b:"drink",p:"drank",g:"drinking",es:"beber",o:"orange juice"},
 {b:"see",p:"saw",g:"seeing",es:"ver",o:"{my} friends"},
 {b:"take",p:"took",g:"taking",es:"tomar / llevar",o:"a photo"},
 {b:"give",p:"gave",g:"giving",es:"dar",o:"{my} sister a gift"},
 {b:"write",p:"wrote",g:"writing",es:"escribir",o:"a letter"},
 {b:"read",p:"read",g:"reading",es:"leer",o:"a book",sp:"red"},
 {b:"speak",p:"spoke",g:"speaking",es:"hablar",o:"with {my} teacher"},
 {b:"run",p:"ran",g:"running",es:"correr",o:"in the park"},
 {b:"swim",p:"swam",g:"swimming",es:"nadar",o:"in the pool"},
 {b:"drive",p:"drove",g:"driving",es:"conducir",o:"to work"},
 {b:"ride",p:"rode",g:"riding",es:"montar",o:"{my} bike"},
 {b:"know",p:"knew",g:"knowing",es:"saber / conocer",o:"the answer",st:1},
 {b:"think",p:"thought",g:"thinking",es:"pensar",o:"about {my} family"},
 {b:"tell",p:"told",g:"telling",es:"contar / decir",o:"a story"},
 {b:"find",p:"found",g:"finding",es:"encontrar",o:"{my} keys"},
 {b:"leave",p:"left",g:"leaving",es:"salir / dejar",o:"the house"},
 {b:"meet",p:"met",g:"meeting",es:"conocer / reunirse con",o:"a new teacher"},
 {b:"begin",p:"began",g:"beginning",es:"empezar",o:"the lesson"},
 {b:"break",p:"broke",g:"breaking",es:"romper",o:"the glass"},
 {b:"bring",p:"brought",g:"bringing",es:"traer",o:"some cake"},
 {b:"build",p:"built",g:"building",es:"construir",o:"a sandcastle"},
 {b:"forget",p:"forgot",g:"forgetting",es:"olvidar",o:"{my} umbrella"},
 {b:"hear",p:"heard",g:"hearing",es:"oír",o:"a noise",st:1},
 {b:"keep",p:"kept",g:"keeping",es:"guardar / mantener",o:"{my} secret"},
 {b:"lose",p:"lost",g:"losing",es:"perder",o:"{my} wallet"},
 {b:"pay",p:"paid",g:"paying",es:"pagar",o:"the bill"},
 {b:"put",p:"put",g:"putting",es:"poner",o:"the book on the table"},
 {b:"send",p:"sent",g:"sending",es:"enviar",o:"a message"},
 {b:"sit",p:"sat",g:"sitting",es:"sentarse",o:"on the sofa"},
 {b:"stand",p:"stood",g:"standing",es:"estar de pie",o:"in line"},
 {b:"teach",p:"taught",g:"teaching",es:"enseñar",o:"English"},
 {b:"win",p:"won",g:"winning",es:"ganar",o:"the game"},
 {b:"wake",p:"woke",g:"waking",es:"despertar",o:"up at seven"},
 {b:"draw",p:"drew",g:"drawing",es:"dibujar",o:"a picture"},
 {b:"fall",p:"fell",g:"falling",es:"caer",o:"off the bike"},
 {b:"feel",p:"felt",g:"feeling",es:"sentir",o:"happy",st:1},
 {b:"hold",p:"held",g:"holding",es:"sostener",o:"{my} bag"},
 {b:"choose",p:"chose",g:"choosing",es:"elegir",o:"a color"}
];
var SUBJ = {
  you:{be:"Are",pron:"you",poss:"your",short:"I",sbe:"am",con:"I'm",nbe:"am"},
  he:{be:"Is",pron:"he",poss:"his",short:"he",sbe:"is",con:"he's",nbe:"isn't"},
  she:{be:"Is",pron:"she",poss:"her",short:"she",sbe:"is",con:"she's",nbe:"isn't"},
  they:{be:"Are",pron:"they",poss:"their",short:"they",sbe:"are",con:"they're",nbe:"aren't"}
};
var KEY = "englishConLucho.done";
var done = {}, cur = 0, ex = null, solved = false;
try { done = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { done = {}; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} }
function $(id) { return document.getElementById(id); }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function norm(s) { return s.toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim(); }
function esc(s) { return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;"); }

function gap(answers, id) {
  var w = Math.max.apply(null, answers.map(function (a) { return a.length; })) + 2;
  return '<input class="gap" id="' + id + '" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Espacio ' + id + '" style="width:' + w + 'ch" data-ans="' + esc(answers.join("|")) + '">';
}
function newEx() {
  var keys = ["you", "he", "she", "they"];
  ex = { s: SUBJ[keys[Math.floor(Math.random() * 4)]], yes: Math.random() < 0.5 };
}
function shortAnswers(s, yes) {
  if (yes) return [s.short + " " + s.sbe, s.con];
  var a = [s.short + " " + s.sbe + " not", s.con + " not"];
  if (s.sbe === "am") return a;
  return a.concat([s.short + " " + s.nbe]);
}
function render() {
  var v = V[cur], s = ex.s;
  var my = function (t, p) { return t.replace("{my}", p); };
  var o = " " + my(v.o, "my");
  var oq = " " + my(v.o, s.poss);
  $("pair").innerHTML = cap(v.b) + " &ndash; <em>" + v.p + "</em>";
  $("es").textContent = v.es;
  var sp = v.sp || v.p;
  $("sayVerb").dataset.say = "I " + v.b + o + ". I " + sp + o + ". I am " + v.g + o + ".";
  if (typeof prefetchText === "function") prefetchText($("sayVerb").dataset.say);
  var n = $("note");
  var nt = v.st ? "Este verbo casi no se usa en -ing en inglés real, pero practica la forma igual." : v.sp ? "El pasado de read se escribe igual que el presente, pero se pronuncia como red." : "";
  n.hidden = !nt; n.textContent = nt;
  var g2 = [v.g].concat(v.altG || []);
  var p2 = [v.p].concat(v.altP || []);
  var ans4 = shortAnswers(s, ex.yes);
  $("lines").innerHTML =
    '<div class="line"><span class="tag">Presente</span><span class="text">I ' + gap([v.b], "g1") + o + '</span></div>' +
    '<div class="line"><span class="tag">Pasado</span><span class="text">I ' + gap(p2, "g2") + o + '</span></div>' +
    '<div class="line"><span class="tag">Ahora mismo</span><span class="text">I ' + gap(["am"], "g3") + " " + gap(g2, "g4") + o + '</span></div>' +
    '<div class="line"><span class="tag">Pregunta</span><span class="text">' + gap([s.be.toLowerCase()], "g5") + " " + s.pron + " " + gap(g2, "g6") + oq + "? " + (ex.yes ? "Yes" : "No") + ", " + gap(ans4, "g7") + ".</span></div>";
  if (v.sp) $("lines").children[1].querySelector(".text").dataset.say = "I " + sp + o + ".";
  solved = false;
  setMsg("", "");
  $("lines").querySelector("input").focus({ preventScroll: true });
  drawChips();
}
function inputs() { return Array.prototype.slice.call($("lines").querySelectorAll("input.gap")); }
function setMsg(t, c) { var m = $("msg"); m.textContent = t; m.className = "msg " + c; }
function check() {
  var ok = 0, all = inputs(), revealed = false;
  all.forEach(function (i) {
    var good = i.dataset.ans.split("|").map(norm).indexOf(norm(i.value)) >= 0;
    if (i.classList.contains("shown")) revealed = true;
    i.classList.toggle("ok", good); i.classList.toggle("bad", !good && i.value.trim() !== "");
    if (good) ok++;
  });
  if (ok === all.length) {
    solved = true;
    if (!revealed) { done[V[cur].b] = 1; save(); drawProgress(); drawChips(); }
    setMsg("¡Perfecto! " + ok + " de " + all.length + " correctas.", "good");
  } else {
    setMsg(ok + " de " + all.length + " correctas. Revisa los espacios en rojo o vacíos.", "bad");
  }
}
function showAns() {
  inputs().forEach(function (i) { i.value = i.dataset.ans.split("|")[0]; i.classList.add("shown"); i.classList.remove("bad"); i.classList.add("ok"); });
  setMsg("Estas son las respuestas. Prueba otro ejemplo para practicar de nuevo.", "");
}
function go(i) { cur = i; newEx(); render(); if (typeof tableRender === "function") tableRender(); }
function next() {
  var pending = V.map(function (v, i) { return i; }).filter(function (i) { return !done[V[i].b] && i !== cur; });
  var pool = pending.length ? pending : V.map(function (v, i) { return i; }).filter(function (i) { return i !== cur; });
  go(pool[Math.floor(Math.random() * pool.length)]);
}
function drawProgress() {
  var n = Object.keys(done).length;
  $("progText").textContent = n + " de " + V.length + " verbos completados";
  $("progBar").style.width = (n / V.length * 100) + "%";
}
function drawChips() {
  $("chips").innerHTML = V.map(function (v, i) {
    return '<button class="chip' + (i === cur ? " cur" : "") + (done[v.b] ? " done" : "") + '" data-i="' + i + '"><span>' + v.b + "</span></button>";
  }).join("");
}
$("chips").addEventListener("click", function (e) {
  var b = e.target.closest(".chip"); if (b) { go(+b.dataset.i); ($("tableSheet").hidden ? $("sheet") : $("tableSheet")).scrollIntoView({ behavior: "smooth", block: "start" }); }
});
$("lines").addEventListener("keydown", function (e) {
  if (e.key !== "Enter") return;
  e.preventDefault();
  var all = inputs(), k = all.indexOf(e.target);
  if (k < all.length - 1 && !solved) all[k + 1].focus(); else check();
});
$("lines").addEventListener("input", function (e) { e.target.classList.remove("ok", "bad", "shown"); });
$("check").onclick = check;
$("show").onclick = showAns;
$("again").onclick = function () { newEx(); render(); };
$("next").onclick = next;
$("reset").onclick = function () { done = {}; save(); drawProgress(); drawChips(); };

/* ---- Date of the day ---- */
var WD = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
var MO = ["january","february","march","april","may","june","july","august","september","october","november","december"];
function ord(n) { var s = ["th","st","nd","rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
function dnorm(s) { return norm(s).replace(/[,.]/g, "").replace(/\bthe\b/g, "").replace(/\s+/g, " ").trim(); }
var today = new Date(), DKEY = "englishConLucho.date";
var dw = WD[today.getDay()], dm = MO[today.getMonth()], dd = ord(today.getDate()), dy = today.getFullYear();
var dateOk = [dw + " " + dd + " of " + dm + " " + dy, dw + " " + dd + " " + dm + " " + dy, dw + " " + dm + " " + dd + " " + dy];
var dateShown = cap(dw) + ", " + dd + " of " + cap(dm) + " " + dy;
$("saydate").dataset.say = "Today is " + cap(dw) + ", the " + dd + " of " + cap(dm) + ", " + dy + ".";
function dateDone() { $("dateIn").value = dateShown; $("dateIn").classList.add("ok"); setDate("¡Muy bien! Today is " + dateShown + ".", "good"); }
function setDate(t, c) { var m = $("dateMsg"); m.textContent = t; m.className = "msg " + c; }
$("dateCheck").onclick = function () {
  var v = dnorm($("dateIn").value);
  if (dateOk.indexOf(v) >= 0) { dateDone(); try { localStorage.setItem(DKEY, String(today.toDateString())); } catch (e) {} }
  else { $("dateIn").classList.add("bad"); setDate("Todavía no. Revisa el día de la semana, el número con su terminación (1st, 2nd, 3rd, 4th...), el mes y el año.", "bad"); }
};
$("dateShow").onclick = function () { $("dateIn").value = dateShown; $("dateIn").classList.add("shown"); setDate("Respuesta: " + dateShown, ""); };
$("dateIn").addEventListener("input", function (e) { e.target.classList.remove("ok", "bad", "shown"); });
$("dateIn").addEventListener("keydown", function (e) { if (e.key === "Enter") $("dateCheck").click(); });
try { if (localStorage.getItem(DKEY) === String(today.toDateString())) dateDone(); } catch (e) {}

/* ---- Tabs ---- */
var TABS = ["verbs", "aux", "wh", "prep", "wx", "par", "fut", "mod", "qty"];
var VIEWS = {
  home: {title: "", parent: null},
  verbs: {title: "Verbos", parent: "home"}, gram: {title: "Gramática", parent: "home"},
  read: {title: "Leer y escribir", parent: "home"}, today: {title: "Hoy", parent: "home"},
  aux: {title: "Do / Would / Can", parent: "gram"}, fut: {title: "Futuro", parent: "gram"},
  mod: {title: "Modales", parent: "gram"}, qty: {title: "Cantidades", parent: "gram"}, wh: {title: "Preguntas", parent: "gram"},
  par: {title: "Párrafos", parent: "read"}, prep: {title: "Prepositions", parent: "read"}, wx: {title: "El clima", parent: "read"},
  sheet: {title: "Hoja para imprimir", parent: "home"}
};
var view = "home";
function updProg() { document.querySelector(".progress").hidden = !(view === "verbs" || view === "today"); }
function nav(v) {
  view = v;
  document.body.dataset.view = v;
  $("home").hidden = v !== "home";
  $("sub-gram").hidden = v !== "gram";
  $("sub-read").hidden = v !== "read";
  $("dateCard").hidden = v !== "today";
  $("m-sheet").hidden = v !== "sheet";
  TABS.forEach(function (k) { $("p-" + k).hidden = k !== v; });
  var info = VIEWS[v], par = info.parent;
  $("back").hidden = !par;
  if (par) $("back").textContent = "\u2190 " + (par === "home" ? "Inicio" : VIEWS[par].title);
  $("crumb").textContent = info.title;
  $("print").hidden = v === "sheet";
  updProg();
  window.scrollTo(0, 0);
}
document.addEventListener("click", function (e) {
  var g = e.target.closest("[data-go]");
  if (g) nav(g.dataset.go);
});
$("back").onclick = function () { nav(VIEWS[view].parent || "home"); };
$("print").onclick = function () { nav("sheet"); };

/* ---- Generic quiz: pick one option ---- */
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function Quiz(id, items, options, prompt) {
  var order, pos, tries, first, answered;
  function start() { order = shuffle(items); pos = 0; first = 0; show(); }
  function show() {
    var it = order[pos]; tries = 0; answered = false;
    $(id + "-prompt").innerHTML = prompt(it, null);
    $(id + "-opts").hidden = false;
    $(id + "-opts").innerHTML = (it.opts ? shuffle(it.opts).map(function (v) { return {v: v, label: v}; }) : options).map(function (o) {
      return '<button class="opt" data-v="' + o.v + '">' + o.label + (o.sub ? "<small>" + o.sub + "</small>" : "") + "</button>";
    }).join("");
    $(id + "-msg").textContent = ""; $(id + "-msg").className = "msg";
    $(id + "-next").hidden = true;
    if ($(id + "-say")) $(id + "-say").hidden = true;
    $(id + "-score").textContent = "Pregunta " + (pos + 1) + " de " + order.length + " · " + first + " a la primera";
  }
  $(id + "-opts").addEventListener("click", function (e) {
    var b = e.target.closest(".opt"); if (!b || answered || b.disabled) return;
    var it = order[pos], v = b.dataset.v, m = $(id + "-msg");
    if (it.ok.indexOf(v) >= 0) {
      answered = true; if (tries === 0) first++;
      b.classList.add("good");
      $(id + "-prompt").innerHTML = prompt(it, v);
      var other = it.ok.filter(function (x) { return x !== v; });
      m.textContent = "¡Correcto!" + (other.length ? " También vale: " + other.join(", ") + "." : "");
      m.className = "msg good";
      $(id + "-next").textContent = pos === order.length - 1 ? "Ver resultado" : "Siguiente";
      $(id + "-next").hidden = false; $(id + "-next").focus();
      if ($(id + "-say") && SPEAK[id]) { $(id + "-say").dataset.say = SPEAK[id](it, v); $(id + "-say").hidden = false; }
      $(id + "-score").textContent = "Pregunta " + (pos + 1) + " de " + order.length + " · " + first + " a la primera";
    } else {
      tries++; b.classList.add("bad"); b.disabled = true;
      m.textContent = "Casi. Prueba otra."; m.className = "msg bad";
    }
  });
  $(id + "-next").onclick = function () {
    if (pos >= order.length) { start(); return; }
    pos++;
    if (pos >= order.length) {
      $(id + "-prompt").innerHTML = '<p class="wq">Terminaste: ' + first + ' de ' + order.length + ' a la primera.</p>';
      $(id + "-opts").hidden = true; $(id + "-msg").textContent = "";
      $(id + "-next").textContent = "Empezar de nuevo";
      return;
    }
    show();
  };
  start();
}

/* ---- Question words ---- */
var WH = [
 {w:"when",q:"is your birthday?",a:"It's on March 5th."},
 {w:"when",q:"do you wake up?",a:"At seven o'clock."},
 {w:"when",q:"is the English class?",a:"On Monday."},
 {w:"where",q:"do you live?",a:"In a small house."},
 {w:"where",q:"is my phone?",a:"It's on the table."},
 {w:"where",q:"are they going?",a:"To the gym."},
 {w:"who",q:"is that man?",a:"He's my teacher."},
 {w:"who",q:"calls you every day?",a:"My mom."},
 {w:"who",q:"is cooking lunch?",a:"My dad."},
 {w:"which",q:"shirt do you want?",a:"The blue one."},
 {w:"which",q:"bus goes to the airport?",a:"Number five."},
 {w:"which",q:"bag is yours, the red or the black one?",a:"The black one."},
 {w:"why",q:"are you laughing?",a:"Because the joke is funny."},
 {w:"why",q:"do you study English?",a:"Because I want to travel."},
 {w:"why",q:"is he crying?",a:"Because he is sad."}
].map(function (x) { x.ok = [x.w]; return x; });
Quiz("wh", WH, [
 {v:"when",label:"When",sub:"cuándo"},{v:"where",label:"Where",sub:"dónde"},{v:"who",label:"Who",sub:"quién"},
 {v:"which",label:"Which",sub:"cuál"},{v:"why",label:"Why",sub:"por qué"}
], function (it, v) {
  return '<p class="wq"><span class="blank' + (v ? " ok" : "") + '">' + (v ? cap(v) : "_____") + "</span> " + it.q + '</p><p class="wa">' + it.a + "</p>";
});

/* ---- Prepositions ---- */
/* Scenes: a floor plane gives depth, so "in front of" and "behind" read differently from "in" */
function sRect(x, y, w, h) { return '<rect class="sv-obj" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; }
function sTopFace(cls, x, y, w, d) { return '<polygon class="' + cls + '" points="' + x + "," + y + " " + (x + d) + "," + (y - d) + " " + (x + w + d) + "," + (y - d) + " " + (x + w) + "," + y + '"/>'; }
function sCube(x, y, w, h, d) { return sTopFace("sv-top", x, y, w, d) + sRect(x, y, w, h); }
function sBall(cx, cy, sy) { return (sy ? '<ellipse class="sv-shadow" cx="' + cx + '" cy="' + sy + '" rx="15" ry="4"/>' : "") + '<circle class="sv-ball" cx="' + cx + '" cy="' + cy + '" r="14"/>'; }
function sOpen(x, y, w, h) { return '<path class="sv-obj" d="M' + x + " " + y + "V" + (y + h) + "H" + (x + w) + "V" + y + '"/>'; }
function sTable() { return sRect(110, 90, 140, 10) + sRect(118, 100, 8, 60) + sRect(234, 100, 8, 60); }
function sHouse(x) { x = x || 0; return '<polygon class="sv-obj" points="' + (110 + x) + ",95 " + (180 + x) + ",45 " + (250 + x) + ',95"/>' + sOpen(120 + x, 95, 120, 60); }
function sPen() { return '<polygon class="sv-pen" points="95,128 265,128 295,192 65,192"/><text class="sv-label" x="180" y="143" text-anchor="middle">fence</text>'; }
function sDashV(x, y1, y2) { return '<line class="sv-dash" x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '"/>'; }
function sceneSvg(it, keep) {
  if (typeof make3d === "function" && !(keep && it.img)) { var im = make3d(it); if (im) it.img = im; }
  if (it.img) return '<img class="scene" src="' + it.img + '" width="720" height="400" alt="Dibujo en 3D de una pelota y un objeto">';
  return '<svg class="scene" viewBox="0 0 360 200" role="img" aria-label="Dibujo de una pelota y un objeto"><rect class="sv-floor" x="0" y="120" width="360" height="80"/>' + it.s + "</svg>";
}
var PREP = [
 {ok:["in","inside"],obj:"box",s:sTopFace("sv-in",140,95,80,28)+sBall(194,84)+sRect(140,95,80,60)},
 {ok:["on"],obj:"box",s:sCube(140,95,80,60,20)+sBall(190,71)},
 {ok:["under"],obj:"table",s:sTable()+sBall(180,146,158)},
 {ok:["between"],obj:"two boxes",s:sCube(40,105,70,50,18)+sCube(250,105,70,50,18)+sBall(185,141,157)},
 {ok:["beside","next to"],obj:"box",s:sCube(110,95,80,60,20)+sBall(207,141,157)},
 {ok:["behind"],obj:"box",s:sBall(180,68)+sCube(140,95,80,60,20)},
 {ok:["in front of"],obj:"box",s:sCube(140,95,80,60,20)+sBall(180,172,188)},
 {ok:["inside","in"],obj:"fence",s:sPen()+sBall(180,158,170)},
 {ok:["outside"],obj:"fence",s:sPen()+sBall(328,150,162)},
 {ok:["near"],obj:"box",s:sCube(60,95,80,60,20)+sBall(240,141,157)},
 {ok:["above","over"],obj:"box",s:sCube(140,95,80,60,20)+sBall(190,38)+sDashV(190,56,76)},
 {ok:["below","under"],obj:"shelf",s:sRect(110,45,140,10)+sDashV(180,58,124)+sBall(180,141,157)},
 {ok:["over","above"],obj:"wall",s:sRect(165,100,30,55)+'<path class="sv-dash" d="M100 141Q180 -20 260 141"/>'+sBall(180,60)},
 {ok:["across from"],obj:"house",s:'<polygon class="sv-road" points="140,120 220,120 250,200 110,200"/><line class="sv-dash" x1="180" y1="120" x2="180" y2="200"/><text class="sv-label" x="180" y="192" text-anchor="middle">road</text>'+'<polygon class="sv-obj" points="25,95 70,50 115,95"/>'+sOpen(35,95,70,60)+sBall(300,141,157)}
];
/* ---- Prepositions in 3D (three.js): every question draws a new scene with a different object ---- */
var C3 = {box: 0xd18b47, wood: 0x8a5a35, wall: 0xb5654a, roof: 0xc0402c, plaster: 0xf1e4cc, road: 0x5a6570, green: 0x3f8f4a};
var BALLS = [0x2b6fe0, 0xd23a3a, 0x2fa05a, 0x8e44ad];
var curBall = BALLS[0], recent3 = [];
function pick3(names) {
  var fresh = names.filter(function (n) { return recent3.indexOf(n) < 0; });
  var n = rnd(fresh.length ? fresh : names);
  recent3.push(n); if (recent3.length > 5) recent3.shift();
  return n;
}
function m3(geo, color, x, y, z, two) {
  var mat = new THREE.MeshStandardMaterial({color: color, roughness: 0.65, metalness: 0.05});
  if (two) mat.side = THREE.DoubleSide;
  var m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function b3(w, h, d, x, y, z, c) { return m3(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z); }
function cyl3(r, h, x, y, z, c, open) { return m3(new THREE.CylinderGeometry(r, r, h, 40, 1, !!open), c, x, y + h / 2, z, !!open); }
function ball3(x, y, z) { return m3(new THREE.SphereGeometry(0.6, 40, 28), curBall, x, y + 0.6, z); }
function dots3(pts) {
  return pts.map(function (p) { var m = m3(new THREE.SphereGeometry(0.09, 12, 8), 0x222222, p[0], p[1], p[2]); m.castShadow = false; return m; });
}
function vdots3(x, z, y1, y2) { var p = []; for (var y = y1; y <= y2 + 0.01; y += 0.35) p.push([x, y, z]); return dots3(p); }
// Solid objects: hw/hd = half width/depth, top = height of the flat top
var SOL = {
  box: {hw: 1, hd: 1, top: 2, make: function (x, z) { return [b3(2, 2, 2, x, 0, z, C3.box)]; }},
  barrel: {hw: 1, hd: 1, top: 2, make: function (x, z) { return [cyl3(1, 2, x, 0, z, C3.wood), cyl3(1.03, 0.12, x, 0.45, z, 0x5b3a22), cyl3(1.03, 0.12, x, 1.45, z, 0x5b3a22)]; }},
  fridge: {hw: 0.8, hd: 0.7, top: 2.8, make: function (x, z) { return [b3(1.6, 2.8, 1.4, x, 0, z, 0x7f9bb8), b3(0.08, 0.9, 0.1, x + 0.55, 1.3, z + 0.72, 0x66727f)]; }},
  chair: {hw: 0.8, hd: 0.8, top: 1.1, make: function (x, z) {
    var c = 0x3f7f5f, o = [b3(1.6, 0.2, 1.6, x, 0.9, z, c), b3(1.6, 1.5, 0.2, x, 1.1, z - 0.7, c)];
    [[-0.65, -0.65], [0.65, -0.65], [-0.65, 0.65], [0.65, 0.65]].forEach(function (p) { o.push(b3(0.2, 0.9, 0.2, x + p[0], 0, z + p[1], c)); });
    return o;
  }},
  suitcase: {hw: 1.4, hd: 0.6, top: 1.7, make: function (x, z) { return [b3(2.8, 1.7, 1.2, x, 0, z, 0x2f8f8f), b3(0.8, 0.15, 0.15, x, 1.7, z, 0x1d3b3b)]; }}
};
var SOLK = Object.keys(SOL);
var PL = {box: "boxes", barrel: "barrels", fridge: "fridges", chair: "chairs", suitcase: "suitcases"};
function camS(top, hw) { return {cam: [0, 5.4 + top * 0.5, 8.8 + hw * 0.5], look: [0, 0.5 + top * 0.5, 0]}; }
function table3(x, z) {
  var o = [b3(4.2, 0.2, 2.6, x, 2.2, z, C3.wood)];
  [[-1.9, -1.1], [1.9, -1.1], [-1.9, 1.1], [1.9, 1.1]].forEach(function (p) { o.push(b3(0.22, 2.2, 0.22, x + p[0], 0, z + p[1], C3.wood)); });
  return o;
}
function fence3(x, z, w, d) {
  var o = [], hw = w / 2, hd = d / 2, i, j;
  function post(px, pz) { o.push(b3(0.16, 1.1, 0.16, px, 0, pz, C3.wood)); }
  function rail(len, px, pz, alongX, y) { o.push(alongX ? b3(len, 0.1, 0.08, px, y, pz, C3.wood) : b3(0.08, 0.1, len, px, y, pz, C3.wood)); }
  for (i = 0; i <= 4; i++) { post(x - hw + w * i / 4, z - hd); post(x - hw + w * i / 4, z + hd); }
  for (j = 1; j < 4; j++) { post(x - hw, z - hd + d * j / 4); post(x + hw, z - hd + d * j / 4); }
  [0.4, 0.8].forEach(function (y) { rail(w, x, z - hd, true, y); rail(w, x, z + hd, true, y); rail(d, x - hw, z, false, y); rail(d, x + hw, z, false, y); });
  return o;
}
function pen3(n, x, z, w, d) {
  var hw = w / 2, hd = d / 2, t = 0.5;
  if (n === "fence") return {m: fence3(x, z, w, d), y: 0};
  var c = n === "hedge" ? C3.green : 0xb9c3cc, h = n === "hedge" ? 1.1 : 0.6;
  var o = [b3(w + t, h, t, x, 0, z - hd, c), b3(w + t, h, t, x, 0, z + hd, c), b3(t, h, d - t, x - hw, 0, z, c), b3(t, h, d - t, x + hw, 0, z, c)];
  if (n === "hedge") {
    var k, bump = function (px, pz) { return m3(new THREE.SphereGeometry(0.42, 16, 12), C3.green, px, 1.1, pz); };
    for (k = -hw; k <= hw + 0.01; k += 0.7) { o.push(bump(x + k, z - hd), bump(x + k, z + hd)); }
    for (k = -hd + 0.7; k < hd - 0.01; k += 0.7) { o.push(bump(x - hw, z + k), bump(x + hw, z + k)); }
  }
  if (n === "pool") { o.push(b3(w - t, 0.3, d - t, x, 0, z, 0x58b8e8)); return {m: o, y: 0.3}; }
  return {m: o, y: 0};
}
function openBox3(x, z) {
  var s = 3, t = 0.12, h = 1.5;
  return [b3(s, t, s, x, 0, z, C3.box), b3(s, h, t, x, 0, z - s / 2 + t / 2, C3.box), b3(s, h, t, x, 0, z + s / 2 - t / 2, C3.box),
          b3(t, h, s, x - s / 2 + t / 2, 0, z, C3.box), b3(t, h, s, x + s / 2 - t / 2, 0, z, C3.box)];
}
function house3(x, z) {
  var roof = m3(new THREE.ConeGeometry(2.4, 1.5, 4), C3.roof, x, 2.2 + 0.75, z);
  roof.rotation.y = Math.PI / 4;
  return [b3(3, 2.2, 3, x, 0, z, C3.plaster), roof, b3(0.8, 1.4, 0.06, x, 0, z + 1.52, C3.wood)];
}
function arc3() {
  var p = [], t;
  for (t = -1; t <= 1.001; t += 0.2) { if (Math.abs(t) > 0.15) p.push([4.2 * t, 0.6 + 3 * (1 - t * t), 0]); }
  return dots3(p);
}
// One builder per entry of PREP, in the same order. Each returns the meshes, camera and the name of the object.
var D3 = [
  function () { // in
    var n = pick3(["box", "bucket", "pot"]), o;
    if (n === "box") o = openBox3(0, 0);
    else if (n === "bucket") o = [cyl3(1.5, 1.6, 0, 0, 0, 0xc0402c, true), cyl3(1.5, 0.12, 0, 0, 0, 0xc0402c)];
    else o = [cyl3(1.7, 1.2, 0, 0, 0, 0x6b7a8f, true), cyl3(1.7, 0.12, 0, 0, 0, 0x6b7a8f)];
    return {obj: n, m: o.concat([ball3(0, 0.12, 0)]), cam: [0, 8, 6.5], look: [0, 0.4, 0]};
  },
  function () { // on
    var n = pick3(SOLK), s = SOL[n], c = camS(s.top, s.hw);
    return {obj: n, m: s.make(0, 0).concat([ball3(0, s.top, n === "chair" ? 0.15 : 0)]), cam: c.cam, look: c.look};
  },
  function () { // under
    var n = pick3(["table", "bench", "bed"]), o;
    if (n === "table") o = table3(0, 0);
    else if (n === "bench") o = [b3(3.8, 0.3, 1.4, 0, 1.7, 0, C3.wood), b3(0.3, 1.7, 1.4, -1.6, 0, 0, C3.wood), b3(0.3, 1.7, 1.4, 1.6, 0, 0, C3.wood)];
    else {
      o = [b3(4.4, 0.25, 2.6, 0, 1.5, 0, C3.wood), b3(4.2, 0.5, 2.4, 0, 1.75, 0, 0xdfe6f0), b3(1, 0.25, 1.4, -1.5, 2.25, 0, 0xffffff)];
      [[-2.1, -1.2], [2.1, -1.2], [-2.1, 1.2], [2.1, 1.2]].forEach(function (p) { o.push(b3(0.2, 1.5, 0.2, p[0], 0, p[1], C3.wood)); });
    }
    return {obj: n, m: o.concat([ball3(0, 0, 0)]), cam: [0, 6.5, 9], look: [0, 1.2, 0]};
  },
  function () { // between
    var n = pick3(SOLK), s = SOL[n], x = 1.8 + s.hw;
    return {obj: "two " + PL[n], m: s.make(-x, 0).concat(s.make(x, 0), [ball3(0, 0, 0)]), cam: [0, 6.5 + s.top * 0.4, 10.3 + s.hw], look: [0, 0.8, 0]};
  },
  function () { // beside
    var n = pick3(SOLK), s = SOL[n], c = camS(s.top, s.hw), cx = 0.35 - s.hw;
    return {obj: n, m: s.make(-s.hw - 0.3, 0).concat([ball3(0.4, 0, 0)]), cam: [cx, c.cam[1], c.cam[2]], look: [cx, c.look[1], 0]};
  },
  function () { // behind
    var n = pick3(SOLK), s = SOL[n];
    return {obj: n, m: s.make(0, 1.2).concat([ball3(0.5, 0, -2.2)]), cam: [-3.5, 7.5 + s.top * 0.3, 7.5], look: [0, 0.8 + s.top * 0.2, -0.3]};
  },
  function () { // in front of
    var n = pick3(SOLK), s = SOL[n], c = camS(s.top, s.hw);
    return {obj: n, m: s.make(0, -1).concat([ball3(0, 0, 2.2)]), cam: c.cam, look: [0, c.look[1], 0.3]};
  },
  function () { // inside
    var n = pick3(["fence", "hedge", "pool"]), p = pen3(n, 0, 0, 5.6, 4.4);
    return {obj: n, m: p.m.concat([ball3(0.2, p.y, 0.2)]), cam: [0, 8, 8.5], look: [0, 0.4, 0]};
  },
  function () { // outside
    var n = pick3(["fence", "hedge", "pool"]), p = pen3(n, -1.5, 0, 5, 4);
    return {obj: n, m: p.m.concat([ball3(3.6, 0, 0.6)]), cam: [0.5, 8, 10], look: [0.8, 0.4, 0]};
  },
  function () { // near
    var n = pick3(SOLK), s = SOL[n], c = camS(s.top, s.hw), cx = 0.4 - s.hw;
    return {obj: n, m: s.make(-s.hw - 1.2, 0).concat([ball3(1.4, 0, 0.3)]), cam: [cx, c.cam[1], c.cam[2] + 0.5], look: [cx, c.look[1], 0]};
  },
  function () { // above
    var n = pick3(SOLK), s = SOL[n];
    return {obj: n, m: s.make(0, 0).concat([ball3(0, s.top + 1.4, 0)], vdots3(0, 0, s.top + 0.4, s.top + 1.3)), cam: [0, 6.2 + s.top * 0.4, 9], look: [0, 1 + s.top, 0]};
  },
  function () { // below
    var n = pick3(["shelf", "lamp", "umbrella"]), o;
    if (n === "shelf") {
      o = [b3(9, 5.5, 0.2, 0, 0, -1.7, 0xc9d4df), b3(3.2, 0.25, 1.4, 0, 3.2, -0.9, C3.wood), b3(0.15, 0.6, 0.9, -1.2, 2.6, -1.1, C3.wood), b3(0.15, 0.6, 0.9, 1.2, 2.6, -1.1, C3.wood), ball3(0, 0, -0.9)].concat(vdots3(0, -0.9, 1.5, 2.7));
      return {obj: n, m: o, cam: [3, 5, 9], look: [0, 1.8, -0.8]};
    }
    if (n === "lamp") {
      o = [cyl3(0.04, 2.6, 0, 3.5, 0, 0x333333), m3(new THREE.ConeGeometry(1.2, 0.9, 32), 0xe8b030, 0, 3.65, 0, true), ball3(0, 0, 0)].concat(vdots3(0, 0, 1.5, 3));
      return {obj: n, m: o, cam: [0, 4.8, 9], look: [0, 2.2, 0]};
    }
    var dome = m3(new THREE.SphereGeometry(2, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xd23a3a, 0, 3.2, 0, true);
    dome.scale.y = 0.45;
    return {obj: n, m: [cyl3(0.05, 3.3, 0, 0, 0, 0x444444), dome, ball3(1.1, 0, 0)], cam: [3, 6.5, 8.5], look: [0, 1.5, 0]};
  },
  function () { // over
    var n = pick3(["wall", "hurdle", "bush"]), o;
    if (n === "wall") o = [b3(0.4, 2.2, 3.4, 0, 0, 0, C3.wall)];
    else if (n === "hurdle") o = [b3(0.2, 1.3, 0.2, 0, 0, -1.6, C3.box), b3(0.2, 1.3, 0.2, 0, 0, 1.6, C3.box), b3(0.2, 0.25, 3.6, 0, 1.05, 0, C3.box)];
    else o = [m3(new THREE.SphereGeometry(1.2, 32, 24), C3.green, 0, 1.2, 0)];
    return {obj: n, m: o.concat([ball3(0, 3, 0)], arc3()), cam: [5, 6.2, 7.5], look: [0, 1.3, 0]};
  },
  function () { // across from
    var n = pick3(["house", "tree", "building"]), o, x = -3.7;
    if (n === "house") o = house3(x, 0);
    else if (n === "tree") o = [cyl3(0.3, 1.6, x, 0, 0, C3.wood), m3(new THREE.SphereGeometry(1.5, 32, 24), C3.green, x, 2.6, 0)];
    else {
      o = [b3(3, 4.2, 3, x, 0, 0, 0x8aa0b8)];
      [0, 1, 2].forEach(function (r) { [0, 1].forEach(function (c) { o.push(b3(0.55, 0.7, 0.06, x - 0.7 + c * 1.4, 1 + r * 1.1, 1.53, 0xdfeaf5)); }); });
    }
    o.push(b3(3, 0.05, 12, 0, 0, 0, C3.road), ball3(3.7, 0, 0));
    [-4, -2, 0, 2, 4].forEach(function (z) { o.push(b3(0.12, 0.06, 0.9, 0, 0.05, z, 0xffffff)); });
    return {obj: n, m: o, cam: [0, 6.5, 10.5], look: [0, 0.8, 0]};
  }
];
PREP.forEach(function (it, i) { it.d = D3[i]; });
// Each picture offers four words only: the right one (or its synonyms) and three that are clearly wrong
var POPTS = [["in", "on", "under", "behind"], ["on", "under", "in", "behind"], ["under", "on", "beside", "in front of"], ["between", "on", "behind", "under"],
  ["beside", "next to", "on", "under"], ["behind", "in front of", "on", "under"], ["in front of", "behind", "on", "under"], ["inside", "outside", "on", "under"],
  ["outside", "inside", "on", "under"], ["near", "in", "on", "under"], ["above", "below", "on", "in"], ["below", "above", "on", "in"],
  ["over", "under", "in", "on"], ["across from", "on", "in", "under"]];
PREP.forEach(function (it, i) { it.opts = POPTS[i]; });
var OBJES = {box: "caja", bucket: "cubo", pot: "olla", barrel: "barril", fridge: "refrigerador", chair: "silla", suitcase: "maleta", table: "mesa", bench: "banca", bed: "cama",
  fence: "valla de madera", hedge: "seto (arbusto recortado)", pool: "piscina", shelf: "estante", lamp: "lámpara", umbrella: "paraguas", wall: "muro", hurdle: "valla baja",
  bush: "arbusto", house: "casa", tree: "árbol", building: "edificio", "two boxes": "dos cajas", "two barrels": "dos barriles", "two fridges": "dos refrigeradores",
  "two chairs": "dos sillas", "two suitcases": "dos maletas"};
function objEs(o) { return o + " = " + (OBJES[o] || ""); }
var R3 = null;
function initR3() {
  try {
    var W = 720, H = 400, rd = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
    rd.setPixelRatio(1); rd.setSize(W, H, false);
    rd.shadowMap.enabled = true; rd.shadowMap.type = THREE.PCFSoftShadowMap;
    var cv = document.createElement("canvas"); cv.width = cv.height = 64;
    var cx = cv.getContext("2d");
    cx.fillStyle = "#dbe6f0"; cx.fillRect(0, 0, 64, 64);
    cx.fillStyle = "#c3d3e3"; cx.fillRect(0, 0, 32, 32); cx.fillRect(32, 32, 32, 32);
    var checker = new THREE.CanvasTexture(cv);
    checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(20, 20);
    checker.anisotropy = rd.capabilities.getMaxAnisotropy();
    return {rd: rd, W: W, H: H, checker: checker};
  } catch (e) { return false; }
}
function make3d(it) {
  if (!window.THREE) return null;
  if (R3 === null) R3 = initR3();
  if (!R3) return null;
  try {
    curBall = rnd(BALLS);
    var d = it.d();
    var sc = new THREE.Scene(); sc.background = new THREE.Color(0xdde7f1);
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({map: R3.checker, roughness: 1}));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
    sc.add(new THREE.HemisphereLight(0xffffff, 0x9fb2c7, 0.5));
    var sun = new THREE.DirectionalLight(0xffffff, 0.7);
    sun.position.set(5, 11, 7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0006;
    var sh = sun.shadow.camera; sh.left = -12; sh.right = 12; sh.top = 12; sh.bottom = -12; sh.near = 1; sh.far = 40;
    sc.add(sun);
    d.m.forEach(function (m) { sc.add(m); });
    var cam = new THREE.PerspectiveCamera(35, R3.W / R3.H, 0.1, 100);
    cam.position.set(d.cam[0], d.cam[1], d.cam[2]); cam.lookAt(d.look[0], d.look[1], d.look[2]);
    R3.rd.render(sc, cam);
    it.obj = d.obj;
    var url = R3.rd.domElement.toDataURL("image/jpeg", 0.9);
    sc.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) { m.dispose(); });
    });
    if (sun.shadow.map) sun.shadow.map.dispose();
    return url;
  } catch (e) { return null; }
}

Quiz("prep", PREP, ["in","on","under","between","beside","next to","behind","in front of","inside","outside","near","above","below","over","across from"].map(function (p) { return {v:p,label:p}; }),
 function (it, v) {
  return sceneSvg(it, v) +
   '<p class="wq">The ball is <span class="blank' + (v ? " ok" : "") + '">' + (v || "_____") + "</span> the " + it.obj + '.</p><p class="wa">' + objEs(it.obj) + "</p>";
 });

/* ---- Do / Does / Would / Can ---- */
var AUXT = {do:"Do / Does", would:"Would", can:"Can"};
var AUXN = {
  do:"Do va con I, you, we, they. Does va con he, she, it.",
  would:"Would you like to...? Se responde con would o wouldn't.",
  can:"Can you...? Se responde con can o can't."
};
var AUX_CUR = [
  {t:"do",s:"you",v:"like",o:"pasta"},
  {t:"do",s:"she",v:"like",o:"sports"},
  {t:"do",s:"you",v:"want",o:"some juice"},
  {t:"do",s:"she",v:"want",o:"to go out to dance"},
  {t:"would",s:"you",v:"go",o:"to the gym"}
];
function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
function auxMake(t, prev) {
  var it;
  for (var i = 0; i < 12; i++) {
    var tt = t || rnd(["do", "do", "would", "can"]);
    var cur = AUX_CUR.filter(function (c) { return c.t === tt; });
    if (cur.length && Math.random() < 0.3) { it = rnd(cur); }
    else {
      var pool = tt === "do" ? V : V.filter(function (v) { return !v.st; });
      var v = rnd(pool);
      it = {t: tt, s: rnd(["you", "you", "he", "she", "they"]), v: v.b, o: v.o};
    }
    it.key = [it.t, it.s, it.v, it.o].join("|");
    if (it.key !== prev) break;
  }
  return it;
}
function auxBits(it) {
  var s = SUBJ[it.s], o = " " + it.o.replace("{my}", s.poss), w, yes, no, rest;
  if (it.t === "do") {
    w = (it.s === "he" || it.s === "she") ? "does" : "do";
    yes = [w]; no = w === "does" ? ["doesn't", "does not"] : ["don't", "do not"];
    rest = " " + s.pron + " " + it.v + o + "?";
  } else if (it.t === "would") {
    w = "would"; yes = ["would"]; no = ["wouldn't", "would not"];
    rest = " " + s.pron + " like to " + it.v + o + "?";
  } else {
    w = "can"; yes = ["can"]; no = ["can't", "cannot", "can not"];
    rest = " " + s.pron + " " + it.v + o + "?";
  }
  return {t: it.t, w: w, rest: rest, a: s.short, yes: yes, no: no};
}
var auxT = "", aux = null, auxSolved = false, auxPerfect = 0;
function auxInputs() { return Array.prototype.slice.call($("aux-lines").querySelectorAll("input.gap")); }
function auxMsg(t, c) { var m = $("aux-msg"); m.textContent = t; m.className = "msg " + c; }
function auxRender() {
  var b = auxBits(aux);
  $("aux-title").textContent = AUXT[aux.t];
  $("aux-note").textContent = AUXN[aux.t];
  $("aux-lines").innerHTML =
    '<div class="line"><span class="tag">Pregunta</span><span class="text">' + gap([b.w], "a1").replace('class="gap"', 'class="gap cap"') + b.rest + "</span></div>" +
    '<div class="line"><span class="tag">Sí</span><span class="text">Yes, ' + b.a + " " + gap(b.yes, "a2") + ".</span></div>" +
    '<div class="line"><span class="tag">No</span><span class="text">No, ' + b.a + " " + gap(b.no, "a3") + ".</span></div>";
  auxSolved = false; auxMsg("", "");
  $("aux-score").textContent = auxPerfect ? auxPerfect + " perfectas" : "";
}
function auxGo() { aux = auxMake(auxT, aux && aux.key); auxRender(); }
function auxCheck() {
  var ok = 0, all = auxInputs(), shown = false;
  all.forEach(function (i) {
    var good = i.dataset.ans.split("|").map(norm).indexOf(norm(i.value)) >= 0;
    if (i.classList.contains("shown")) shown = true;
    i.classList.toggle("ok", good); i.classList.toggle("bad", !good && i.value.trim() !== "");
    if (good) ok++;
  });
  if (ok === all.length) {
    if (!auxSolved && !shown) { auxPerfect++; $("aux-score").textContent = auxPerfect + " perfectas"; }
    auxSolved = true;
    auxMsg("¡Perfecto! " + ok + " de " + all.length + " correctas.", "good");
  } else {
    auxMsg(ok + " de " + all.length + " correctas. Revisa los espacios en rojo o vacíos.", "bad");
  }
}
$("aux-check").onclick = auxCheck;
$("aux-show").onclick = function () {
  auxInputs().forEach(function (i) { i.value = i.dataset.ans.split("|")[0]; i.classList.add("shown", "ok"); i.classList.remove("bad"); });
  auxMsg("Estas son las respuestas. Prueba otra pregunta.", "");
};
$("aux-next").onclick = function () { auxGo(); var f = auxInputs()[0]; if (f) f.focus(); };
$("aux-lines").addEventListener("keydown", function (e) {
  if (e.key !== "Enter") return;
  e.preventDefault();
  var all = auxInputs(), k = all.indexOf(e.target);
  if (k < all.length - 1 && !auxSolved) all[k + 1].focus(); else auxCheck();
});
$("aux-lines").addEventListener("input", function (e) { e.target.classList.remove("ok", "bad", "shown"); });
$("aux-types").addEventListener("click", function (e) {
  var b = e.target.closest(".tab"); if (!b) return;
  auxT = b.dataset.t;
  Array.prototype.forEach.call($("aux-types").children, function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
  auxGo();
});
auxGo();

/* ---- Weather ---- */
function wxCloud(x, y, s, fc) {
  var sh = '<circle cx="30" cy="40" r="22"/><circle cx="58" cy="28" r="26"/><circle cx="86" cy="42" r="20"/><rect x="10" y="40" width="94" height="22" rx="11"/>';
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="wx-o">' + sh + '</g><g class="' + fc + '">' + sh + "</g></g>";
}
function wxDrops(xs, y1, y2) { return '<g class="wx-rain">' + xs.map(function (x) { return '<line x1="' + x + '" y1="' + y1 + '" x2="' + (x - 8) + '" y2="' + y2 + '"/>'; }).join("") + "</g>"; }
function wxSvg(w) {
  var g = "";
  if (w === "sunny") {
    var rays = "";
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); rays += '<line x1="' + (180 + c * 56).toFixed(1) + '" y1="' + (100 + s * 56).toFixed(1) + '" x2="' + (180 + c * 76).toFixed(1) + '" y2="' + (100 + s * 76).toFixed(1) + '"/>'; }
    g = '<g class="wx-ray">' + rays + '</g><circle class="wx-sun" cx="180" cy="100" r="42"/>';
  } else if (w === "rainy") {
    g = wxCloud(77, 16, 1.8, "wx-f") + wxDrops([130, 160, 190, 220], 140, 172);
  } else if (w === "stormy") {
    g = wxCloud(77, 8, 1.8, "wx-fs") + wxDrops([118, 252], 132, 164) + '<polygon class="wx-bolt" points="192,112 160,160 182,160 168,196 220,140 196,140 210,112"/>';
  } else if (w === "cloudy") {
    g = wxCloud(190, 14, 1.3, "wx-fs") + wxCloud(70, 50, 1.8, "wx-f");
  } else {
    g = '<g class="wx-wind"><path d="M40 70 H220 a28 28 0 1 0 -28 -28"/><path d="M60 110 H290 a32 32 0 1 1 -32 32"/><path d="M40 150 H150 a22 22 0 1 1 -22 22"/></g>';
  }
  return '<svg class="scene" viewBox="0 0 360 200" role="img" aria-label="Dibujo del clima">' + g + "</svg>";
}
var WXW = [["sunny", "soleado"], ["rainy", "lluvioso"], ["stormy", "tormentoso"], ["cloudy", "nublado"], ["windy", "ventoso"]];
Quiz("wx", WXW.map(function (x) { return {ok: [x[0]], w: x[0]}; }),
  WXW.map(function (x) { return {v: x[0], label: cap(x[0]), sub: x[1]}; }),
  function (it, v) {
    return wxSvg(it.w) + '<p class="wq">What\'s the weather today?</p><p class="wq">It\'s <span class="blank' + (v ? " ok" : "") + '">' + (v || "_____") + "</span>.</p>";
  });

/* ---- Verb table: write the tenses of a verb for every person ---- */
var PP = {blow: "blown", fly: "flown", go: "gone", wear: "worn", have: "had", buy: "bought", sleep: "slept", come: "come", sing: "sung", do: "done", make: "made",
  get: "got", throw: "thrown", catch: "caught", sell: "sold", eat: "eaten", drink: "drunk", see: "seen", take: "taken", give: "given", write: "written", read: "read",
  speak: "spoken", run: "run", swim: "swum", drive: "driven", ride: "ridden", know: "known", think: "thought", tell: "told", find: "found", leave: "left", meet: "met",
  begin: "begun", break: "broken", bring: "brought", build: "built", forget: "forgotten", hear: "heard", keep: "kept", lose: "lost", pay: "paid", put: "put",
  send: "sent", sit: "sat", stand: "stood", teach: "taught", win: "won", wake: "woken", draw: "drawn", fall: "fallen", feel: "felt", hold: "held", choose: "chosen"};
var PPX = {get: ["gotten"]};
var TROWS = [["I", "i", "I"], ["you", "you", "you (singular)"], ["he / she / it", "he", "he, she, it"], ["we", "we", "we"], ["you", "you", "you (plural)"], ["they", "they", "they"]];
var TBE = {i: "am", you: "are", he: "is", we: "are", they: "are"};
var TCOLS = ["Presente", "Continuo", "Pasado", "Participio", "Futuro"];
function thirdOf(b) {
  var irr = {have: "has", go: "goes", do: "does"};
  if (irr[b]) return irr[b];
  if (/(s|x|z|ch|sh)$/.test(b)) return b + "es";
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + "ies";
  return b + "s";
}
function tableAnswers(v, who, col) {
  if (col === 0) return [who === "he" ? thirdOf(v.b) : v.b];
  if (col === 1) return [v.g].concat(v.altG || []);
  if (col === 2) return [v.p].concat(v.altP || []);
  if (col === 3) { var pp = PP[v.b] || v.p; return [pp].concat(PP[v.b] ? (PPX[v.b] || []) : (v.altP || [])); }
  return ["will " + v.b, TBE[who] + " going to " + v.b];
}
// Accepts "works", "he works", "he's going to work", "'ll work"...
function tnorm(s) {
  s = norm(s);
  s = s.replace(/^(i|you|he|she|it|we|they)'(m|re|s|ll)\s*/, function (m, p, c) { return p + " " + {m: "am", re: "are", s: "is", ll: "will"}[c] + " "; });
  s = s.replace(/^'ll\s*/, "will ");
  s = s.replace(/^(i|you|he|she|it|we|they)\s+/, "");
  return s.trim();
}
function tblInputs() { return Array.prototype.slice.call($("tblBody").querySelectorAll("input.tcell")); }
function tableRender() {
  var v = V[cur];
  $("tblVerb").textContent = cap(v.b);
  $("tblEs").textContent = v.es;
  $("tblBody").innerHTML = TROWS.map(function (r, i) {
    var cells = TCOLS.map(function (c, j) {
      var ans = tableAnswers(v, r[1], j);
      var inp = '<input class="gap tcell" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + r[2] + ", " + c.toLowerCase() + '" data-col="' + j + '" data-ans="' + esc(ans.join("|")) + '">';
      return j === 1 ? '<td class="cont"><div class="cw"><span class="pre">' + TBE[r[1]] + "</span>" + inp + "</div></td>" : "<td>" + inp + "</td>";
    }).join("");
    return '<tr><th scope="row">' + r[0] + "</th>" + cells + "</tr>";
  }).join("");
  tblMsg("", "");
}
function tblMsg(t, c) { var m = $("tblMsg"); m.textContent = t; m.className = "msg " + c; }
function tblCheck() {
  var all = tblInputs(), filled = 0, ok = 0, shown = false;
  all.forEach(function (i) {
    if (i.classList.contains("shown")) shown = true;
    var val = i.value.trim();
    if (!val) { i.classList.remove("ok", "bad"); return; }
    filled++;
    var t = tnorm(val);
    if (i.dataset.col === "1") t = t.replace(/^(am|is|are)\s+/, "");
    var good = i.dataset.ans.split("|").map(norm).indexOf(t) >= 0;
    i.classList.toggle("ok", good); i.classList.toggle("bad", !good);
    if (good) ok++;
  });
  if (!filled) { tblMsg("Escribe algo en la tabla y pulsa Revisar. No hace falta rellenarla entera.", ""); return; }
  var empty = all.length - filled, txt = ok + " de " + filled + " casillas rellenadas correctas.";
  if (empty && ok === filled) txt = "¡Bien! " + txt + " Quedan " + empty + " por rellenar.";
  else if (empty) txt += " Quedan " + empty + " por rellenar.";
  if (ok === all.length && !shown) {
    txt = "¡Tabla completa y perfecta!";
    done[V[cur].b] = 1; save(); drawProgress(); drawChips();
  }
  tblMsg(txt, ok === filled ? "good" : "bad");
}
$("tblCheck").onclick = tblCheck;
$("tblShow").onclick = function () {
  tblInputs().forEach(function (i) { i.value = i.dataset.ans.split("|")[0]; i.classList.remove("bad"); i.classList.add("ok", "shown"); });
  tblMsg("Estas son las respuestas. En futuro también vale la forma con going to.", "");
};
$("tblClear").onclick = function () { tblInputs().forEach(function (i) { i.value = ""; i.classList.remove("ok", "bad", "shown"); }); tblMsg("", ""); var f = tblInputs()[0]; if (f) f.focus(); };
$("tblNext").onclick = function () { next(); };
$("tblBody").addEventListener("input", function (e) { e.target.classList.remove("ok", "bad", "shown"); });
$("tblBody").addEventListener("keydown", function (e) {
  if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
  e.preventDefault();
  var all = tblInputs(), k = all.indexOf(e.target);
  if (k < all.length - 1) all[k + 1].focus(); else tblCheck();
});
Array.prototype.forEach.call($("vtabs").children, function (b) {
  b.addEventListener("click", function () {
    Array.prototype.forEach.call($("vtabs").children, function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
    $("sheet").hidden = b.dataset.t !== "frases";
    $("tableSheet").hidden = b.dataset.t !== "tabla";
  });
});

/* ---- Shared helpers for the new sections ---- */
function vOf(b) { return V.filter(function (v) { return v.b === b; })[0]; }
function partsHtml(parts, mk) { return parts.map(function (p) { return typeof p === "string" ? p : mk(p); }).join(""); }
function fillCard(p) {
  var st = {solved: false, perfect: 0};
  function inputs() { return Array.prototype.slice.call($(p + "-lines").querySelectorAll("input.gap")); }
  function msg(t, c) { var m = $(p + "-msg"); m.textContent = t; m.className = "msg " + c; }
  function check() {
    var ok = 0, all = inputs(), shown = false;
    all.forEach(function (i) {
      var good = i.dataset.ans.split("|").map(norm).indexOf(norm(i.value)) >= 0;
      if (i.classList.contains("shown")) shown = true;
      i.classList.toggle("ok", good); i.classList.toggle("bad", !good && i.value.trim() !== "");
      if (good) ok++;
    });
    if (ok === all.length) {
      if (!st.solved && !shown) { st.perfect++; $(p + "-score").textContent = st.perfect + " perfectas"; }
      st.solved = true;
      msg("¡Perfecto! " + ok + " de " + all.length + " correctas.", "good");
    } else {
      msg(ok + " de " + all.length + " correctas. Revisa los espacios en rojo o vacíos.", "bad");
    }
  }
  $(p + "-check").onclick = check;
  $(p + "-show").onclick = function () {
    inputs().forEach(function (i) { i.value = i.dataset.ans.split("|")[0]; i.classList.add("shown", "ok"); i.classList.remove("bad"); });
    msg("Estas son las respuestas. Prueba otra.", "");
  };
  $(p + "-lines").addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
    e.preventDefault();
    var all = inputs(), k = all.indexOf(e.target);
    if (k < all.length - 1 && !st.solved) all[k + 1].focus(); else check();
  });
  $(p + "-lines").addEventListener("input", function (e) { e.target.classList.remove("ok", "bad", "shown"); });
  return {
    reset: function () { st.solved = false; msg("", ""); $(p + "-score").textContent = st.perfect ? st.perfect + " perfectas" : ""; },
    first: function () { var f = inputs()[0]; if (f) f.focus(); }
  };
}
function chipsFor(boxId, cb) {
  $(boxId).addEventListener("click", function (e) {
    var b = e.target.closest(".tab"); if (!b) return;
    Array.prototype.forEach.call($(boxId).children, function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
    cb(b.dataset.t);
  });
}

/* ---- Paragraphs ---- */
// {base|answer|other accepted answers}: the first answer is the one shown and spoken
var PARA = [
  {t: "past", title: "My weekend", text: "On my weekend, I {wake|woke} up and {clean|cleaned} my house. Then I {have|had} breakfast with my friends. We {walk|walked} to the center. After that, I {go|went} home to study."},
  {t: "past", title: "A busy day", text: "Yesterday was a busy day. I {get|got} up at six and {take|took} a shower. I {drink|drank} coffee and {eat|ate} some toast. Then I {drive|drove} to work. At lunch, I {meet|met} my friend and we {talk|talked} about the trip. In the evening, I {cook|cooked} dinner and {watch|watched} a movie."},
  {t: "past", title: "My birthday", text: "Last Saturday was my birthday. My friends {come|came} to my house at eight. I {cook|cooked} pasta for everyone, and my sister {make|made} a big cake. We {sing|sang} and {dance|danced} until midnight. Everyone {laugh|laughed} a lot, and I {feel|felt} very happy."},
  {t: "past", title: "Summer holiday", text: "Last summer, we {travel|traveled|travelled} to Spain. We {fly|flew} from London and {arrive|arrived} in Madrid in the afternoon. We {stay|stayed} in a small hotel near the beach. Every day we {swim|swam} in the sea and {buy|bought} fresh fruit in the market. It {be|was} a perfect holiday."},
  {t: "past", title: "At school", text: "Yesterday, I {go|went} to school by bus. The teacher {open|opened} the door and {start|started} the class. We {write|wrote} a short text and {listen|listened} to a song. At break, I {eat|ate} a sandwich and {call|called} my mom. After class, I {run|ran} home."},
  {t: "past", title: "A day in the city", text: "On Sunday, we {take|took} the train to the city. We {walk|walked} in the park and {see|saw} a lot of birds. We {buy|bought} ice cream and {sit|sat} near the lake. Then we {visit|visited} a museum and {learn|learned|learnt} about history. We {come|came} home very tired."},
  {t: "present", title: "Tom's day", text: "Tom {wake|wakes} up at seven every day. He {take|takes} a shower and {drink|drinks} a cup of tea. Then he {go|goes} to work by bus. He {work|works} in an office and {finish|finishes} at five. In the evening, he {cook|cooks} dinner and {watch|watches} TV."},
  {t: "present", title: "Anna's Saturday", text: "Anna {live|lives} in a small house. On Saturdays, she {clean|cleans} the house and {wash|washes} her clothes. In the afternoon, she {visit|visits} her grandma. Her grandma {cook|cooks} lunch, and Anna {help|helps} her. At night, she {sleep|sleeps} very well."},
  {t: "present", title: "My family", text: "My brother {work|works} in a bank. My mother {teach|teaches} English and my father {fix|fixes} cars. My sister {study|studies} at university and {have|has} a part-time job. My dog {sleep|sleeps} all day."},
  {t: "future", title: "Next weekend", text: "Next weekend, I {visit|am going to visit|will visit} my grandma. We {cook|are going to cook|will cook} lunch together and {watch|are going to watch|will watch} a film. On Sunday, I {clean|am going to clean|will clean} my room, and in the evening I {call|am going to call|will call} my friends."},
  {t: "future", title: "Tomorrow", text: "Tomorrow, my friends and I {go|are going to go|will go} to the beach. We {take|are going to take|will take} sandwiches and {swim|are going to swim|will swim} in the sea. If it rains, we {stay|are going to stay|will stay} at home and {cook|are going to cook|will cook} pasta."},
  {t: "future", title: "Next year", text: "Next year, I {learn|am going to learn|will learn} to drive. I {buy|am going to buy|will buy} a small car and {travel|am going to travel|will travel} around the country. My brother {come|is going to come|will come} with me, and we {sleep|are going to sleep|will sleep} in tents."}
];
var PARAN = {
  past: "Escribe cada verbo entre paréntesis en pasado.",
  present: "Escribe cada verbo en presente. Con he, she o it el verbo lleva -s.",
  future: "Escribe will + verbo, o am / is / are going to + verbo. Las dos formas valen."
};
function parPlain(t) { return t.replace(/\{([^}]+)\}/g, function (m, g) { return g.split("|")[1]; }); }
function parHtml(t) {
  var k = 0;
  return t.replace(/\{([^}]+)\}/g, function (m, g) {
    var a = g.split("|"); k++;
    return '<span class="vb">' + gap(a.slice(1), "p" + k) + '<span class="hv">(' + a[0] + ")</span></span>";
  });
}
var parT = "", par = null, parCard = fillCard("par");
function parGo() {
  var pool = PARA.filter(function (p) { return (!parT || p.t === parT) && p !== par; });
  par = rnd(pool.length ? pool : PARA);
  $("par-title").textContent = par.title;
  $("par-note").textContent = PARAN[par.t];
  $("par-lines").innerHTML = '<p class="para">' + parHtml(par.text) + "</p>";
  $("par-say").dataset.say = parPlain(par.text);
  parCard.reset();
}
chipsFor("par-types", function (t) { parT = t; parGo(); });
$("par-next").onclick = function () { parGo(); parCard.first(); };
parGo();

/* ---- Future: going to and will ---- */
var TIMES = ["tomorrow", "tonight", "next week", "next weekend", "next month"];
var FUTV = V.filter(function (v) { return !v.st; });
var FUTT = {going: "Going to", will: "Will"};
var FUTN = {
  going: "Going to sirve para planes e intenciones. Se forma con am / is / are + going to + verbo.",
  will: "Will sirve para decisiones del momento y predicciones. Se forma con will + verbo, igual para todos."
};
var futT = "", fut = null, futCard = fillCard("fut");
function futMake(t, prev) {
  var it, key;
  for (var i = 0; i < 12; i++) {
    it = {t: t || rnd(["going", "will"]), v: rnd(FUTV).b, q: rnd(["you", "you", "he", "she", "they"])};
    key = it.t + "|" + it.v + "|" + it.q;
    if (key !== prev) break;
  }
  it.key = key;
  return it;
}
function futBits(it) {
  var v = vOf(it.v), s = SUBJ[it.q], tm = TIMES[V.indexOf(v) % TIMES.length];
  var o = " " + v.o.replace("{my}", "my"), oq = " " + v.o.replace("{my}", s.poss);
  var be = {you: "am", he: "is", she: "is", they: "are"}[it.q];
  var no = {you: ["am not", "'m not"], he: ["isn't", "is not"], she: ["isn't", "is not"], they: ["aren't", "are not"]}[it.q];
  var lines;
  if (it.t === "going") {
    lines = [
      {l: "Afirmativa", p: ["I ", {a: ["am"]}, " going to ", {a: [v.b]}, o + " " + tm + "."]},
      {l: "Pregunta", p: [{a: [s.be.toLowerCase()], cap: true}, " " + s.pron + " going to ", {a: [v.b]}, oq + " " + tm + "?"]},
      {l: "Sí", p: ["Yes, " + s.short + " ", {a: [be]}, "."]},
      {l: "No", p: ["No, " + s.short + " ", {a: no}, "."]}
    ];
  } else {
    lines = [
      {l: "Afirmativa", p: ["I ", {a: ["will"]}, " ", {a: [v.b]}, o + " " + tm + "."]},
      {l: "Pregunta", p: [{a: ["will"], cap: true}, " " + s.pron + " ", {a: [v.b]}, oq + " " + tm + "?"]},
      {l: "Sí", p: ["Yes, " + s.short + " ", {a: ["will"]}, "."]},
      {l: "No", p: ["No, " + s.short + " ", {a: ["won't", "will not"]}, "."]}
    ];
  }
  return {title: FUTT[it.t], note: FUTN[it.t] + " Verbo: " + v.b + " = " + v.es + ".", lines: lines};
}
function futRender() {
  var b = futBits(fut), n = 0;
  $("fut-title").textContent = b.title;
  $("fut-note").textContent = b.note;
  $("fut-lines").innerHTML = b.lines.map(function (L) {
    return '<div class="line"><span class="tag">' + L.l + '</span><span class="text">' + partsHtml(L.p, function (p) {
      var h = gap(p.a, "f" + (++n));
      return p.cap ? h.replace('class="gap"', 'class="gap cap"') : h;
    }) + "</span></div>";
  }).join("");
  futCard.reset();
}
function futGo() { fut = futMake(futT, fut && fut.key); futRender(); }
chipsFor("fut-types", function (t) { futT = t; futGo(); });
$("fut-next").onclick = function () { futGo(); futCard.first(); };
futGo();

/* ---- Modals: should, can, could, would ---- */
var MODAL = [
  {q: "You look tired. You ___ go to bed early.", ok: ["should"], t: "consejo"},
  {q: "You ___ eat so much sugar. It's bad for you.", ok: ["shouldn't"], t: "consejo"},
  {q: "I'm sorry, I ___ come to the party. I have to work.", ok: ["can't"], t: "no es posible"},
  {q: "___ you help me with my homework, please?", ok: ["could", "can", "would"], t: "petición"},
  {q: "When I was five, I ___ swim.", ok: ["could"], t: "habilidad en el pasado"},
  {q: "She ___ speak three languages.", ok: ["can"], t: "habilidad"},
  {q: "He broke his leg, so he ___ play football last month.", ok: ["couldn't"], t: "no era posible"},
  {q: "___ you like a cup of tea?", ok: ["would"], t: "oferta"},
  {q: "I ___ like to visit London one day.", ok: ["would"], t: "deseo"},
  {q: "It's raining. You ___ take an umbrella.", ok: ["should"], t: "consejo"},
  {q: "Excuse me, ___ I use your phone?", ok: ["can", "could"], t: "permiso"},
  {q: "It's too dark. I ___ see anything.", ok: ["can't"], t: "no es posible"},
  {q: "You ___ drive without a licence. It's illegal.", ok: ["can't", "shouldn't"], t: "prohibición"},
  {q: "If I had a lot of money, I ___ buy a big house.", ok: ["would"], t: "situación imaginaria"},
  {q: "I woke up late yesterday, so I ___ catch the bus.", ok: ["couldn't"], t: "pasado"},
  {q: "We ___ study more for the exam.", ok: ["should"], t: "consejo"},
  {q: "Children ___ watch TV all day.", ok: ["shouldn't"], t: "consejo"},
  {q: "___ you open the window, please?", ok: ["could", "can", "would"], t: "petición"},
  {q: "My dad ___ cook very well.", ok: ["can"], t: "habilidad"},
  {q: "I'm tired. I ___ like to go to the gym today.", ok: ["wouldn't"], t: "deseo negativo"},
  {q: "He ___ ride a bike when he was four.", ok: ["could"], t: "habilidad en el pasado"},
  {q: "You ___ tell a lie.", ok: ["shouldn't"], t: "consejo"},
  {q: "___ she come to the party with us?", ok: ["can", "could", "should"], t: "pregunta"},
  {q: "Penguins ___ fly.", ok: ["can't"], t: "habilidad"},
  {q: "They ___ like some coffee, please.", ok: ["would"], t: "oferta"},
  {q: "I think you ___ talk to your teacher.", ok: ["should"], t: "consejo"},
  {q: "Sorry, I ___ hear you. The music is too loud.", ok: ["can't"], t: "no es posible"},
  {q: "Last year, I ___ speak English, but now I can.", ok: ["couldn't"], t: "pasado"},
  {q: "___ I have a glass of water, please?", ok: ["can", "could"], t: "permiso"}
];
var MODO = [
  {v: "should", label: "should", sub: "debería"}, {v: "shouldn't", label: "shouldn't", sub: "no debería"},
  {v: "can", label: "can", sub: "puede"}, {v: "can't", label: "can't", sub: "no puede"},
  {v: "could", label: "could", sub: "podía / podría"}, {v: "couldn't", label: "couldn't", sub: "no podía"},
  {v: "would", label: "would", sub: "cortés / deseo"}, {v: "wouldn't", label: "wouldn't", sub: "no querría"}
];
function blankQ(q, v) { return q.replace("___", '<span class="blank' + (v ? " ok" : "") + '">' + (v || "_____") + "</span>"); }
Quiz("mod", MODAL, MODO, function (it, v) {
  return '<p class="wq">' + blankQ(it.q, v) + '</p><p class="wa">Tipo: ' + it.t + "</p>";
});

/* ---- Quantities: some, any, many, much, a lot of ---- */
var QTY = [
  {q: "How ___ water do you drink every day?", ok: ["much"]},
  {q: "How ___ students are there in your class?", ok: ["many"]},
  {q: "I have ___ homework tonight, so I can't go out.", ok: ["a lot of"]},
  {q: "Would you like ___ tea?", ok: ["some"]},
  {q: "Can I have ___ water, please?", ok: ["some"]},
  {q: "Is there ___ milk in the fridge?", ok: ["any"]},
  {q: "There aren't ___ chairs in the room.", ok: ["any", "many"]},
  {q: "I don't have ___ money.", ok: ["any", "much"]},
  {q: "She has ___ friends. She is very popular.", ok: ["a lot of", "many"]},
  {q: "We don't have ___ time.", ok: ["any", "much"]},
  {q: "There is ___ traffic today. We are going to be late.", ok: ["a lot of"]},
  {q: "He eats ___ fruit. He loves it!", ok: ["a lot of"]},
  {q: "I need ___ help with my homework.", ok: ["some"]},
  {q: "Do you have ___ brothers or sisters?", ok: ["any"]},
  {q: "How ___ people live in your city?", ok: ["many"]},
  {q: "There are ___ apples on the table. Let's make a cake.", ok: ["some", "a lot of"]},
  {q: "I don't eat ___ meat.", ok: ["much", "any"]},
  {q: "How ___ sugar do you want in your coffee?", ok: ["much"]},
  {q: "Sorry, I don't have ___ cash with me.", ok: ["any", "much"]},
  {q: "There isn't ___ juice left.", ok: ["any", "much"]},
  {q: "My town has ___ parks. I love it!", ok: ["a lot of", "many"]},
  {q: "I bought ___ bread and some cheese.", ok: ["some"]},
  {q: "Are there ___ good restaurants near here?", ok: ["any", "many"]},
  {q: "Don't worry. We have ___ time.", ok: ["a lot of", "some"]},
  {q: "How ___ is this jacket?", ok: ["much"]},
  {q: "She didn't buy ___ clothes at the sale.", ok: ["any", "many"]},
  {q: "I have ___ good news for you!", ok: ["some"]},
  {q: "He drinks ___ coffee, about six cups a day.", ok: ["a lot of"]},
  {q: "There weren't ___ people at the party.", ok: ["many", "any"]},
  {q: "Would you like ___ more cake?", ok: ["some"]},
  {q: "How ___ brothers do you have?", ok: ["many"]},
  {q: "Is there ___ sugar in this tea?", ok: ["any"]},
  {q: "I don't have ___ free time this week.", ok: ["much", "any", "a lot of"]},
  {q: "There are ___ clouds in the sky. It's going to rain.", ok: ["a lot of", "many"]},
  {q: "Can you buy ___ eggs, please?", ok: ["some"]},
  {q: "We don't need ___ more chairs.", ok: ["any", "many"]}
];
var QTYO = [
  {v: "some", label: "some", sub: "algo / unos"}, {v: "any", label: "any", sub: "algún / ningún"},
  {v: "many", label: "many", sub: "muchos"}, {v: "much", label: "much", sub: "mucho"},
  {v: "a lot of", label: "a lot of", sub: "mucho / muchos"}
];
Quiz("qty", QTY, QTYO, function (it, v) { return '<p class="wq">' + blankQ(it.q, v) + "</p>"; });

/* ---- Listen: recorded British voice, with the browser voice as a backup ---- */
var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
var TTS = {ok: "speechSynthesis" in window && "SpeechSynthesisUtterance" in window, voice: null};
var SPEAK = {
  wh: function (it, v) { return cap(v) + " " + it.q + " " + it.a; },
  prep: function (it, v) { return "The ball is " + v + " the " + it.obj + "."; },
  wx: function (it, v) { return "What's the weather today? It's " + v + "."; },
  mod: function (it, v) { return it.q.replace("___", v); },
  qty: function (it, v) { return it.q.replace("___", v); }
};
function ttsKey(t) { return t.toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim(); }
// Only a few decoded sprites stay in memory: phones run out of memory if every sprite is kept.
var AUD = {ctx: null, idxP: {}, idx: {}, sprites: {}, order: [], src: null, id: 0, speed: "slow"};
try { if (localStorage.getItem("lucho-speed") === "normal") AUD.speed = "normal"; } catch (e) {}
function audBase() { return AUD.speed === "slow" ? "audio/slow/" : "audio/"; }
function audCtx() {
  if (AUD.ctx && (AUD.ctx.state === "closed" || AUD.ctx.state === "interrupted")) {
    try { AUD.ctx.close(); } catch (e) {}
    AUD.ctx = null;
  }
  if (!AUD.ctx) {
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    try {
      AUD.ctx = new C();
      var s = AUD.ctx.createBufferSource();
      s.buffer = AUD.ctx.createBuffer(1, 1, 22050); s.connect(AUD.ctx.destination); s.start(0);
    } catch (e) { AUD.ctx = null; return null; }
  }
  return AUD.ctx;
}
// Files sit next to the page. If the page URL has no trailing slash, the plain relative path can miss them, so a second spelling is tried.
function assetUrls(path) {
  var base = location.href.split(/[?#]/)[0].replace(/\/$/, "");
  return [path, base + "/" + path];
}
function fetchOnce(urls, i) {
  return fetch(urls[i]).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r; })
    .catch(function (e) { if (i + 1 < urls.length) return fetchOnce(urls, i + 1); throw e; });
}
function fetchRetry(path, tries) {
  return fetchOnce(assetUrls(path), 0).catch(function (e) {
    if (tries <= 1) throw e;
    return new Promise(function (res) { setTimeout(res, 500); }).then(function () { return fetchRetry(path, tries - 1); });
  });
}
function withTimeout(p, ms, what) {
  return new Promise(function (res, rej) {
    var t = setTimeout(function () { rej(new Error(what + " timeout")); }, ms);
    p.then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); });
  });
}
var toastT = null;
function toast(msg, keep, ms) {
  var t = $("toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toastT);
  if (!keep) toastT = setTimeout(function () { t.hidden = true; }, ms || 6000);
}
// iPhones mute Web Audio when the silent switch is on. Declaring a playback session and
// playing a silent clip makes the page behave like a media player, which stays audible.
var SILENT = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAAEgAABGMANTU1NTVBQUFBQUFNTU1NTVlZWVlZWWRkZGRkcXFxcXFxfHx8fHyIiIiIiIiUlJSUlKCgoKCgoKysrKysrLi4uLi4xMTExMTE0NDQ0NDc3Nzc3Nzo6Ojo6PPz8/Pz8///////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQDzAAAAAAAAARj7EZzSAAAAAAAAAAAAAAAAAD/8yDEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV//MixCcAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVX/8yDETwAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVV//MgxHYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVf/zIMSdAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/8yLExAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVf/zIMTYAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVX/8yDE2AAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV//MgxNgAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVf/zIsTXAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVV//MgxNgAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVf/zIMTYAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/8yDE2AAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MixNcAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8yDE2AAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MgxNgAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zIMTYAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8yLE1wAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==";
var unlockEl = null;
function unlockIOS() {
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  try {
    if (!unlockEl) {
      unlockEl = new Audio(SILENT); unlockEl.setAttribute("playsinline", "");
      var p = unlockEl.play(); if (p && p.catch) p.catch(function () {});
    }
  } catch (e) {}
}
function loadIdx() {
  var sp = AUD.speed;
  if (!AUD.idxP[sp]) {
    AUD.idxP[sp] = fetchRetry(audBase() + "index.json", 3).then(function (r) { return r.json(); })
      .then(function (j) { AUD.idx[sp] = j; return j; })
      .catch(function () { AUD.idxP[sp] = null; throw new Error("index"); });
  }
  return AUD.idxP[sp];
}
function loadSprite(name) {
  var f = AUD.speed + "/" + name;
  if (AUD.sprites[f]) {
    AUD.order = AUD.order.filter(function (x) { return x !== f; }).concat(f);
    return AUD.sprites[f];
  }
  if (AUD.status) toast("Descargando audio…", true);
  var p = fetchRetry(audBase() + name, 3).then(function (r) { return r.arrayBuffer(); })
    .then(function (ab) {
      if (AUD.status) toast("Preparando audio…", true);
      return new Promise(function (res, rej) {
        var q = AUD.ctx.decodeAudioData(ab, res, rej);
        if (q && q.catch) q.catch(rej);
      });
    });
  AUD.sprites[f] = p; AUD.order.push(f);
  p.catch(function () { delete AUD.sprites[f]; AUD.order = AUD.order.filter(function (x) { return x !== f; }); });
  while (AUD.order.length > 3) delete AUD.sprites[AUD.order.shift()];
  return p;
}
function stopAudio() {
  try { if (AUD.src) AUD.src.stop(); } catch (e) {}
  AUD.src = null;
  if (TTS.ok) { try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch (e) {} }
}
function pickVoice() {
  if (!TTS.ok) return;
  var vs = speechSynthesis.getVoices() || [];
  var gb = vs.filter(function (v) { return /^en[-_]gb$/i.test(v.lang); });
  var male = /daniel|oliver|arthur|george|ryan|thomas|-gbb|-gbd|-rjs|uk english male/i;
  var pref = ["Serena", "Kate", "Libby", "Sonia", "Hazel", "Martha", "Google UK English Female"];
  var quality = function (v) { return /premium/i.test(v.name) ? 2 : /enhanced/i.test(v.name) ? 1 : 0; };
  var rank = function (v) { for (var i = 0; i < pref.length; i++) if (v.name.indexOf(pref[i]) >= 0) return i; return 99; };
  var f = gb.filter(function (v) { return !male.test(v.name); });
  f.sort(function (a, b) { return quality(b) - quality(a) || rank(a) - rank(b); });
  TTS.voice = f[0] || gb[0] || null;
}
function speakBrowser(text) {
  if (!TTS.ok) return;
  if (!TTS.voice) pickVoice();
  try {
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB"; if (TTS.voice) u.voice = TTS.voice;
    u.rate = 0.9;
    setTimeout(function () { try { speechSynthesis.speak(u); } catch (e) {} }, 80);
  } catch (e) {}
}
function say(text, btn) {
  if (!text) return;
  unlockIOS();
  var ctx = audCtx(), id = ++AUD.id;
  stopAudio();
  if (!ctx) { speakBrowser(text); return; }
  if (btn) btn.classList.add("loading");
  AUD.status = true; toast("Cargando audio…", true);
  var end = function () { if (btn) btn.classList.remove("loading"); AUD.status = false; toast("Reproduciendo…", false, 900); };
  var ready = ctx.state === "running" ? Promise.resolve() : withTimeout(Promise.resolve(ctx.resume()), 2500, "resume");
  var run = ready.then(loadIdx).then(function (idx) {
    var e = idx[ttsKey(text)];
    if (!e) throw new Error("sin audio para esta frase");
    return loadSprite(e[0]).then(function (buf) {
      if (id !== AUD.id) return;
      if (ctx.state !== "running") throw new Error("audio bloqueado (" + ctx.state + ")");
      var s = ctx.createBufferSource();
      s.buffer = buf; s.connect(ctx.destination);
      s.onended = function () { if (AUD.src === s) AUD.src = null; };
      s.start(0, Math.max(0, e[1] - 0.04), e[2] + 0.1);
      AUD.src = s;
    });
  });
  withTimeout(run, 12000, "carga").then(end, function (err) {
    if (btn) btn.classList.remove("loading"); AUD.status = false;
    if (id !== AUD.id) return;
    AUD.ctx = null;
    try { ctx.close(); } catch (e2) {}
    if (!/sin audio/.test(String(err && err.message))) toast("No se pudo cargar el audio (" + (err && err.message || "error") + "). Se usa la voz del dispositivo.");
    speakBrowser(text);
  });
}
// Warm the browser cache with the audio block each visible sentence needs, so a tap plays at once.
AUD.pf = {};
function prefetchText(text) {
  if (!text) return;
  loadIdx().then(function (idx) {
    var e = idx[ttsKey(text)], k = e && (AUD.speed + "/" + e[0]);
    if (!e || AUD.pf[k]) return;
    AUD.pf[k] = 1;
    fetchOnce(assetUrls(audBase() + e[0]), 0).then(function (r) { return r.arrayBuffer(); }).catch(function () { delete AUD.pf[k]; });
  }).catch(function () {});
}
function lineText(t) {
  var s = "";
  Array.prototype.forEach.call(t.childNodes, function (n) {
    if (n.nodeType === 3) s += n.textContent;
    else if (n.tagName === "INPUT") s += n.dataset.ans.split("|")[0];
  });
  return s.replace(/\s+/g, " ").replace(/\s+([?.,])/g, "$1").trim();
}
function addSay(box) {
  Array.prototype.forEach.call(box.querySelectorAll(".line .text"), function (t) {
    if (t.querySelector(".say")) return;
    prefetchText(t.dataset.say || lineText(t));
    var b = document.createElement("button");
    b.type = "button"; b.className = "say"; b.setAttribute("aria-label", "Escuchar la frase"); b.innerHTML = ICON;
    b.addEventListener("keydown", function (e) { e.stopPropagation(); });
    t.appendChild(b);
  });
}
["lines", "aux-lines", "fut-lines"].forEach(function (id) {
  new MutationObserver(function () { addSay($(id)); }).observe($(id), {childList: true});
  addSay($(id));
});
document.addEventListener("click", function (e) {
  var b = e.target.closest(".say"); if (!b) return;
  var tx = b.closest(".text");
  say(b.dataset.say || (tx ? (tx.dataset.say || lineText(tx)) : ""), b);
});
if (TTS.ok) {
  pickVoice();
  if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", pickVoice);
}
if (!TTS.ok && !(window.AudioContext || window.webkitAudioContext)) document.documentElement.classList.add("no-tts");
function speedLabel() { $("speed").textContent = "Voz: " + (AUD.speed === "slow" ? "lenta" : "normal"); }
$("speed").onclick = function () {
  AUD.speed = AUD.speed === "slow" ? "normal" : "slow";
  try { localStorage.setItem("lucho-speed", AUD.speed); } catch (e) {}
  stopAudio(); speedLabel(); loadIdx().catch(function () {});
};
speedLabel();
setTimeout(function () { loadIdx().catch(function () {}); }, 1500);

/* ---- Worksheet mode ---- */


var wsSel = {};
function wsChips() {
  $("ws-chips").innerHTML = V.map(function (v, i) {
    return '<button class="chip' + (wsSel[i] ? " sel" : "") + '" data-i="' + i + '" aria-pressed="' + (wsSel[i] ? "true" : "false") + '"><span>' + v.b + "</span></button>";
  }).join("");
  $("ws-selcount").textContent = Object.keys(wsSel).length + " seleccionados";
}
function wsRand() {
  wsSel = {};
  var n = Math.max(1, Math.min(V.length, +$("ws-n").value || 8));
  shuffle(V.map(function (v, i) { return i; })).slice(0, n).forEach(function (i) { wsSel[i] = 1; });
  wsChips();
}
$("ws-chips").addEventListener("click", function (e) {
  var b = e.target.closest(".chip"); if (!b) return;
  var i = b.dataset.i; if (wsSel[i]) delete wsSel[i]; else wsSel[i] = 1;
  wsChips();
});
$("ws-rand").onclick = wsRand;
$("ws-all").onclick = function () { wsSel = {}; V.forEach(function (v, i) { wsSel[i] = 1; }); wsChips(); };
$("ws-none").onclick = function () { wsSel = {}; wsChips(); };

var PREPW = ["in","on","under","between","beside","next to","behind","in front of","inside","outside","near","above","below","over","across from"];
function wb(c) { return '<span class="wb ' + (c || "") + '"></span>'; }
function wsGen() {
  var on = function (id) { return $(id).checked; };
  var vs = V.filter(function (v, i) { return wsSel[i]; });
  var msg = $("ws-msg");
  if (!on("ws-sec-date") && !on("ws-sec-verbs") && !on("ws-sec-wh") && !on("ws-sec-prep") && !on("ws-sec-aux") && !on("ws-sec-wx") && !on("ws-sec-par") && !on("ws-sec-fut") && !on("ws-sec-mod") && !on("ws-sec-qty")) { msg.textContent = "Marca al menos un ejercicio."; msg.className = "msg bad"; return; }
  if (on("ws-sec-verbs") && !vs.length) { msg.textContent = "Elige al menos un verbo o desmarca Verbos."; msg.className = "msg bad"; return; }
  var ex = 0, html = "", key = "";
  html += '<div class="ws-head"><h2>English con lucho</h2><div class="ws-meta"><span>Name: ' + wb("l") + "</span><span>Date: " + wb("m") + "</span><span>Score: " + wb("s") + "</span></div></div>";
  function head(title, ins, es) { return "<h3>Exercise " + (++ex) + " &ndash; " + title + '</h3><p class="ws-ins">' + ins + " <i>(" + es + ")</i></p>"; }

  if (on("ws-sec-date")) {
    html += head("Today's date", "Write today's date in English.", "Escribe la fecha de hoy en inglés.") + '<p class="ws-line">' + wb("xl") + "</p>";
    key += "<h4>Exercise " + ex + "</h4><p>" + dateShown + " (the date of the day you made this sheet)</p>";
  }
  if (on("ws-sec-verbs")) {
    html += head("Verbs", "Complete the sentences with the correct form of the verb.", "Completa con el verbo conjugado.");
    key += "<h4>Exercise " + ex + "</h4><ol>";
    var hide = on("ws-hidepast"), keys = ["you","he","she","they"];
    shuffle(vs).forEach(function (v, k) {
      var s = SUBJ[keys[Math.floor(Math.random() * 4)]], yes = Math.random() < 0.5;
      var o = " " + v.o.replace("{my}", "my"), oq = " " + v.o.replace("{my}", s.poss);
      var gs = [v.g].concat(v.altG || []).join(" / "), ps = [v.p].concat(v.altP || []).join(" / ");
      html += '<div class="ws-item"><h4>' + (k + 1) + ". " + cap(v.b) + (hide ? "" : " &ndash; " + v.p) + " <small>(" + v.es + ")</small></h4>" +
        '<div class="ws-line">I ' + wb() + o + ".</div>" +
        '<div class="ws-line">I ' + wb() + o + ".</div>" +
        '<div class="ws-line">I ' + wb("s") + " " + wb() + o + ".</div>" +
        '<div class="ws-line">' + wb("s") + " " + s.pron + " " + wb() + oq + "? " + (yes ? "Yes" : "No") + ", " + wb("m") + ".</div></div>";
      key += "<li><b>" + cap(v.b) + "</b>: I " + v.b + o + ". / I " + ps + o + ". / I am " + gs + o + ". / " + s.be + " " + s.pron + " " + gs + oq + "? " + (yes ? "Yes" : "No") + ", " + shortAnswers(s, yes).join(" / ") + ".</li>";
    });
    key += "</ol>";
  }
  if (on("ws-sec-wh")) {
    var nw = Math.max(1, Math.min(WH.length, +$("ws-nwh").value || 8));
    html += head("Question words", "Complete the questions with a word from the box.", "Completa con la palabra del recuadro.") +
      '<div class="ws-box"><span>When</span><span>Where</span><span>Who</span><span>Which</span><span>Why</span></div><ol class="ws-qs">';
    key += "<h4>Exercise " + ex + "</h4><ol>";
    shuffle(WH).slice(0, nw).forEach(function (it) {
      html += "<li>" + wb("m") + " " + it.q + ' <span class="ws-ans">&ndash; ' + it.a + "</span></li>";
      key += "<li>" + cap(it.w) + "</li>";
    });
    html += "</ol>"; key += "</ol>";
  }
  if (on("ws-sec-prep")) {
    var np = Math.max(1, Math.min(PREP.length, +$("ws-nprep").value || 8));
    html += head("Prepositions", "Look at the picture and complete the sentence.", "Mira el dibujo y completa.") +
      '<div class="ws-box">' + PREPW.map(function (p) { return "<span>" + p + "</span>"; }).join("") + '</div><div class="ws-figs">';
    key += "<h4>Exercise " + ex + "</h4><ol>";
    shuffle(PREP).slice(0, np).forEach(function (it, k) {
      html += '<figure class="ws-fig">' + sceneSvg(it) +
        "<figcaption>" + (k + 1) + ". The ball is " + wb("m") + " the " + it.obj + ".</figcaption></figure>";
      key += "<li>" + it.ok.join(" / ") + "</li>";
    });
    html += "</div>"; key += "</ol>";
  }
  if (on("ws-sec-aux")) {
    var na = Math.max(1, Math.min(15, +$("ws-naux").value || 6)), seen = {}, ai = 0;
    html += head("Do, does, would and can", "Complete the questions and the short answers.", "Completa las preguntas y las respuestas cortas.") +
      '<div class="ws-box"><span>Do</span><span>Does</span><span>Would</span><span>Can</span><span>don\'t</span><span>doesn\'t</span><span>wouldn\'t</span><span>can\'t</span></div><ol class="ws-qs">';
    key += "<h4>Exercise " + ex + "</h4><ol>";
    for (var tries = 0; ai < na && tries < 100; tries++) {
      var it = auxMake("", "");
      if (seen[it.key]) continue;
      seen[it.key] = 1; ai++;
      var b = auxBits(it);
      html += "<li>" + wb("s") + b.rest + " Yes, " + b.a + " " + wb("s") + ". No, " + b.a + " " + wb("m") + ".</li>";
      key += "<li>" + cap(b.w) + b.rest + " Yes, " + b.a + " " + b.yes[0] + ". No, " + b.a + " " + b.no.join(" / ") + ".</li>";
    }
    html += "</ol>"; key += "</ol>";
  }
  if (on("ws-sec-wx")) {
    html += head("The weather", "Look at the picture and complete the answer.", "Mira el dibujo y completa la respuesta.") +
      '<div class="ws-box">' + WXW.map(function (x) { return "<span>" + x[0] + "</span>"; }).join("") + '</div><div class="ws-figs">';
    key += "<h4>Exercise " + ex + "</h4><ol>";
    shuffle(WXW).forEach(function (x, k) {
      html += '<figure class="ws-fig">' + wxSvg(x[0]) + "<figcaption>" + (k + 1) + ". What's the weather today? It's " + wb("m") + ".</figcaption></figure>";
      key += "<li>" + x[0] + "</li>";
    });
    html += "</div>"; key += "</ol>";
  }
  if (on("ws-sec-par")) {
    var npar = Math.max(1, Math.min(3, +$("ws-npar").value || 1));
    html += head("Paragraphs", "Write the verbs in brackets in the correct form.", "Escribe los verbos entre paréntesis en la forma correcta.");
    key += "<h4>Exercise " + ex + "</h4><ol>";
    shuffle(PARA).slice(0, npar).forEach(function (p) {
      var h = p.text.replace(/\{([^}]+)\}/g, function (m, g) { return wb("m") + " <small>(" + g.split("|")[0] + ")</small>"; });
      html += '<div class="ws-item"><h4>' + p.title + '</h4><p class="ws-line">' + h + "</p></div>";
      key += "<li>" + parPlain(p.text) + "</li>";
    });
    key += "</ol>";
  }
  if (on("ws-sec-fut")) {
    var nfut = Math.max(1, Math.min(12, +$("ws-nfut").value || 4)), fseen = {}, fi = 0;
    html += head("Future: going to and will", "Complete the sentences.", "Completa las frases.") + '<ol class="ws-qs">';
    key += "<h4>Exercise " + ex + "</h4><ol>";
    for (var ft = 0; fi < nfut && ft < 100; ft++) {
      var fit = futMake("", "");
      if (fseen[fit.key]) continue;
      fseen[fit.key] = 1; fi++;
      var fb = futBits(fit);
      var fh = "", fk = "";
      fb.lines.forEach(function (L) {
        fh += (fh ? " " : "") + partsHtml(L.p, function (p) { return wb(p.a[0].length > 4 ? "m" : "s"); });
        fk += (fk ? " " : "") + partsHtml(L.p, function (p) { return p.a.join(" / "); });
      });
      html += "<li><b>" + fb.title + "</b> (" + fit.v + "): " + fh + "</li>";
      key += "<li>" + fk + "</li>";
    }
    html += "</ol>"; key += "</ol>";
  }
  if (on("ws-sec-mod")) {
    var nmod = Math.max(1, Math.min(MODAL.length, +$("ws-nmod").value || 8));
    html += head("Should, can, could and would", "Complete the sentences with a word from the box.", "Completa con una palabra del recuadro.") +
      '<div class="ws-box">' + MODO.map(function (o) { return "<span>" + o.v + "</span>"; }).join("") + '</div><ol class="ws-qs">';
    key += "<h4>Exercise " + ex + "</h4><ol>";
    shuffle(MODAL).slice(0, nmod).forEach(function (it) {
      html += "<li>" + it.q.replace("___", wb("s")) + "</li>";
      key += "<li>" + it.ok.join(" / ") + "</li>";
    });
    html += "</ol>"; key += "</ol>";
  }
  if (on("ws-sec-qty")) {
    var nqty = Math.max(1, Math.min(QTY.length, +$("ws-nqty").value || 8));
    html += head("Some, any, many, much and a lot of", "Complete the sentences with a word from the box.", "Completa con una palabra del recuadro.") +
      '<div class="ws-box">' + QTYO.map(function (o) { return "<span>" + o.v + "</span>"; }).join("") + '</div><ol class="ws-qs">';
    key += "<h4>Exercise " + ex + "</h4><ol>";
    shuffle(QTY).slice(0, nqty).forEach(function (it) {
      html += "<li>" + it.q.replace("___", wb("s")) + "</li>";
      key += "<li>" + it.ok.join(" / ") + "</li>";
    });
    html += "</ol>"; key += "</ol>";
  }
  if (on("ws-key")) html += '<div class="ws-key"><h2>Answer key</h2>' + key + "</div>";
  $("paper").innerHTML = html; $("paper").hidden = false;
  msg.textContent = "Hoja lista. Pulsa \u201cDescargar PDF\u201d para guardarla o \u201cImprimir\u201d."; msg.className = "msg good";
  $("ws-out").hidden = false; $("ws-pdfmsg").textContent = "";
  $("ws-out").scrollIntoView({ behavior: "smooth", block: "start" });
}
$("ws-gen").onclick = wsGen;

/* ---- Download the worksheet as a PDF file ----
   Works on phones too (no Ctrl+P needed). The libraries are only loaded when
   the button is pressed. Each A4 page is drawn on its own canvas, so phones
   with small canvas limits (iPhone) can still make long worksheets, and the
   page breaks never cut an exercise in half. */
var PDF_LIBS = ["js/vendor/html2canvas.min.js", "js/vendor/jspdf.umd.min.js"], pdfLibs = null, pdfBusy = false;
function loadScript(src) {
  return new Promise(function (ok, fail) {
    var el = document.createElement("script");
    el.src = src; el.onload = ok; el.onerror = function () { fail(new Error("No se pudo cargar " + src)); };
    document.head.appendChild(el);
  });
}
function loadPdfLibs() {
  if (window.html2canvas && window.jspdf) return Promise.resolve();
  if (!pdfLibs) pdfLibs = Promise.all(PDF_LIBS.map(loadScript)).catch(function (e) { pdfLibs = null; throw e; });
  return pdfLibs;
}
// SVG drawings get their colours from the stylesheet; copy them onto the
// elements so the canvas renderer (which draws SVGs as images) keeps them.
var SVG_PROPS = ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-opacity", "stroke-linejoin", "stroke-linecap", "stroke-dasharray", "opacity", "font-size", "font-family", "font-weight"];
function inlineSvgStyles(root) {
  root.querySelectorAll("svg, svg *").forEach(function (el) {
    var cs = getComputedStyle(el);
    SVG_PROPS.forEach(function (p) { var v = cs.getPropertyValue(p); if (v) el.style.setProperty(p, v); });
  });
}
// Where each page starts, in px from the top of the sheet. Blocks are never
// split; a heading stays with what follows; the answer key starts a new page.
function pdfBreaks(sheet, pageH) {
  var base = sheet.getBoundingClientRect().top, start = 0, breaks = [0];
  var atoms = Array.prototype.map.call(sheet.querySelectorAll(
    ".ws-head, h3, .ws-ins, .ws-box, .ws-item, .ws-qs > li, .ws-fig, .ws-key, .ws-key h2, .ws-key h4, .ws-key li, .ws-key p"), function (el) {
    var r = el.getBoundingClientRect();
    return { top: r.top - base, bottom: r.bottom - base, head: /^H[234]$/.test(el.tagName) || el.classList.contains("ws-ins") || el.classList.contains("ws-box"), force: el.classList.contains("ws-key") };
  });
  atoms.forEach(function (a, i) {
    if (a.force) { if (a.top > start) { start = a.top; breaks.push(start); } return; }
    while (a.bottom > start + pageH) {
      var cut = a.top, j = i;
      while (j > 0 && atoms[j - 1].head && !atoms[j - 1].force && atoms[j - 1].top > start) { j--; cut = atoms[j].top; }
      if (cut <= start) cut = start + pageH;   // taller than a page: cut it
      start = cut; breaks.push(start);
    }
  });
  return breaks;
}
function pdfName() {
  var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; };
  return "hoja-english-con-lucho-" + d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + ".pdf";
}
function wsPdf() {
  if (pdfBusy || $("paper").hidden) return;
  var btn = $("ws-pdf"), note = $("ws-pdfmsg"), stage = null;
  pdfBusy = true; btn.disabled = true; note.textContent = "Creando el PDF\u2026";
  loadPdfLibs().then(function () {
    return document.fonts && document.fonts.ready;
  }).then(function () {
    // A4 portrait, 10 mm margins: 190 x 277 mm of content, 718 px wide.
    // PAD px of spare room on each side keeps list numbers from being clipped.
    var W = 718, PAD = 12, pageH = Math.floor(W * 277 / 190);
    stage = document.createElement("div"); stage.className = "pdf-stage"; stage.id = "pdf-stage";
    var sheet = $("paper").cloneNode(true);
    sheet.removeAttribute("id"); sheet.hidden = false; sheet.classList.add("pdf");
    stage.appendChild(sheet); document.body.appendChild(stage);
    inlineSvgStyles(sheet);
    var breaks = pdfBreaks(sheet, pageH), total = Math.ceil(sheet.scrollHeight);
    var pdf = new window.jspdf.jsPDF({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
    var scale = Math.min(2, Math.max(1, window.devicePixelRatio || 1) * 1.5);
    var chain = Promise.resolve(), first = true;
    breaks.forEach(function (top, k) {
      var h = Math.min((breaks[k + 1] || total), total) - top;
      if (h <= 1) return;
      chain = chain.then(function () {
        note.textContent = "Creando el PDF\u2026 p\u00e1gina " + (k + 1) + " de " + breaks.length;
        return window.html2canvas(sheet, {
          x: -PAD, y: top, height: h, width: W + 2 * PAD, scale: scale, backgroundColor: "#ffffff", logging: false, windowWidth: 1024,
          onclone: function (doc) { var st = doc.getElementById("pdf-stage"); if (st) { st.style.opacity = "1"; st.style.zIndex = "0"; } }
        });
      }).then(function (canvas) {
        if (!first) pdf.addPage();
        first = false;
        var mm = 190 / W;
        pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 10 - PAD * mm, 10, (W + 2 * PAD) * mm, h * mm);
        canvas.width = canvas.height = 0;   // free the memory right away
      });
    });
    return chain.then(function () { pdf.save(pdfName()); });
  }).then(function () {
    note.textContent = "PDF descargado.";
  }).catch(function (e) {
    console.warn(e);
    note.textContent = "No se pudo crear el PDF. Usa \u201cImprimir\u201d y elige \u201cGuardar como PDF\u201d.";
  }).then(function () {
    if (stage && stage.parentNode) stage.parentNode.removeChild(stage);
    pdfBusy = false; btn.disabled = false;
  });
}
$("ws-pdf").onclick = wsPdf;
$("ws-print").onclick = function () { window.print(); };
wsRand();

drawProgress();
go(V.findIndex(function (v) { return v.b === "cook"; }));
nav("home");
