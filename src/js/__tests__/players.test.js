import Player from '../players/Player';
import Warrior from '../players/Warrior';
import Archer from '../players/Archer';
import Mage from '../players/Mage';
import Dwarf from '../players/Dwarf';
import Crossbowman from '../players/Crossbowman';
import Demiurge from '../players/Demiurge';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Sword from '../weapons/Sword';
import Bow from '../weapons/Bow';
import Staff from '../weapons/Staff';
import Axe from '../weapons/Axe';
import LongBow from '../weapons/LongBow';
import StormStaff from '../weapons/StormStaff';

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Player', () => {
  test('should create player with default properties', () => {
    const player = new Player(10, 'Бэтмен');

    expect(player.life).toBe(100);
    expect(player.magic).toBe(20);
    expect(player.speed).toBe(1);
    expect(player.attack).toBe(10);
    expect(player.agility).toBe(5);
    expect(player.luck).toBe(10);
    expect(player.description).toBe('Игрок');
    expect(player.weapon).toBeInstanceOf(Arm);
    expect(player.position).toBe(10);
    expect(player.name).toBe('Бэтмен');
  });

  test('getLuck should use random number and luck', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const player = new Player(10, 'Бэтмен');

    expect(player.getLuck()).toBeCloseTo(0.6);
  });

  test('getDamage should return 0 if enemy is too far', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const player = new Player(10, 'Человек паук');

    expect(player.getDamage(1)).toBeCloseTo(6.6);
    expect(player.getDamage(2)).toBe(0);
    expect(player.getDamage(4)).toBe(0);
  });

  test('takeDamage should not drop life below 0', () => {
    const player = new Player(10, 'Хоббит');
    player.takeDamage(10);
    expect(player.life).toBe(90);

    player.takeDamage(80);
    expect(player.life).toBe(10);
    expect(player.isDead()).toBe(false);

    player.takeDamage(90);
    expect(player.life).toBe(0);
    expect(player.isDead()).toBe(true);
  });

  test('moveLeft and moveRight should be limited by speed', () => {
    const player = new Warrior(6, 'Алёша Попович');
    player.moveLeft(5);
    expect(player.position).toBe(4);

    player.moveRight(2);
    expect(player.position).toBe(6);

    player.moveRight(1);
    expect(player.position).toBe(7);
  });

  test('move should choose direction by sign', () => {
    const player = new Warrior(6, 'Алёша Попович');
    player.move(-5);
    expect(player.position).toBe(4);

    player.move(3);
    expect(player.position).toBe(6);
  });

  test('isAttackBlocked should compare luck with (100 - luck) / 100', () => {
    const player = new Warrior(6, 'Алёша Попович');

    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    expect(player.isAttackBlocked()).toBe(false);

    Math.random.mockReturnValue(0.95);
    expect(player.isAttackBlocked()).toBe(true);
  });

  test('dodged should depend on agility and speed', () => {
    const player = new Warrior(6, 'Алёша Попович');

    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    expect(player.dodged()).toBe(false);

    Math.random.mockReturnValue(0.9);
    expect(player.dodged()).toBe(true);
  });

  test('takeAttack should damage weapon if attack is blocked', () => {
    const player = new Warrior(6, 'Алёша Попович');
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(true);
    player.takeAttack(20);

    expect(player.weapon.durability).toBe(480);
    expect(player.life).toBe(120);
  });

  test('takeAttack should do nothing if player dodged', () => {
    const player = new Warrior(6, 'Алёша Попович');
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(false);
    jest.spyOn(player, 'dodged').mockReturnValue(true);
    player.takeAttack(20);

    expect(player.weapon.durability).toBe(500);
    expect(player.life).toBe(120);
  });

  test('takeAttack should damage player in other cases', () => {
    const player = new Warrior(6, 'Алёша Попович');
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(false);
    jest.spyOn(player, 'dodged').mockReturnValue(false);
    player.takeAttack(20);

    expect(player.life).toBe(100);
  });

  test('checkWeapon should change broken weapon', () => {
    const player = new Warrior(6, 'Алёша Попович');
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Sword);

    player.weapon.takeDamage(500);
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Knife);

    player.weapon.takeDamage(300);
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Arm);
  });

  test('tryAttack should work like in example', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const player = new Warrior(0, 'Алёша Попович');
    const archer = new Archer(2, 'Леголас');

    player.tryAttack(archer);
    expect(archer.life).toBe(80);
    expect(archer.position).toBe(2);

    player.moveRight(1);
    player.tryAttack(archer);
    expect(archer.life).toBeCloseTo(59);
    expect(player.weapon.durability).toBeCloseTo(494);

    player.moveRight(1);
    player.tryAttack(archer);
    expect(archer.life).toBeCloseTo(17);
    expect(archer.position).toBe(3);
  });

  test('chooseEnemy should return alive enemy with minimal life', () => {
    const warrior = new Warrior(0, 'Алёша Попович');
    const archer = new Archer(2, 'Леголас');
    const mage = new Mage(4, 'Гендальф');
    const dwarf = new Dwarf(6, 'Гимли');
    warrior.life = 10;
    dwarf.life = 0;

    expect(warrior.chooseEnemy([warrior, archer, mage, dwarf])).toBe(mage);
    expect(warrior.chooseEnemy([warrior])).toBe(null);
  });

  test('moveToEnemy should move player to enemy', () => {
    const warrior = new Warrior(0, 'Алёша Попович');
    const mage = new Mage(5, 'Гендальф');

    warrior.moveToEnemy(mage);
    expect(warrior.position).toBe(2);

    mage.moveToEnemy(warrior);
    expect(mage.position).toBe(4);
  });

  test('turn should choose enemy, move and attack', () => {
    const warrior = new Warrior(0, 'Алёша Попович');
    const mage = new Mage(2, 'Гендальф');
    const archer = new Archer(10, 'Леголас');
    jest.spyOn(warrior, 'tryAttack');
    warrior.turn([warrior, mage, archer]);

    expect(warrior.position).toBe(2);
    expect(warrior.tryAttack).toHaveBeenCalledWith(mage);
  });

  test('turn should do nothing without enemies', () => {
    const warrior = new Warrior(0, 'Алёша Попович');
    jest.spyOn(warrior, 'tryAttack');
    warrior.turn([warrior]);

    expect(warrior.tryAttack).not.toHaveBeenCalled();
  });
});

describe('player classes', () => {
  test.each([
    ['Warrior', Warrior, 120, 20, 2, 10, 5, 10, 'Воин', Sword],
    ['Archer', Archer, 80, 35, 1, 5, 10, 10, 'Лучник', Bow],
    ['Mage', Mage, 70, 100, 1, 5, 8, 10, 'Маг', Staff],
    ['Dwarf', Dwarf, 130, 20, 2, 15, 5, 20, 'Гном', Axe],
    ['Crossbowman', Crossbowman, 85, 35, 1, 8, 20, 15, 'Арбалетчик', LongBow],
    ['Demiurge', Demiurge, 80, 120, 1, 6, 8, 12, 'Демиург', StormStaff]
  ])('%s should have correct properties', (className, PlayerClass, life, magic, speed, attack, agility, luck, description, WeaponClass) => {
    const player = new PlayerClass(0, 'Тест');

    expect(player).toBeInstanceOf(Player);
    expect(player.life).toBe(life);
    expect(player.magic).toBe(magic);
    expect(player.speed).toBe(speed);
    expect(player.attack).toBe(attack);
    expect(player.agility).toBe(agility);
    expect(player.luck).toBe(luck);
    expect(player.description).toBe(description);
    expect(player.weapon).toBeInstanceOf(WeaponClass);
  });
});

describe('Archer', () => {
  test('getDamage should grow with distance', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const archer = new Archer(0, 'Леголас');

    expect(archer.getDamage(1)).toBeCloseTo(3);
    expect(archer.getDamage(3)).toBeCloseTo(9);
    expect(archer.getDamage(4)).toBe(0);
  });

  test('moveToEnemy should keep distance of weapon range', () => {
    const archer = new Archer(0, 'Леголас');
    const mage = new Mage(5, 'Гендальф');

    archer.moveToEnemy(mage);
    expect(archer.position).toBe(1);

    archer.moveToEnemy(mage);
    expect(archer.position).toBe(2);

    archer.moveToEnemy(mage);
    expect(archer.position).toBe(2);
  });
});

describe('Warrior', () => {
  test('takeDamage should use magic when life is low and player is lucky', () => {
    const warrior = new Warrior(10, 'Алёша Попович');
    jest.spyOn(Math, 'random').mockReturnValue(0.9);

    warrior.takeDamage(50);
    warrior.takeDamage(20);
    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(20);

    warrior.takeDamage(5);
    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(15);
  });

  test('takeDamage should use life when player is not lucky', () => {
    const warrior = new Warrior(10, 'Алёша Попович');
    jest.spyOn(Math, 'random').mockReturnValue(0.1);
    warrior.life = 50;
    warrior.takeDamage(7);

    expect(warrior.life).toBe(43);
    expect(warrior.magic).toBe(20);
  });

  test('takeDamage should use life when there is no magic left', () => {
    const warrior = new Warrior(10, 'Алёша Попович');
    jest.spyOn(Math, 'random').mockReturnValue(0.9);
    warrior.life = 50;
    warrior.magic = 3;

    warrior.takeDamage(5);
    expect(warrior.magic).toBe(0);
    expect(warrior.life).toBe(48);

    warrior.takeDamage(5);
    expect(warrior.life).toBe(43);
  });
});

describe('Mage', () => {
  test('takeDamage should work like in example', () => {
    const mage = new Mage(10, 'Гендальф');
    const steps = [
      [50, 45, 88],
      [20, 35, 76],
      [10, 30, 64],
      [20, 20, 52],
      [20, 10, 40],
      [10, 0, 40]
    ];

    for (const [damage, life, magic] of steps) {
      mage.takeDamage(damage);
      expect(mage.life).toBe(life);
      expect(mage.magic).toBe(magic);
    }
  });
});

describe('Dwarf', () => {
  test('every sixth hit should be halved if dwarf is lucky', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const dwarf = new Dwarf(0, 'Гимли');

    for (let i = 0; i < 5; i++) {
      dwarf.takeDamage(10);
    }
    expect(dwarf.life).toBe(80);

    dwarf.takeDamage(10);
    expect(dwarf.life).toBe(75);
  });

  test('sixth hit should be full if dwarf is not lucky', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1);
    const dwarf = new Dwarf(0, 'Гимли');

    for (let i = 0; i < 6; i++) {
      dwarf.takeDamage(10);
    }
    expect(dwarf.life).toBe(70);
  });
});

describe('Demiurge', () => {
  test('getDamage should be 1.5 times higher with magic and luck', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const demiurge = new Demiurge(0, 'Мерлин');

    expect(demiurge.getDamage(1)).toBeCloseTo(14.88);

    demiurge.magic = 0;
    expect(demiurge.getDamage(1)).toBeCloseTo(9.92);
  });

  test('getDamage should be usual if demiurge is not lucky', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.4);
    const demiurge = new Demiurge(0, 'Мерлин');

    expect(demiurge.getDamage(1)).toBeCloseTo(8.32);
  });
});
