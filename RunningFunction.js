/* ---------- Utility ---------- */
function resetGame() {
  localStorage.removeItem('gameSave');
  location.reload();
}
function loadGame() {
  var saved = JSON.parse(localStorage.getItem('gameSave'));
  if (!saved) return;

  hope = saved.hope ?? hope;
  Startblood = saved.Startblood ?? Startblood;
  bloodGainMult = saved.bloodGainMult ?? bloodGainMult;
  willMultiply = saved.willMultiply ?? willMultiply;
  willShow = saved.willShow ?? willShow;
  willGainLevel = saved.willGainLevel ?? willGainLevel;
  bloodGainLevel = saved.bloodGainLevel ?? bloodGainLevel;
  bloodDrainLevel = saved.bloodDrainLevel ?? bloodDrainLevel;
  bloodMultLevel = saved.bloodMultLevel ?? bloodMultLevel;
  startingBloodLevel = saved.startingBloodLevel ?? startingBloodLevel;
  willBloodLevel = saved.willBloodLevel ?? willBloodLevel;
  bloodProductLevel = saved.bloodProductLevel ?? bloodProductLevel;
  mutagen = saved.mutagen ?? mutagen;
  dna = saved.dna ?? dna;
  tissue = saved.tissue ?? tissue;
}
function updateDisplays(){
	if (bloodLabelChange == false){
  bloodValue.textContent = (remainingTime > 0 && !dead) ? `Blood: ${remainingTime.toFixed(2)}` : dead ? "Blood: (dead)" : `Blood: ${remainingTime.toFixed(2)}`;
} else {
bloodValue.textContent = (remainingTime > 0 && !dead) ? `Oxygenated Blood: ${remainingTime.toFixed(2)}` : dead ? "Oxygenated Blood: (dead)" : `Oxygenated Blood: ${remainingTime.toFixed(2)}`
}
  willText.textContent = `Will: ${will.toFixed(2)}`;
  hopeValue.textContent = `Hope: ${hope.toFixed(2)}`;
  willBlood.textContent = `Restores blood: ${willBloodCost} Will`
	thoughtLabel.textContent = `Thoughts: ${thought.toFixed(2)}`
	unBloodValue.textContent = `Unoxygenated Blood: ${unBlood.toFixed(2)}`
	bloodTotalLabel.textContent = `Blood total: ${bloodTotal}` 
        combatTotalBlood.textContent = bloodTotalLabel.textContent
 	combatOxyBlood.textContent = bloodValue.textContent
	dnaDisplay.textContent = `Dna: ${dna}`
saveGame()
}

function saveGame() {
  var saveData = {
    hope,
    Startblood,
    bloodGainMult,
    willMultiply,
    willShow,
    willGainLevel,
    bloodGainLevel,
    bloodDrainLevel,
    bloodMultLevel,
    startingBloodLevel,
    willBloodLevel,
    bloodProductLevel,
	mutagen,
	dna,
	tissue,
  };

  localStorage.setItem('gameSave', JSON.stringify(saveData));
}

/* ---------- Timer / run control ---------- */
function startRun(){
  // initialize run values
  dead = false;
  Startblood *= heartSize
  remainingTime = (Startblood + 0); // fresh start; bloodBonus starts at 0
  bloodBonus = 0;
  will = 0;
  trueWill = 0;
  bloodTotal = Startblood * heartSize
  realBloodTotal = bloodTotal
  storyText.textContent = "You're bleeding out";
  clearInterval(timerInterval);
  timerInterval = setInterval(updateTimer, tickMs);
  Startblood /= heartSize
  updateDisplays();
}
function stopTimer() {

}
function updateTimer(){
  if (dead) return;
  // decrement authoritative remainingTime
	timeBefore = remainingTime
  remainingTime = remainingTime - (decayPerTick * timeMult) + ((bloodProduct * thoughtBloodMult) * heartBloodMult);

if (thinking) {
remainingTime -= thinkLoss * (tickMs/1000);
thought = parseFloat((thought + 0.5 * (tickMs/1000)).toFixed(2));
thoughtLabel.textContent = `Thoughts: ${thought.toFixed(2)}`
}
unBlood += (decayPerTick * timeMult) - ((thoughtBloodMult * bloodProduct) * heartBloodMult) + thinkLoss * (tickMs/1000)
bloodTotal = Math.round(remainingTime + unBlood, 0)


abilityTrigger()
if (combatEngaged == true) {
monsterAbility()
}

  // clamp so it doesn't go wildly negative for display purposes
  if (remainingTime <= 0) {
    remainingTime = 0;
    handleDeath();
  } else if (remainingTime > bloodTotal && evolved == false) {
	evolved = true
	prestigeTrigger()	
} 

if (remainingTime > bloodTotal) {
remainingTime = bloodTotal
unBlood = 0
}
updateDisplays()
}

function handleDeath(){
  if (dead) return;
  dead = true;
  clearInterval(timerInterval);
  // award hope equal to trueWill (what you actually generated during run)
  hope = parseFloat(((hope + trueWill) * hopeMultiplier).toFixed(2));
  storyText.textContent = diedOnce ? "You are getting better... You're still dying but improving." : "You died but that's okay this time you can try again. You're second chance gives you HOPE.";
  diedOnce = true;
  hopeOnce = true;
  // reset run-specific values
  thought = 0
  hopeMultiplier = 1
  will = 0;
  trueWill = 0;
  unBlood = 0
  willBloodCost = 1
if (willShow == true) {
  hopeMult.style.display = "inline-block"
saveGame()
}
	bloodProductCost = 10
bloodproduce.textContent = `Produce blood: ${bloodProductCost} Will`
combatEngaged = false
combatDiv.style.display = 'none'
	progressCheck()
  updateDisplays();
  
}

function progressCheck () {
if (areaExplored >= 1 && progressMade == 0) {
dna = 0
progressMade += 1
}
if (areaExplored == 0) {
}
}

function prestigeTrigger() {
if (prestigeTriggered) return;
  prestigeTriggered = true
storyText.textContent = 'The bleeding stops but you are still weak you must.'
for (var i = 0; i < firstScreen.length; i++) {
    firstScreen[i].style.display = 'none';
}
evolveBtn.style.display = 'inline-block'
prestigeDiv.style.display = 'inline-block'
prestigeGrade.style.display = 'none'
brainDiv.style.display = 'none'
}

function mapMaker() {
const newTable = document.createElement("table")
const newTableBody = document.createElement('tbody')
for (let i = 0;i < 4; i++) {
const row = document.createElement('tr')
newTableBody.appendChild(row)
	for (let j = 0; j < 4; j++){
	const cell = document.createElement('td')
		cell.id = `${i}-${j}`
	const cellText = document.createTextNode('ahh')
	cell.appendChild(cellText)
	row.appendChild(cell)
}
}
newTable.appendChild(newTableBody)
mapDiv.appendChild(newTable)
map = newTable
}

function loot(areaMult,location) {
areaMult = (areaMult / 100) + 1
for (let i = 0; i < eventInfo.length - 1; i++) {
let currentEventObject = eventInfo[i]
randomNumber = (Math.random() * 100) * areaMult
if (randomNumber >= currentEventObject.chance && (currentEventObject.condition ?? true) && (currentEventObject.home.includes(location) ?? true)) {
optionAlert(currentEventObject.info,currentEventObject.opt1,currentEventObject.opt2,currentEventObject.title,currentEventObject.opt1Function,currentEventObject.opt2Function)
}
}
}
function optionAlert(infoStr,opt1Str,opt2Str,titleStr,function1,function2){
notifTitle.textContent = titleStr
notifText.textContent = infoStr
notifOpt1.textContent = opt1Str
notifOpt2.textContent = opt2Str
console.log(`${opt2Str}hahahha`)
notificationWindow.style.display = 'block'
notifOpt1.addEventListener('click',function1)
notifOpt2.addEventListener('click',function2)
clearInterval(timerInterval);
}
function story(page) {
singleWindow.style.display = 'block'
singleWindowText.textContent = storyArr[page].text
singleWindowConfirm.addEventListener(storyArr[page].function)
}
function mapUpdate() {
const evilCell = document.getElementById(`${mapDown}-${mapRight}`)
evilCell.textContent = 'done'
mapRight += 1
if (mapRight == 4) {
mapRight = 0
mapDown += 1
if (mapDown == 5) {
mapRight = 0
mapDown = 0
map.remove()
map += 1
mapEnd = true
loot(5,1)
mapMaker()
} else {
mapEnd = false
}
} 

}

function updateCombatUI() {
  monsterArr.forEach(monster => {
    if (monster.nameDisplay) monster.nameDisplay.textContent = monster.name;
    if (monster.healthDisplay) monster.healthDisplay.textContent = `${monster.health}/${monster.maxHealth}`;
    if (monster.attackDisplay) {
      if (monster.cooldownTimer > 0) monster.attackDisplay.textContent = `Cooldown: ${monster.cooldownTimer.toFixed(1)}s`;
      else monster.attackDisplay.textContent = `${monster.progress.toFixed(2)}/${monster.cost.toFixed(02)}`;
    }
  });
}

/* ---------- Initialization ---------- */

function initAbilities() {
  // link slider elements once DOM is ready
  for (var ability of abilities) {
    if (ability.sliderId) {
      ability.sliderElem = document.getElementById(ability.sliderId);
      if (ability.sliderElem) {
        ability.sliderElem.addEventListener("input", () => {
          ability.active = parseFloat(ability.sliderElem.value) > 0;
        });
      }
    }
  }
}
// optional per-panel onShow hooks
var onShow = {
  combat: () => {
    // refresh combat UI when user opens combat tab
    combatDiv.style.display = 'inline-block'; // if you still control visibility via this
    // force immediate UI update for monster stats
    monsterArr.forEach(m => {
      if (m.nameDisplay) m.nameDisplay.textContent = m.name;
      if (m.healthDisplay) m.healthDisplay.textContent = `${m.health}/${m.maxHealth}`;
      if (m.attackDisplay) m.attackDisplay.textContent = `${m.progress.toFixed(02)}/${m.cost.toFixed(02)}`;
    });
  },
  abilities: () => {
    // refresh ability displays if you want
    abilities.forEach(a => {
      if (a.progressDisplay) a.progressDisplay.textContent = `${a.progress.toFixed(02)}/${a.cost.toFixed(02)}`;
      if (a.autoDisplay && a.sliderElem) a.autoDisplay.textContent = `Blood automation: ${parseFloat(a.sliderElem.value).toFixed(02)}/s`;
    });
  }
};

function showTab(name) {
  // hide all panels
  Object.values(panelIds).forEach(id => {
    var el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });

  // remove active class from all tab buttons
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

  // show requested panel (and make any ancestor tab-panel visible)
  var panel = document.getElementById(panelIds[name]);
  if (panel) {
    panel.style.display = 'block';

    // ensure any ancestor tab-panel containers are also shown (fixes accidental nesting)
   
  }

  // mark button active
  var btn = document.querySelector(`.tab-btn[data-tab="${name}"]`);
  if (btn) btn.classList.add('active');

  // run optional refresh callback
  if (onShow[name]) onShow[name]();

  if (name === "combat") {
  updateCombatUI();
  combatShown = true;

 if (abilityTriggerable === true) {
  abilityDiv.style.display = 'inline-block';

  // Hide all by default
  for (const ability of abilities) {
    if (ability.abilityDiv) ability.abilityDiv.style.display = 'none';
  }

  // Show any slotted + unlocked abilities
  for (const ability of abilities) {

    if (ability.slotted && ability.unlocked && ability.abilityDiv) {
      ability.abilityDiv.style.display = 'inline-block';
    }
  }
}
  if (combatEngaged == false) {
    combatDiv.style.display = 'none';
  }
} else {
  combatShown = false;
}

}




// wire tab buttons
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
console.log("Story tab clicked:", btn.dataset.tab);
showTab(btn.dataset.tab)});
});

// optionally show the default tab
showTab('main');



initAbilities()
// Make sure displays show initial values and the run is not active until user starts

setInterval(saveGame, 5000)
// loadGame()
updateDisplays();
// (optionally auto-start)
startRun();
evolved = true
prestigeTrigger();
dna = 3
loot(5,place)