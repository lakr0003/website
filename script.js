window.addEventListener("load", sidenVises);

// Opretter variabeler - Start af en variabel (i dette tilfælde er variablen point) hedder let og skal altid være under window
let point;
let liv;

const god1 = document.querySelector("#godpop_container");
const ond1 = document.querySelector("#ondpop_container");

function sidenVises() {
  console.log("sidenVises");

  //Gør startknap klikbar - husk at slette når spillet er færdigt
  startSpillet();
}

function startSpillet() {
  console.log("startSpillet");
  // Nulstil point
  point = 0;
  // Udskriv point
  document.querySelector("#point_vis").textContent = "Point = " + point;

  // indsæt liv
  liv = 3;
  // udskriv liv
  document.querySelector("#liv1").classList.remove("gray");
  document.querySelector("#liv2").classList.remove("gray");
  document.querySelector("#liv3").classList.remove("gray");

  //start timer
  document.querySelector("#time_sprite").classList.add("time");

  //stopSpillet - man vinder eller taber alt efter point
  // document.querySelector("time_sprite").addEventListener("animationend", stopSpillet);

  //start flying animationer på god samt random delay og poisition
  god1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4));

  //klik på god
  god1.addEventListener("mousedown", godClickHandler);

  //start flying animationer på god samt random delay og poisition
  ond1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4));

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

  // Sluk for "klik"/"mousedown" så man ikke kan klikke flere gange
  god1.removeEventListener("mousedown", godClickHandler);
  //forsvind-animation færdig
  god1.addEventListener("animationend", godReset);
}
function godReset() {
  console.log("godReset");
  //fjern alle classes på god
  god1.classList = "";
  document.querySelector("#godpop_sprite").classList = "";
  //force reflow --> gør så man kan køre en animation flere gange
  document.querySelector("#godpop_container").offsetLeft;
  //start flying animationer på god samt random delay og poisition
  god1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4));
  // gør så man kan klikke på god igen
  god1.addEventListener("mousedown", godClickHandler);
}

function ondClickHandler() {
  console.log("ondClickHandler");
  //frys flyv animation
  ond1.classList.add("frys");
  //start forsvind-aniamtion på ond - fungere ikke
  document.querySelector("#ondpop_sprite").classList.add("drej");
  // træk 1 point fra
  point--;
  // Udskriv point
  document.querySelector("#point_vis").textContent = "Point = " + point;

  //Træk en fra liv og udskriv
  document.querySelector("#liv" + liv).classList.add("gray");
  liv--;

  //forsvind-animation færdig
  ond1.addEventListener("animationend", ondReset);
  // Sluk for "klik"/"mousedown" så man ikke kan klikke flere gange
  ond1.removeEventListener("mousedown", ondClickHandler);
}

function ondReset() {
  console.log("ondReset");
  //fjern alle classes på ond
  ond1.classList = "";
  document.querySelector("#ondpop_sprite").classList = "";
  //force reflow --> gør så man kan køre en animation flere gange
  ond1.offsetLeft;
  //start flying animationer på god samt random delay og poisition
  ond1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4));
  // gør så man kan klikke på god igen
  ond1.addEventListener("mousedown", ondClickHandler);
}

function stopSpillet() {
  console.log("stopSpillet");
  document.querySelector("#time_sprite").classList.remove("time");
}

// Random poisitioner
function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
