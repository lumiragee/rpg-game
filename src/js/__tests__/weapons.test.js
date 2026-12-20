import Weapon from '../weapons/Weapon';
import Arm from '../weapons/Arm';
import Bow from '../weapons/Bow';
import Sword from '../weapons/Sword';
import Knife from '../weapons/Knife';
import Staff from '../weapons/Staff';
import LongBow from '../weapons/LongBow';
import Axe from '../weapons/Axe';
import StormStaff from '../weapons/StormStaff';

describe('Weapon', () => {
  test('should create weapon with given properties', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);
    const expected = {
      name: 'Старый меч',
      attack: 20,
      durability: 10,
      initDurability: 10,
      range: 1
    };

    expect(weapon).toEqual(expected);
  });

  test('takeDamage should not drop durability below 0', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);
    weapon.takeDamage(5);
    expect(weapon.durability).toBe(5);

    weapon.takeDamage(50);
    expect(weapon.durability).toBe(0);
  });

  test('getDamage should depend on durability', () => {
    const bow = new Bow();
    expect(bow.getDamage()).toBe(10);

    bow.takeDamage(100);
    expect(bow.getDamage()).toBe(10);

    bow.takeDamage(50);
    expect(bow.getDamage()).toBe(5);

    bow.takeDamage(150);
    expect(bow.getDamage()).toBe(0);
    expect(bow.durability).toBe(0);
  });

  test('isBroken should return true only when durability is 0', () => {
    const knife = new Knife();
    expect(knife.isBroken()).toBe(false);

    knife.takeDamage(300);
    expect(knife.isBroken()).toBe(true);
  });

  test('arm should never break', () => {
    const arm = new Arm();
    arm.takeDamage(20);

    expect(arm.durability).toBe(Infinity);
    expect(arm.isBroken()).toBe(false);
  });

  test('sword should lose durability', () => {
    const sword = new Sword();
    sword.takeDamage(20);
    expect(sword.durability).toBe(480);

    sword.takeDamage(100);
    expect(sword.durability).toBe(380);
  });
});

describe('weapon classes', () => {
  test.each([
    ['Arm', Arm, 'Рука', 1, Infinity, 1],
    ['Bow', Bow, 'Лук', 10, 200, 3],
    ['Sword', Sword, 'Меч', 25, 500, 1],
    ['Knife', Knife, 'Нож', 5, 300, 1],
    ['Staff', Staff, 'Посох', 8, 300, 2],
    ['LongBow', LongBow, 'Длинный лук', 15, 200, 4],
    ['Axe', Axe, 'Секира', 27, 800, 1],
    ['StormStaff', StormStaff, 'Посох Бури', 10, 300, 3]
  ])('%s should have correct properties', (className, WeaponClass, name, attack, durability, range) => {
    const weapon = new WeaponClass();

    expect(weapon).toBeInstanceOf(Weapon);
    expect(weapon.name).toBe(name);
    expect(weapon.attack).toBe(attack);
    expect(weapon.durability).toBe(durability);
    expect(weapon.initDurability).toBe(durability);
    expect(weapon.range).toBe(range);
  });

  test('improved weapons should extend base weapons', () => {
    expect(new LongBow()).toBeInstanceOf(Bow);
    expect(new Axe()).toBeInstanceOf(Sword);
    expect(new StormStaff()).toBeInstanceOf(Staff);
  });
});
