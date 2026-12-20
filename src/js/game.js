import Warrior from './players/Warrior';
import Archer from './players/Archer';
import Mage from './players/Mage';
import Dwarf from './players/Dwarf';
import Crossbowman from './players/Crossbowman';
import Demiurge from './players/Demiurge';

export function createPlayers() {
  return [
    new Warrior(0, 'Алёша Попович'),
    new Archer(3, 'Леголас'),
    new Mage(6, 'Гендальф'),
    new Dwarf(9, 'Гимли'),
    new Crossbowman(12, 'Робин Гуд'),
    new Demiurge(15, 'Мерлин')
  ];
}

export default function play(players) {
  let alive = players.filter((player) => !player.isDead());
  let round = 1;

  console.log('Участники боя:');
  for (const player of alive) {
    console.log(`${player.description} ${player.name}, позиция ${player.position}`);
  }

  while (alive.length > 1) {
    console.log(`--- Раунд ${round} ---`);
    for (const player of alive) {
      if (!player.isDead()) {
        player.turn(alive);
      }
    }

    for (const player of alive) {
      if (player.isDead()) {
        console.log(`${player.name} выбывает из боя`);
      }
    }
    alive = alive.filter((player) => !player.isDead());
    round += 1;
  }

  const winner = alive[0];
  console.log(`Победитель: ${winner.description} ${winner.name}`);
  return winner;
}
