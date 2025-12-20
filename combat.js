function abilityTrigger() {
  if (dead) return;

  for (var ability of abilities) {
    // Ensure slider exists
    if (!ability.sliderElem) continue;
    var rate = parseFloat(ability.sliderElem.value) || 0;

    // If ability is on cooldown -> decrement timer and update display, then skip charging
    if (ability.cooldownTimer > 0) {
      ability.cooldownTimer -= (tickMs / 1000) * sprayCooldownMult
      if (ability.cooldownTimer <= 0) {
        ability.cooldownTimer = 0;
        ability.cooldownAsk = false;
      } else {
        ability.cooldownAsk = true;
        ability.progressDisplay.textContent = `${ability.name} cooldown: ${ability.cooldownTimer.toFixed(1)}s`;
      }
      if (ability.progressDisplay) {
        ability.progressDisplay.textContent = `Cooldown: ${ability.cooldownTimer.toFixed(1)}s`;
        if (ability.autoDisplay) ability.autoDisplay.textContent = `Blood automation: ${rate.toFixed(2)}/s`;
      }
      continue; // don't charge while cooling down
    }

    // If slider is zero/inactive, show current progress but do not drain
    if (rate <= 0) {
      ability.active = false;
      if (ability.progressDisplay) {
        ability.progressDisplay.textContent = `${ability.progress.toFixed(2)}/${ability.cost.toFixed(2)}`;
        if (ability.autoDisplay) ability.autoDisplay.textContent = `Blood automation: ${rate.toFixed(2)}/s`;
      }
      continue;
    }

    // Active and not on cooldown: drain blood and charge ability
    ability.active = true;
    var drain = rate * (tickMs / 1000);
	var oxygenDrain = Math.min(remainingTime, drain);
    if (oxygenDrain > 0) {
      remainingTime -= oxygenDrain;
	unBlood += oxygenDrain;
      ability.progress += (oxygenDrain * spraySpeedMult);
    }

    // Fired
    if (ability.progress >= ability.cost) {
      ability.effect();
      ability.progress = 0;
      ability.cooldownTimer = ability.cooldown;
      if (ability.progressDisplay) ability.progressDisplay.textContent = `Cooldown: ${ability.cooldownTimer.toFixed(1)}s`;
    } else {
      if (ability.progressDisplay) ability.progressDisplay.textContent = `${ability.progress.toFixed(2)}/${ability.cost.toFixed(02)}`;
    }

    if (ability.autoDisplay) ability.autoDisplay.textContent = `Blood automation: ${rate.toFixed(2)}/s`;
  }

 if (combatShown) updateCombatUI()
}

function monsterAbility() {
if (!combatEngaged) return;
var dt = tickMs / 1000;

  monsterArr.forEach(monster => {
    var drain = monster.rate * dt;
	if (monster.cooldownTimer > 0) {
      monster.cooldownTimer -= dt;
      if (monster.cooldownTimer <= 0) {
        monster.cooldownTimer = 0;
	monster.cooldownAsk = false
      }
else {
monster.cooldownAsk = true 
};
if (monster.attackDisplay) {
if (monster.cooldownAsk == true) { 
monster.attackDisplay.textContent = `Cooldown: ${monster.cooldownTimer.toFixed(02)} seconds left`
}
else {
monster.attackDisplay.textContent = `${monster.progress.toFixed(1)}/${monster.cost.toFixed(02)}`
}
}
return
}


    monster.progress += drain;

    if (monster.progress >= monster.cost) {
      monster.progress = 0;
      remainingTime -= monster.attack;
      bloodTotal -= monster.attack;
	monster.cooldownTimer = monster.cooldown
	monster.cooldownAsk = true
if (monster.attackDisplay) monster.attackDisplay.textContent = `Cooldown: ${monster.cooldownTimer.toFixed(1)}s`;
      return;
    }

    // Update progress display while charging
    if (monster.attackDisplay) {
      monster.attackDisplay.textContent = `${monster.progress.toFixed(2)}/${monster.cost.toFixed(02)}`;
    
    }
	 if (combatShown) updateCombatUI()
  });
}

function damageEnemy(monsterNumber,playerDamage) {
var monsterObject = monsterArr[monsterNumber]
monsterObject.health -= playerDamage
monsterObject.healthDisplay.textContent = `${monsterObject.name}: ${monsterObject.health}/${monsterObject.maxHealth}`
if (monsterObject.health <= 0) {
   playerWin(monsterObject)
}
}
function playerWin(monsterObject) {
storyText.textContent = `The ${monsterObject.name} crumples to the floor. You get ${monsterObject.reward} tissue.`
tissue += 1
tissueCounter.textContent =  `${tissue} Tissue`
combatEngaged = false
combatDiv.style.display = 'none'
}

function battleStart() {
monsterSelect()
var monsterObject = monsterArr[activeEnemy]
monsterArr[activeEnemy].health = monsterArr[activeEnemy].maxHealth
storyText.textContent = `a ${monsterObject.name} aproaches`
combatEngaged = true
combatDiv.style.display = 'inline-block'
}

function monsterSelect() {
activeEnemy = 0
}
function healPlayer(healing) {
unBlood += healing
bloodTotal += healing
if (bloodTotal >= realBloodTotal) {
bloodTotal = realBloodTotal
}
}
function sporeUnlockButton() {
classTabButton.style.display = 'block'
}
