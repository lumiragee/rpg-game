import play, { createPlayers } from '../game';
import Warrior from '../players/Warrior';
import Archer from '../players/Archer';
import Mage from '../players/Mage';
import Dwarf from '../players/Dwarf';
import Crossbowman from '../players/Crossbowman';
import Demiurge from '../players/Demiurge';

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('createPlayers should create one player of each class', () => {
  const players = createPlayers();

  expect(players.length).toBe(6);
  expect(players[0]).toBeInstanceOf(Warrior);
  expect(players[1]).toBeInstanceOf(Archer);
  expect(players[2]).toBeInstanceOf(Mage);
  expect(players[3]).toBeInstanceOf(Dwarf);
  expect(players[4]).toBeInstanceOf(Crossbowman);
  expect(players[5]).toBeInstanceOf(Demiurge);
});

test('play should return the only alive player', () => {
  const players = createPlayers();
  const winner = play(players);
  const alive = players.filter((player) => !player.isDead());

  expect(alive.length).toBe(1);
  expect(alive[0]).toBe(winner);
});

test('play should work for two players', () => {
  jest.spyOn(Math, 'random').mockReturnValue(0.5);
  const warrior = new Warrior(0, 'Алёша Попович');
  const mage = new Mage(3, 'Гендальф');
  const winner = play([warrior, mage]);

  expect(winner).toBe(warrior);
  expect(mage.isDead()).toBe(true);
});

test('play should skip dead players', () => {
  const warrior = new Warrior(0, 'Алёша Попович');
  const archer = new Archer(2, 'Леголас');
  archer.life = 0;

  expect(play([warrior, archer])).toBe(warrior);
});
