export default class Pokemon {
  constructor({ name, hp = 100, selectors, onDefeat }) {
    this.name = name;
    this.defaultHP = hp;
    this.damageHP = hp;
    this.elHP = document.getElementById(`health-${selectors}`);
    this.elProgressbarHP = document.getElementById(`progressbar-${selectors}`);
    this.onDefeat = onDefeat;
  }

  renderHP() {
    this.renderHPlife();
    this.renderProgressbarHP();
  }

  renderHPlife() {
    const { elHP, damageHP, defaultHP } = this;
    elHP.innerText = `${damageHP} / ${defaultHP}`;
  }

  renderProgressbarHP() {
    const { elProgressbarHP, damageHP, defaultHP } = this;
    elProgressbarHP.style.width = `${(damageHP / defaultHP) * 100}%`;
  }

  changeHP(count, cb) {
    const lost = Math.min(count, this.damageHP);

    this.damageHP -= lost;
    this.renderHP();
    cb?.(lost);

    if (this.damageHP === 0) {
      this.onDefeat?.(this);
    }
  }
}