import Player from './Player';
import Bow from '../weapons/Bow';

export default class Archer extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 35;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';
    this.weapon = new Bow();
  }

  getDamage(distance) {
    if (distance > this.weapon.range) {
      return 0;
    }

    const weaponDamage = this.weapon.getDamage();
    return (this.attack + weaponDamage) * this.getLuck() * distance / this.weapon.range;
  }

  moveToEnemy(enemy) {
    // урон лучника растёт с расстоянием, поэтому он подходит только на дальность выстрела
    const distance = Math.abs(enemy.position - this.position);
    if (distance > this.weapon.range) {
      super.moveToEnemy(enemy);
    }
  }
}
