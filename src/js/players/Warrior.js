import Player from './Player';
import Sword from '../weapons/Sword';

export default class Warrior extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 120;
    this.initLife = 120;
    this.speed = 2;
    this.attack = 10;
    this.description = 'Воин';
    this.weapon = new Sword();
  }

  takeDamage(damage) {
    const isLowLife = this.life < this.initLife / 2;
    if (isLowLife && this.magic > 0 && this.getLuck() > 0.8) {
      if (damage <= this.magic) {
        this.magic -= damage;
      } else {
        // маны не хватило, остаток урона уходит в здоровье
        super.takeDamage(damage - this.magic);
        this.magic = 0;
      }
      return;
    }

    super.takeDamage(damage);
  }
}
