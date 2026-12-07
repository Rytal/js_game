export function createCounter({ label, button, limit = 5 }) {
  let count = 0;
  let left = limit;

  button.innerText = `${label} (${left})`;

  return function () {
    count++;
    left--;

    button.innerText = `${label} (${left})`;

    console.log(`Кількість натискань на кнопку ${label} - ${count}`);
    console.log(`Залишилось натискань на кнопку ${label} - ${left}`);

    if (left === 0) {
      button.disabled = true;
    }
  };
}