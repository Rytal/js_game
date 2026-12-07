import Pokemon from './pokemon.js';
import { addLog } from './logs.js';
import { createCounter } from './counter.js';
import { random } from './utils.js';
import { pokemons } from './pokemons.js';

const $control = document.getElementById('control');

function onDefeat({ name }) {
  $control.querySelectorAll('button').forEach(button => {
    button.disabled = true;
  });

  setTimeout(() => alert(`${name} проиграл!`), 100);
}

const pikachu = pokemons.find(({ name }) => name === 'Pikachu');
const charmander = pokemons.find(({ name }) => name === 'Charmander');

const player1 = new Pokemon({
  ...pikachu,
  selectors: 'player1',
  onDefeat,
});

const player2 = new Pokemon({
  ...charmander,
  selectors: 'player2',
  onDefeat,
});

function createAttackButtons() {
  player1.attacks.forEach(attack => {
    const button = document.createElement('button');

    button.classList.add('button');

    const { name, maxDamage, minDamage, maxCount } = attack;

    const counter = createCounter({
      label: name,
      button,
      limit: maxCount,
    });

    button.addEventListener('click', () => {
      const damage = random(maxDamage, minDamage);

      player2.changeHP(damage, damage =>
        addLog({
          firstPerson: player1,
          secondPerson: player2,
          damage,
        })
      );

      counter();
    });

    $control.appendChild(button);
  });
}

function init() {
  console.log('start game!');
  createAttackButtons();
}

init();
