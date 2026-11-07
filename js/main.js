import Pokemon from './pokemon.js';
import { addLog } from './logs.js';
import { createCounter } from './counter.js';
import { random } from './utils.js';

const [$btn, $btn2] = ['btn-kick', 'btn-kick2'].map(id => document.getElementById(id));

function onDefeat({ name }) {
  [$btn, $btn2].forEach(button => (button.disabled = true));
  setTimeout(() => alert(`${name} програв!`), 100);
}

const character = new Pokemon({ name: 'Pikachu', selectors: 'character', onDefeat });
const enemy = new Pokemon({ name: 'Charmander', selectors: 'enemy', onDefeat });

const counter = createCounter({ label: 'Thunder Jolt', button: $btn });
const counter2 = createCounter({ label: 'Flame Tail', button: $btn2 });

function attack({ damageForCharacter, damageForEnemy }) {
  character.changeHP(damageForCharacter, damage =>
    addLog({ firstPerson: character, secondPerson: enemy, damage }));
  enemy.changeHP(damageForEnemy, damage =>
    addLog({ firstPerson: enemy, secondPerson: character, damage }));
}

$btn.addEventListener('click', () => {
  console.log('kick');
  attack({ damageForCharacter: random(20), damageForEnemy: random(20) });
  counter();
});

$btn2.addEventListener('click', () => {
  console.log('kick2');
  attack({ damageForCharacter: 10, damageForEnemy: 10 });
  counter2();
});

function init() {
  console.log('start game!');
  character.renderHP();
  enemy.renderHP();
}

init();