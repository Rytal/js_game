class Selectors {
  constructor(selectors) {
    this.elHP = document.getElementById(`health-${selectors}`);
    this.elProgressbarHP = document.getElementById(`progressbar-${selectors}`);
    this.elName = document.getElementById(`name-${selectors}`);
    this.elImg = document.querySelector(`.${selectors} .sprite`);
  }
}

export default class Pokemon extends Selectors {
  constructor({ name, hp = 100, img, selectors, onDefeat, attacks = [] }) {
    super(selectors);

    this.name = name;
    this.defaultHP = hp;
    this.damageHP = hp;
    this.onDefeat = onDefeat;
    this.attacks = attacks;

    this.img = img;

    this.elName.innerText = name;
    this.elImg.src = img;

    this.renderHP();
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
