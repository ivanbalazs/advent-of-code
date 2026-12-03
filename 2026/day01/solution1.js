import input from './input1.js';

const answer = [
  ...input
    .reduce((map, curr) => {
      return map.set(curr, map.has(curr) ? map.get(curr) + 1 : 1);
    }, new Map())
    .entries(),
]
  .sort((a, b) => a[1] < b[1])
  .slice(0, 3)
  .reduce((mul, curr) => mul * curr[0], 1);
