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
  //Skjul andre skærme - tab og vinder skærm
  document.querySelector("#game_over").classList.add("skjul");
  document.querySelector("#level_complete").classList.add("skjul");
  //Vis start-skærm
  document.querySelector("#start").classList.remove("skjul");
  // Klik på start knap
  document.querySelector("#start_knap").addEventListener("click", startSpillet);
  //startSpillet(); // slettet nu pga. vi har lavet startskærm/knap
}

function startSpillet() {
  console.log("startSpillet");

  // Skjul alle skærme
  document.querySelector("#game_over").classList.add("skjul");
  document.querySelector("#level_complete").classList.add("skjul");
  document.querySelector("#start").classList.add("skjul");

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
  //Lyt efter flyv-animationer er kørt en gang
  god1.addEventListener("animationiteration", godReset);
  //lyt efter klik på god
  god1.addEventListener("mousedown", godClickHandler);

  //start flying animationer på god samt random delay og poisition
  god2.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //Lyt efter flyv-animationer er kørt en gang
  god2.addEventListener("animationiteration", godReset);
  //lyt efter klik på god
  god2.addEventListener("mousedown", godClickHandler);

  //start flying animationer på god samt random delay og poisition
  god3.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //Lyt efter flyv-animationer er kørt en gang
  god3.addEventListener("animationiteration", godReset);
  //lyt efter klik på god
  god3.addEventListener("mousedown", godClickHandler);

  //start flying animationer på god samt random delay og poisition
  ond1.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //Lyt efter flyv-animationer er kørt en gang
  ond1.addEventListener("animationiteration", ondReset);
  //lyt efter klik på ond
  ond1.addEventListener("mousedown", ondClickHandler);

  //start flying animationer på god samt random delay og poisition
  ond2.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  //Lyt efter flyv-animationer er kørt en gang
  ond2.addEventListener("animationiteration", ondReset);
  //lyt efter klik på ond
  ond2.addEventListener("mousedown", ondClickHandler);
}

function godClickHandler() {
  console.log("godClickHandler");
  //sætter alle god1-2-3 til this, både click og reset
  console.log(this);

  //frys flyv-animation
  this.classList.add("frys");
  //start forsvind-animationer på god sprite (firstElementChild er sprite elementet)
  //document.querySelector("#godpop_sprite").classList.add("forsvind"); - denner udkommenteret for at vise hvordan den så ud før
  this.firstElementChild.classList.add("forsvind");

  //tæller en op på point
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

  //lydeffekt på god
  if (Math.random() < 0.5) {
    //spil den ene lyd
    document.querySelector("#sound_god1").play();
  } else {
    //spil den anden lyd
    document.querySelector("#sound_god2").play();
  }
}
function godReset() {
  console.log("godReset");
  //fjern alle classes på god
  this.classList = "";
  this.firstElementChild.classList = "";

  //force reflow --> gør så man kan køre en animation flere gange - For at kunne genstarte op_ned animationen, da vi fjener og tilføjer den i samme function
  this.offsetLeft;

  //start flyv-animationer på god samt random delay og poisition
  this.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);

  // gør så man kan klikke på god igen
  this.addEventListener("mousedown", godClickHandler);
}

function ondClickHandler() {
  console.log("ondClickHandler");

  //sætter alle god1-2-3 til this, både click og reset
  console.log(this);

  //frys flyv-animation
  this.classList.add("frys");

  //start forsvind-aniamtion på ond_sprite - (firstElementChild er sprite elementet)
  this.firstElementChild.classList.add("drej");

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
  this.addEventListener("animationend", ondReset);
  // Sluk for "klik"/"mousedown" så man ikke kan klikke flere gange
  this.removeEventListener("mousedown", ondClickHandler);

  //lydeffekt på god
  if (Math.random() < 0.5) {
    //spil den ene lyd
    document.querySelector("#sound_ond1").play();
  } else {
    //spil den anden lyd
    document.querySelector("#sound_ond2").play();
  }
}

function ondReset() {
  console.log("ondReset");

  //fjern alle classes på ond
  this.classList = "";
  this.firstElementChild.classList = "";

  //force reflow --> gør så man kan køre en animation flere gange, da vi fjener og tilføjer den i samme function
  this.offsetLeft;

  //start flying animationer på god samt random delay og poisition
  this.classList.add("flyv", "pos" + nyRand(6), "delay" + nyRand(4), "speed" + speed);
  // gør så man kan klikke på god igen
  this.addEventListener("mousedown", ondClickHandler);
}

function stopSpillet() {
  console.log("stopSpillet");
  //resetter timer
  document.querySelector("#time_sprite").classList.remove("time");
  document.querySelector("#time_container").removeEventListener("animationend", stopSpillet);

  //fjern alle classes på god_container og god_sprite
  god1.classList = "";
  god1.firstElementChild.classList = "";
  //fjern alle eventListener
  god1.removeEventListener("animationiteration", godReset);
  god1.removeEventListener("mousedown", godClickHandler);
  god1.removeEventListener("animationend", godReset);

  //fjern alle classes på god_container og god_sprite og fjerner alle eventListener
  god2.classList = "";
  god2.firstElementChild.classList = "";
  god2.removeEventListener("animationiteration", godReset);
  god2.removeEventListener("mousedown", godClickHandler);
  god2.removeEventListener("animationend", godReset);

  //fjern alle classes på god_container og god_sprite og fjerner alle eventListener
  god3.classList = "";
  god3.firstElementChild.classList = "";
  god3.removeEventListener("animationiteration", godReset);
  god3.removeEventListener("mousedown", godClickHandler);
  god3.removeEventListener("animationend", godReset);

  //fjern alle classes på ond_container og ond_sprite
  ond1.classList = "";
  ond1.firstElementChild.classList = "";
  //fjern alle eventListener
  ond1.removeEventListener("animationiteration", ondReset);
  ond1.removeEventListener("mousedown", ondClickHandler);
  ond1.removeEventListener("animationend", ondReset);

  //fjern alle classes på ond_container og ond_sprite (firstElementChild) og fjerner alle classes på ond
  ond2.classList = "";
  ond2.firstElementChild.classList = "";
  ond2.removeEventListener("animationiteration", ondReset);
  ond2.removeEventListener("mousedown", ondClickHandler);
  ond2.removeEventListener("animationend", ondReset);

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
  // Vis game_over skærm
  document.querySelector("#game_over").classList.remove("skjul");

  //sæt lyd på til slut
  //  document.querySelector("#sound_end").play();

  //denne del er udkommenteret da jeg skriver det på min slutskræm, dog skal det nok ændres...
  // en besked til brugeren - hvis man mister alle sine (liv er 0) liv så kommer der en besked frem og hvis man bare ikke når at få nok point, så kommer der en anden tekst
  //ved at benutte math random kan bman lave svaret forskelligt - f,.eks ved level complete - det vil man så skrive is tedet fpr liv
  if (liv <= 0) {
    document.querySelector("#game_over_loser").textContent = "Du tabte, du har ikke flere liv!";
  } else {
    document.querySelector("#game_over_loser").textContent = "Du tabte, du fik kun " + point + " point";
  }

  // Klik på genstart1
  document.querySelector("#genstart1").addEventListener("click", startSpillet);
}
function levelComplete() {
  console.log("levelComplete");
  // Vis level_complete skærm
  document.querySelector("#level_complete").classList.remove("skjul");
  // Klik på genstart2
  document.querySelector("#genstart2").addEventListener("click", startSpillet);
}

// Random poisitioner
function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
