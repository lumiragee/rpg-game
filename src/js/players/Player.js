import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';

export default class Player {
  constructor(position, name) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;

    this.description = 'Игрок';
    this.weapon = new Arm();
    this.position = position;
    this.name = name;
  }

  getLuck() {
    const randomNumber = Math.random() * 100;
    return (randomNumber + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range) {
      return 0;
    }

    const weaponDamage = this.weapon.getDamage();
    return (this.attack + weaponDamage) * this.getLuck() / distance;
  }

  takeDamage(damage) {
    this.life -= damage;
    if (this.life < 0) {
      this.life = 0;
    }
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    const step = Math.min(Math.abs(distance), this.speed);
    this.position -= step;
  }

  moveRight(distance) {
    const step = Math.min(Math.abs(distance), this.speed);
    this.position += step;
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(distance);
    } else {
      this.moveRight(distance);
    }
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      console.log(`${this.name} блокирует удар оружием ${this.weapon.name}`);
      this.checkWeapon();
      return;
    }

    if (this.dodged()) {
      console.log(`${this.name} уклоняется от удара`);
      return;
    }

    this.takeDamage(damage);
    console.log(`${this.name} получает удар силой ${damage.toFixed(2)}, жизнь: ${this.life.toFixed(2)}`);
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) {
      return;
    }

    if (this.weapon instanceof Knife) {
      this.weapon = new Arm();
    } else {
      this.weapon = new Knife();
    }
    console.log(`${this.name} теперь сражается оружием: ${this.weapon.name}`);
  }

  tryAttack(enemy) {
    const samePosition = this.position === enemy.position;
    let distance = Math.abs(this.position - enemy.position);
    // если игроки стоят вплотную, расстояние считаем равным 1
    if (samePosition) {
      distance = 1;
    }

    if (this.weapon.range < distance) {
      console.log(`${this.name} не достаёт до игрока ${enemy.name}`);
      return;
    }

    this.weapon.takeDamage(10 * this.getLuck());
    const damage = this.getDamage(distance);
    console.log(`${this.name} атакует игрока ${enemy.name} (${this.weapon.name})`);

    if (samePosition) {
      enemy.position += 1;
      console.log(`${enemy.name} отлетает на позицию ${enemy.position}`);
      enemy.takeAttack(damage * 2);
    } else {
      enemy.takeAttack(damage);
    }

    this.checkWeapon();
  }

  chooseEnemy(players) {
    let enemy = null;
    for (const player of players) {
      if (player === this || player.isDead()) {
        continue;
      }

      if (enemy === null || player.life < enemy.life) {
        enemy = player;
      }
    }
    return enemy;
  }

  moveToEnemy(enemy) {
    const oldPosition = this.position;
    this.move(enemy.position - this.position);
    if (this.position !== oldPosition) {
      console.log(`${this.name} перемещается на позицию ${this.position}`);
    }
  }

  turn(players) {
    const enemy = this.chooseEnemy(players);
    if (enemy === null) {
      return;
    }

    this.moveToEnemy(enemy);
    this.tryAttack(enemy);
  }
}
