window.addEventListener("load", sidenVises);

// Opretter variabeler - Start af en variabel (i dette tilfælde er variablen point) hedder let og skal altid være under window
let point;
let liv;
let speed;

const god1 = document.querySelector("#godpop_container");
const god2 = document.querySelector("#godpop_container1");
const god3 = document.querySelector("#godpop_container2");

const ond1 = document.querySelector("#ondpop_container");
const ond2 = document.querySelector("#ondpop_container1");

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

  // indsæt liv til 3
  liv = 3;
  // udskriv liv
  document.querySelector("#liv1").classList.remove("gray");
  document.querySelector("#liv2").classList.remove("gray");
  document.querySelector("#liv3").classList.remove("gray");

  // reset speed
  speed = 1;

  //start timer
  document.querySelector("#time_sprite").classList.add("time");

  // stopSpillet - man vinder eller taber alt efter point
  document.querySelector("#time_container").addEventListener("animationend", stopSpillet);

  //start flying animationer på god samt random delay og poisition
  god1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //lyt efter klik på god
  god1.addEventListener("mousedown", godClickHandler);
  //Lyt efter op_ned-animationer er kørt en gang
  god1.addEventListener("animationiteration", godReset);

  //start flying animationer på god samt random delay og poisition
  god2.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //lyt efter klik på god
  god2.addEventListener("mousedown", godClickHandler);
  //Lyt efter op_ned-animationer er kørt en gang
  god2.addEventListener("animationiteration", godReset);

  //start flying animationer på god samt random delay og poisition
  god3.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //lyt efter klik på god
  god3.addEventListener("mousedown", godClickHandler);
  //Lyt efter op_ned-animationer er kørt en gang
  god3.addEventListener("animationiteration", godReset);

  //start flying animationer på god samt random delay og poisition
  ond1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //lyt efter klik på ond
  ond1.addEventListener("mousedown", ondClickHandler);
  //Lyt efter op_ned-animationer er kørt en gang
  ond1.addEventListener("animationiteration", ondReset);

  //start flying animationer på god samt random delay og poisition
  ond1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //lyt efter klik på ond
  ond1.addEventListener("mousedown", ondClickHandler);
  //Lyt efter op_ned-animationer er kørt en gang
  ond1.addEventListener("animationiteration", ondReset);
}

function godClickHandler() {
  console.log("godClickHandler");
  //sætter alle god1-2-3 til this, både click og reset
  console.log(this);

  //frys flyv animation
  this.classList.add("frys");
  //start forsvind-animationer på god
  document.querySelector("#godpop_sprite").classList.add("forsvind");
  // Giv 1 point
  point++;
  // Udskriv point
  document.querySelector("#point_vis").textContent = "Point = " + point;

  // sætte speed på så jo flere point man får jo hurtigere går det
  if (point > 4) {
    speed = 3;
  } else if (point > 4) {
    speed = 2;
  }

  // Sluk for "klik"/"mousedown" så man ikke kan klikke flere gange
  this.removeEventListener("mousedown", godClickHandler);
  //forsvind-animation færdig
  this.addEventListener("animationend", godReset);
}
function godReset() {
  console.log("godReset");
  //fjern alle classes på god
  this.classList = "";
  document.querySelector("#godpop_sprite").classList = "";
  //force reflow --> gør så man kan køre en animation flere gange - For at kunne genstarte op_ned animationen, da vi fjener og tilføjer den i samme function
  this.offsetLeft;
  //start flying animationer på god samt random delay og poisition
  this.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  // gør så man kan klikke på god igen
  this.addEventListener("mousedown", godClickHandler);
}

function ondClickHandler() {
  console.log("ondClickHandler");
  //frys flyv animation
  ond1.classList.add("frys");
  //start forsvind-aniamtion på ond - fungere ikke
  document.querySelector("#ondpop_sprite").classList.add("drej");

  //Træk en fra liv og udskriv
  document.querySelector("#liv" + liv).classList.add("gray");
  liv--;

  // sætte speed på så jo flere point man får jo hurtigere går det
  if (point > 4) {
    speed = 3;
  } else if (point > 4) {
    speed = 2;
  }

  //undersøg om der er mindre end 0 - i parentesen skriver man hvad man undersøger - så i dette tilfælde hver gang man mister et liv skal der undersøges om der er flere liv tilbafe
  if (liv <= 0) {
    //hvis det er sandt
    console.log("ikke flere liv");
    stopSpillet();
  } else {
    //hvis det er falsk
    console.log("der er flere liv tilbage,faktisk er der " + liv + " tilbage"); // "+ liv +" viser hvor mange liv man har tilbage
  }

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
  ond1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  // gør så man kan klikke på god igen
  ond1.addEventListener("mousedown", ondClickHandler);
}

function stopSpillet() {
  console.log("stopSpillet");
  document.querySelector("#time_sprite").classList.remove("time");
  document.querySelector("#time_container").removeEventListener("animationend", stopSpillet);

  //fjern alle classes på god
  god1.classList = "";
  god1.firstElementChild.classList = "";

  //fjern alle eventListener
  god1.removeEventListener("animationiteration", godReset);
  god1.removeEventListener("mousedown", godClickHandler);
  god1.removeEventListener("animationend", godReset);

  //fjern alle classes på ond
  ond1.classList = "";
  ond1.firstElementChild.classList = "";

  //fjern alle eventListener
  ond1.removeEventListener("animationiteration", ondReset);
  ond1.removeEventListener("mousedown", ondClickHandler);
  ond1.removeEventListener("animationend", ondReset);

  if (liv <= 0) {
    gameover();
  } else if (point >= 10) {
    levelComplete();
  } else {
    gameover();
  }
}

function gameover() {
  console.log("gameover");
}
function levelComplete() {
  console.log("levelComplete");
}

// Random poisitioner
function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
