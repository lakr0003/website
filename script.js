window.addEventListener("load", sidenVises);

// Opretter variabeler - Start af en variabel (i dette tilfælde er variablen point) hedder let og skal altid være under window
let point;

const god1 = document.querySelector("#godpop_container");

const ond1 = document.querySelector("#ondpop_container");

function sidenVises() {
  console.log("sidenVises");
  startSpillet();
}

function startSpillet() {
  console.log("startSpillet");
  // Nulstil point
  point = 0;

  // Udskriv point
  document.querySelector("#point_vis").textContent = "Point = " + point;

  //start flying animationer på god
  god1.classList.add("flyv");

  //klik på god
  god1.addEventListener("mousedown", godClickHandler);

  //start flying animationer på ond
  ond1.classList.add("flyv");

  //klik på ond
  ond1.addEventListener("mousedown", ondClickHandler);
}

function godClickHandler() {
  console.log("godClickHandler");
  //frys flyv animation
  god1.classList.add("frys");
  //start forsvind-animationer på god
  document.querySelector("#godpop_sprite").classList.add("forsvind");
  // Giv 1 point
  point++;
  // Udskriv point
  document.querySelector("#point_vis").textContent = "Point = " + point;
  //forsvind-animation færdig
  god1.addEventListener("animationend", godReset);
  // Sluk for "klik"/"mousedown" så man ikke kan klikke flere gange
  god1.removeEventListener("mousedown", godClickHandler);
}
function godReset() {
  console.log("godReset");
  //fjern alle classes på god
  god1.classList = "";
  //force reflow --> gør så man kan køre en animation flere gange
  document.querySelector("#godpop_sprite").offsetLeft;
  //start flyv-animation på god
  document.querySelector("#godpop_sprite").classList.add("flyv");
}

function ondClickHandler() {
  console.log("ondClickHandler");
  //frys flyv animation
  ond1.classList.add("frys");
  //start drej-animationer på ond
  document.querySelector("#ondpop_sprite").classList.add("drej");

  //start zoom-out-aniamtion på ond - fungere ikke
  //document.querySelector("#ondpop_sprite").classList.add("zoom_out");

  // træk 1 point fra
  point--;
  // Udskriv point
  document.querySelector("#point_vis").textContent = "Point = " + point;
  //drej-animation færdig
  ond1.addEventListener("animationend", ondReset);
  // Sluk for "klik"/"mousedown" så man ikke kan klikke flere gange
  ond1.removeEventListener("mousedown", ondClickHandler);
}

function ondReset() {
  console.log("ondReset");
  //fjern alle classes på ond
  ond1.classList = "";
  //force reflow --> gør så man kan køre en animation flere gange
  ond1.offsetLeft;
  //start flyv-animation på ond
  document.querySelector("#ondpop_sprite").classList.add("flyv");
}
