export function createCounter({ label, button, limit = 5 }) {
  let count = 0;
  let left = limit;

  return function () {
    count++;
    left--;
    console.log(`Кількість натискань на кнопку ${label} - ${count}`);
    console.log(`Залишилось натискань на кнопку ${label} - ${left}`);

    if (left === 0) {
      button.disabled = true;
    }
  };
}