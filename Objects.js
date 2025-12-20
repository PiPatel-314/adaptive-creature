/* -----------Abilities----------*/
var abilities = [
  {
    id: "acidSpray",
    name: "Acid Spray",
    cost: 5,              // total blood required to charge
    cooldown: 1,          // seconds of cooldown after firing
    sliderId: "spray-auto", // id of the linked range input
    sliderElem: null,     // assigned later
    progress: 0,          // how much blood invested so far
    progressDisplay: sprayValue,
    autoDisplay: sprayCount,
    abilityDiv: sprayDiv,
    cooldownTimer: 0,
    cooldownAsk: false,
    active: false,
	unlocked: false,
	slotted: false,
    effect: () => {
if (combatEngaged == true) {
damageEnemy(activeEnemy,(1 * sprayAttackMult))
}
    }
  },
  {
    id: "exploration",
    name: "Exploration",
    cost: 2,
    cooldown: 2,
    sliderId: "explore-auto",
    sliderElem: null,
    progress: 0,
	progressDisplay: exploreValue,
	autoDisplay: exploreCount,
	abilityDiv: exploreDiv,
    cooldownTimer: 0,
    active: false,
	unlocked: false,
	slotted: false,
    effect: () => {
      randomNumber = Math.random() * 100
      if (randomNumber <= 50) {
battleStart()
} else {
loot(areaExplored,place)
}
areaExplored += 1
mapUpdate()
    }


  },
{
id: "critical",
name: "Critical",
cost: 3,
cooldown: 1,
sliderId: "crit-auto",
sliderElem: null,
progress: 0,
progressDisplay: critValue,
autoDisplay: critCount,
abilityDiv: critDiv,
cooldownTimer: 0,
active: false,
unlocked: false,
slotted: false,
effect: () => {

}
},

{
id: "basicHeal",
name: "Recover",
cost: 5,
cooldown: 3,
sliderId: "heal-auto",
sliderElem: null,
progress: 0,
progressDisplay: healValue,
autoDisplay: healCount,
abilityDiv: healDiv,
cooldownTimer: 0,
active: false,
unlocked: false,
slotted: false,
effect: () => {
healPlayer(2)
},
}
];

var panelIds = {
  main: 'panel-main',
  abilities: 'panel-abilities',
  combat: 'panel-combat',
  story: 'panel-story',
  body: 'panel-body'
};

var abilityIdMap = {
  spray: "acidSpray",
  explore: "exploration",
  crit: "critical",
  heal: "basicHeal"  
};


/*-----------Monsters------------*/
//Note to self this is a terrible idea
var monsterArr = [{
id: "rat",
name: "Rat",
maxHealth: 5,
health: 5,
cooldown: 2,
cooldownAsk: false,
progress: 0,
cooldownTimer: 0,
rate: 0.5,
cost: 3,
attack: 2,
healthDisplay: monsterHealthLabel,
attackDisplay: monsterAttack,
nameDisplay: monsterName,
reward: 1,
}]
//Note to self if you thought the last idea was bad you ain't seen nothing yet
var eventInfo = [{
id: "hexEye",
info: "You find the mangled corpse of a creature. Most of it is destroyed but its eyes are pristine",
home: 1,
title: "Unseen eyes",
opt1: "Take what's left",
opt2: "Study the eyes",
chance: 50,
opt1Function: () => {tissue += 5
alert("Nothing else remains")
notificationWindow.style.display = 'none'
tickMs = 100
timerInterval = setInterval(updateTimer, tickMs);
},
opt2Function: () => {
eyeHexagonalUnlock.style.display = 'block'
alert("You study the unique design of the eye. Perhaps this will be of use.")
notificationWindow.style.display = 'none'
  timerInterval = setInterval(updateTimer, tickMs);

}},{
id: "vent",
info: "A break in the smooth walls reveals a small vent. All attemps to break the vent prove futile.",
title: "Glimmer of light",
home: [1],
opt1: "Look for a tool.",
opt2: "Find another way",
chance: 0,
condition: (mapEnd == true),
opt1Function: () => {place = 2
alert("You begin scouring the walls for a useful tool.")
timerInterval = setInterval(updateTimer, tickMs);
},
opt2Function: () => {place = 3
alert("Perhaps there is another way?")
timerInterval = setInterval(updateTimer, tickMs);
},
},
{
id: "alive",
info: "You find another rat in your path. It is facing away from you.",
title: "Hidden in shadows",
home: [1,2],
opt1: "Strike it",
opt2: "Follow it",
chance: 10,
condition: (mapEnd != true),
opt1Function: () => {
alert("It stands no chance against you. A suitable feast indeed.")
tissue += 2
timerInterval = setInterval(updateTimer, tickMs);
},
opt2Function: () => {
alert("The rat weaves through the dark lab with practiced precsion. Guiding you much faster than if you went alone.")
for (let i = 0; i < 4; i++){
mapUpdate()
if (place == 2 && mapEnd == true) {
loot(areaExplored,0)
}

}
timerInterval = setInterval(updateTimer, tickMs);
}
}, {
id: "tunnel",
info: "you find a small crack in one of the walls",
title: "Glimmer of light",
home: [0],
opt1: "Sqeeze through",
opt2: "Why leave?",
chance: 0,
opt1Function: () => {
story(0)
},
opt2Function: () => {
story(1)
}
}];
var storyArr = [{
text: "You sqeeze through the tunnel the sound of grinding gears and steam fill your ears. You have entered THE ENGINE";
function: () => {
place = 4
};
},{text: "These walls are large enough with plenty of vermin to satisfy your needs. Why move if the food can come to you.";
function: () => {
place = -1
sporeUnlock()
}
 }]