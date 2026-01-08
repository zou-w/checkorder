// 测试数据：普通地面塔
const groundTowerTests = [
  // 0副场景
  { sets: 1, pairs: 0, expected: 0.1 },
  { sets: 2, pairs: 0, expected: 0.1 },
  { sets: 3, pairs: 0, expected: 0.2 },
  { sets: 4, pairs: 0, expected: 0.3 },
  { sets: 5, pairs: 0, expected: 0.4 },
  { sets: 6, pairs: 0, expected: 0.5 },
  { sets: 7, pairs: 0, expected: 0.6 },
  { sets: 8, pairs: 0, expected: 0.7 },

  // 3副场景
  { sets: 1, pairs: 3, expected: 1 },
  { sets: 2, pairs: 3, expected: 1 },
  { sets: 3, pairs: 3, expected: 1.1 },
  { sets: 4, pairs: 3, expected: 1.2 },
  { sets: 5, pairs: 3, expected: 1.3 },
  { sets: 6, pairs: 3, expected: 1.4 },
  { sets: 7, pairs: 3, expected: 1.5 },
  { sets: 8, pairs: 3, expected: 1.6 },

  // 6副场景
  { sets: 1, pairs: 6, expected: 1 },
  { sets: 2, pairs: 6, expected: 1 },
  { sets: 3, pairs: 6, expected: 1.1 },
  { sets: 4, pairs: 6, expected: 1.2 },
  { sets: 5, pairs: 6, expected: 1.3 },
  { sets: 6, pairs: 6, expected: 1.4 },
  { sets: 7, pairs: 6, expected: 1.5 },
  { sets: 8, pairs: 6, expected: 1.6 },

  // 9副场景
  { sets: 1, pairs: 9, expected: 1.3 },
  { sets: 2, pairs: 9, expected: 1.3 },
  { sets: 3, pairs: 9, expected: 1.3 },
  { sets: 4, pairs: 9, expected: 1.4 },
  { sets: 5, pairs: 9, expected: 1.5 },
  { sets: 6, pairs: 9, expected: 1.6 },
  { sets: 7, pairs: 9, expected: 1.7 },
  { sets: 8, pairs: 9, expected: 1.8 },

  // 12副场景
  { sets: 1, pairs: 12, expected: 1.6 },
  { sets: 2, pairs: 12, expected: 1.6 },
  { sets: 3, pairs: 12, expected: 1.6 },
  { sets: 4, pairs: 12, expected: 1.6 },
  { sets: 5, pairs: 12, expected: 1.7 },
  { sets: 6, pairs: 12, expected: 1.8 },
  { sets: 7, pairs: 12, expected: 1.9 },
  { sets: 8, pairs: 12, expected: 2 },

  // 15副场景
  { sets: 1, pairs: 15, expected: 1.9 },
  { sets: 2, pairs: 15, expected: 1.9 },
  { sets: 3, pairs: 15, expected: 1.9 },
  { sets: 4, pairs: 15, expected: 1.9 },
  { sets: 5, pairs: 15, expected: 1.9 },
  { sets: 6, pairs: 15, expected: 2 },
  { sets: 7, pairs: 15, expected: 2.1 },
  { sets: 8, pairs: 15, expected: 2.2 },

  // 18副场景
  { sets: 1, pairs: 18, expected: 2.2 },
  { sets: 2, pairs: 18, expected: 2.2 },
  { sets: 3, pairs: 18, expected: 2.2 },
  { sets: 4, pairs: 18, expected: 2.2 },
  { sets: 5, pairs: 18, expected: 2.2 },
  { sets: 6, pairs: 18, expected: 2.2 },
  { sets: 7, pairs: 18, expected: 2.3 },
  { sets: 8, pairs: 18, expected: 2.4 },

  // 21副场景
  { sets: 1, pairs: 21, expected: 2.5 },
  { sets: 2, pairs: 21, expected: 2.5 },
  { sets: 3, pairs: 21, expected: 2.5 },
  { sets: 4, pairs: 21, expected: 2.5 },
  { sets: 5, pairs: 21, expected: 2.5 },
  { sets: 6, pairs: 21, expected: 2.5 },
  { sets: 7, pairs: 21, expected: 2.5 },
  { sets: 8, pairs: 21, expected: 2.6 },
];

// 测试数据：其他塔类
const otherTowerTests = [
  // 0副场景
  { sets: 1, pairs: 0, expected: 0.1 },
  { sets: 2, pairs: 0, expected: 0.2 },
  { sets: 3, pairs: 0, expected: 0.3 },
  { sets: 4, pairs: 0, expected: 0.4 },
  { sets: 5, pairs: 0, expected: 0.5 },
  { sets: 6, pairs: 0, expected: 0.6 },
  { sets: 7, pairs: 0, expected: 0.7 },
  { sets: 8, pairs: 0, expected: 0.8 },

  // 3副场景
  { sets: 1, pairs: 3, expected: 1 },
  { sets: 2, pairs: 3, expected: 1.1 },
  { sets: 3, pairs: 3, expected: 1.2 },
  { sets: 4, pairs: 3, expected: 1.3 },
  { sets: 5, pairs: 3, expected: 1.4 },
  { sets: 6, pairs: 3, expected: 1.5 },
  { sets: 7, pairs: 3, expected: 1.6 },
  { sets: 8, pairs: 3, expected: 1.7 },

  // 6副场景
  { sets: 1, pairs: 6, expected: 1.3 },
  { sets: 2, pairs: 6, expected: 1.3 },
  { sets: 3, pairs: 6, expected: 1.4 },
  { sets: 4, pairs: 6, expected: 1.5 },
  { sets: 5, pairs: 6, expected: 1.6 },
  { sets: 6, pairs: 6, expected: 1.7 },
  { sets: 7, pairs: 6, expected: 1.8 },
  { sets: 8, pairs: 6, expected: 1.9 },

  // 9副场景
  { sets: 1, pairs: 9, expected: 1.6 },
  { sets: 2, pairs: 9, expected: 1.6 },
  { sets: 3, pairs: 9, expected: 1.6 },
  { sets: 4, pairs: 9, expected: 1.7 },
  { sets: 5, pairs: 9, expected: 1.8 },
  { sets: 6, pairs: 9, expected: 1.9 },
  { sets: 7, pairs: 9, expected: 2 },
  { sets: 8, pairs: 9, expected: 2.1 },

  // 12副场景
  { sets: 1, pairs: 12, expected: 1.9 },
  { sets: 2, pairs: 12, expected: 1.9 },
  { sets: 3, pairs: 12, expected: 1.9 },
  { sets: 4, pairs: 12, expected: 1.9 },
  { sets: 5, pairs: 12, expected: 2 },
  { sets: 6, pairs: 12, expected: 2.1 },
  { sets: 7, pairs: 12, expected: 2.2 },
  { sets: 8, pairs: 12, expected: 2.3 },

  // 15副场景
  { sets: 1, pairs: 15, expected: 2.2 },
  { sets: 2, pairs: 15, expected: 2.2 },
  { sets: 3, pairs: 15, expected: 2.2 },
  { sets: 4, pairs: 15, expected: 2.2 },
  { sets: 5, pairs: 15, expected: 2.2 },
  { sets: 6, pairs: 15, expected: 2.3 },
  { sets: 7, pairs: 15, expected: 2.4 },
  { sets: 8, pairs: 15, expected: 2.5 },

  // 18副场景
  { sets: 1, pairs: 18, expected: 2.5 },
  { sets: 2, pairs: 18, expected: 2.5 },
  { sets: 3, pairs: 18, expected: 2.5 },
  { sets: 4, pairs: 18, expected: 2.5 },
  { sets: 5, pairs: 18, expected: 2.5 },
  { sets: 6, pairs: 18, expected: 2.5 },
  { sets: 7, pairs: 18, expected: 2.6 },
  { sets: 8, pairs: 18, expected: 2.7 },

  // 21副场景
  { sets: 1, pairs: 21, expected: 2.8 },
  { sets: 2, pairs: 21, expected: 2.8 },
  { sets: 3, pairs: 21, expected: 2.8 },
  { sets: 4, pairs: 21, expected: 2.8 },
  { sets: 5, pairs: 21, expected: 2.8 },
  { sets: 6, pairs: 21, expected: 2.8 },
  { sets: 7, pairs: 21, expected: 2.8 },
  { sets: 8, pairs: 21, expected: 2.9 },
];

export { groundTowerTests, otherTowerTests };
