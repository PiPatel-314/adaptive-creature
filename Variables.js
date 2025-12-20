
/* --- Game state --- */
var remainingTime = 0;        // authoritative timer (seconds)
var tickMs = 100;             // tick every 100ms
var decayPerTick = tickMs/1000; // seconds lost per tick
var prestigeCheck = 0
var timeBefore = 0

var Startblood = 10;          // base starting blood for a run
var bloodBonus = 0;           // added by heals during run (persistent for run)
var bloodGainMult = 1;
var will = 0;                 // displayed will you spend/use
var trueWill = 0;             // will accumulated for converting to hope on death
var hope = 0;                 // currency between runs

var unBlood = 0

var willMultiply = 1;         // will gain multiplier
var timerInterval = null;
var dead = true;              // start as not running until start/revive
var diedOnce = false;
var hopeOnce = false;

/* --- Upgrade costs/scale --- */
var willGainCost = 0.1;       // cost in hope for next will-gain upgrade
var willGainScale = 2;       // multiplicative scale after purchase

var bloodGainCost = 1;        // cost in hope for starting blood upgrade
var bloodGainScale = 3;     // scale multiplier after purchase

var willBloodCost = 1;        // will cost to use willBlood heal
var willBloodScale = 0.1;     // increase to willBloodCost after each use

var bloodDrainCost = 10;
var bloodDrainScale = 1.5

var bloodMultCost = 20
var bloodMultScale = 1.75

var willGainLevel = 0
var bloodGainLevel = 0
var bloodDrainLevel = 0
var bloodMultLevel = 0
var startingBloodLevel = 0
var willBloodLevel = 0
var bloodProductLevel = 0
var thoughtBloodProductLevel = 0
var thoughtBloodMult = 1

var hopeMultiplier = 1
var timeMult = 1

var bloodProduct = 0
var bloodProductScale = 1.3
var bloodProductCost = 10
var willShow = false
var prestigeTriggered = false
var evolved = false

var mutagen = 0
var thinkLoss = 0
var thinking = false
var thought = 0
var bloodTotal = 0
var bloodLabelChange = false
var randomNumber = 0
var abilityTriggerable = false
var cooldownTime = 0

var exploreAutomated = false
var sprayTime = 0
var abilityCooldown = 0
var combatEngaged = false
var activeEnemy = 0
var combatShown = false


var heartSize = 1
var heartBloodMult = 1
var realBloodTotal = 0
var areaExplored = 0
var tissue = 0
var dna = 0

var sprayAttackMult = 1
var spraySpeedMult = 1
var sprayCooldownMult = 1

var mapDown = 0
var mapRight = 0

var mapRemaining = 30

var draggingDown = 0 
var draggingRight = 0
var draggedObject = ""
var draggedWhere = ""

var slotOneHold = ""
var slotTwoHold = ""

var notifButtonFunction1 = ""
var notifButtonFunction2 = ""
var mapEnd = false
var place = 1
var map = 0

