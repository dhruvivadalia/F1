export interface Racer {
  id: string;
  name: string;
  number: number;
  team: string;
  teamColorVar: string;
  points: number;
  image: string;
  country: string;
  podiums: number;
  wins: number;
}

export interface RacePrediction {
  raceName: string;
  date: string;
  location: string;
  trackImage: string;
  predictedWinner: string;
  probability: number;
}

export const DRIVERS: Racer[] = [
  {
    id: 'verstappen',
    name: 'Max Verstappen',
    number: 1,
    team: 'Red Bull Racing',
    teamColorVar: 'var(--red-bull)',
    points: 400,
    image: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png',
    country: 'NED',
    podiums: 15,
    wins: 12
  },
  {
    id: 'norris',
    name: 'Lando Norris',
    number: 4,
    team: 'McLaren',
    teamColorVar: 'var(--mclaren)',
    points: 320,
    image: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LANNOR01_Lando_Norris/lannor01.png',
    country: 'GBR',
    podiums: 10,
    wins: 4
  },
  {
    id: 'leclerc',
    name: 'Charles Leclerc',
    number: 16,
    team: 'Ferrari',
    teamColorVar: 'var(--ferrari)',
    points: 300,
    image: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/C/CHALEC01_Charles_Leclerc/chalec01.png',
    country: 'MON',
    podiums: 9,
    wins: 3
  },
  {
    id: 'hamilton',
    name: 'Lewis Hamilton',
    number: 44,
    team: 'Mercedes',
    teamColorVar: 'var(--mercedes)',
    points: 250,
    image: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png',
    country: 'GBR',
    podiums: 5,
    wins: 2
  },
  {
    id: 'alonso',
    name: 'Fernando Alonso',
    number: 14,
    team: 'Aston Martin',
    teamColorVar: 'var(--aston-martin)',
    points: 180,
    image: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/F/FERALO01_Fernando_Alonso/feralo01.png',
    country: 'ESP',
    podiums: 3,
    wins: 0
  }
];

export const PREDICTIONS: RacePrediction[] = [
  {
    raceName: 'Las Vegas Grand Prix',
    date: 'Nov 23, 2026',
    location: 'Las Vegas, USA',
    trackImage: 'https://media.formula1.com/image/upload/f_auto,c_limit,w_1440,q_auto/f_auto/q_auto/fom-website/2018-by-country/Las-Vegas-carbon.png',
    predictedWinner: 'Max Verstappen',
    probability: 68
  },
  {
    raceName: 'Qatar Grand Prix',
    date: 'Nov 30, 2026',
    location: 'Lusail, Qatar',
    trackImage: 'https://media.formula1.com/image/upload/f_auto,c_limit,w_1440,q_auto/f_auto/q_auto/fom-website/2018-by-country/Qatar-carbon.png',
    predictedWinner: 'Lando Norris',
    probability: 45
  },
  {
    raceName: 'Abu Dhabi Grand Prix',
    date: 'Dec 7, 2026',
    location: 'Yas Marina, UAE',
    trackImage: 'https://media.formula1.com/image/upload/f_auto,c_limit,w_1440,q_auto/f_auto/q_auto/fom-website/2018-by-country/Abu-Dhabi-carbon.png',
    predictedWinner: 'Charles Leclerc',
    probability: 32
  }
];

export const SCHEDULE = [
  { round: 22, name: 'Las Vegas Grand Prix', date: '21-23 Nov' },
  { round: 23, name: 'Qatar Grand Prix', date: '28-30 Nov' },
  { round: 24, name: 'Abu Dhabi Grand Prix', date: '05-07 Dec' }
];

export const WDC_PREDICTION = {
  champion: 'Max Verstappen',
  probability: 85.5,
  runnerUp: 'Lando Norris',
  runnerUpProb: 14.5
};
