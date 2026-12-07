export function createCounter({ label, button, limit = 5 }) {
  let count = 0;
  let left = limit;

  button.innerText = `${label} (${left})`;

  return function () {
    count++;
    left--;

    button.innerText = `${label} (${left})`;

    console.log(`Количество нажатий на кнопку ${label} - ${count}`);
    console.log(`Осталось нажатий на кнопку ${label} - ${left}`);

    if (left === 0) {
      button.disabled = true;
    }
  };
}