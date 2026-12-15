// scenes.js — the twenty-four paintings of the Gilded Atelier. Each painting
// is a warm painted subject with its own palette; the forger copied all
// twenty-four and changed twelve details in every one (288 tells in all).
export const SCENES = [
  { id: 'harbor', water: true, name: 'Harbor at Dusk', artist: 'M. Velluto', sky: ['#ffd98a', '#ff9e64', '#c65d7b'], ground: '#7a4a63', accent: '#ffb347', kinds: ['boat', 'house', 'lamp', 'bird', 'figure', 'stall'] },
  { id: 'market', name: 'Saffron Market', artist: 'R. Okafor', sky: ['#ffe9b0', '#ffb36b', '#e2703a'], ground: '#8a5632', accent: '#d1495b', kinds: ['stall', 'figure', 'lamp', 'house', 'flower', 'bird'] },
  { id: 'garden', name: 'The Rose Garden', artist: 'E. Beaumont', sky: ['#fff3c4', '#ffc98b', '#f29e7e'], ground: '#5f7a3d', accent: '#e4572e', kinds: ['tree', 'flower', 'figure', 'lamp', 'bird', 'house'] },
  { id: 'still', name: 'Still Life with Pears', artist: 'J. Vermeer-no', sky: ['#f7d9a0', '#d99a5b', '#9c6644'], ground: '#6b4226', accent: '#bc4749', kinds: ['vase', 'fruit', 'lamp', 'flower', 'book', 'cat'] },
  { id: 'village', name: 'Village Fête', artist: 'P. Lindqvist', sky: ['#ffe8a3', '#ffb877', '#e8836b'], ground: '#77813f', accent: '#38618c', kinds: ['house', 'tree', 'figure', 'stall', 'bird', 'lamp'] },
  { id: 'canal', water: true, name: 'Canal Lanterns', artist: 'A. Moretti', sky: ['#f9c784', '#e88ca0', '#7d5ba6'], ground: '#4a4e69', accent: '#ffd166', kinds: ['boat', 'house', 'lamp', 'figure', 'bird', 'flower'] },
  { id: 'orchard', name: 'Amber Orchard', artist: 'S. Haddad', sky: ['#fff1b8', '#ffcf87', '#f4a261'], ground: '#6a7f3f', accent: '#e76f51', kinds: ['tree', 'figure', 'flower', 'bird', 'house', 'fruit'] },
  { id: 'bakery', name: 'The Corner Bakery', artist: 'C. Dubois', sky: ['#ffe5b4', '#f7b267', '#d97b5f'], ground: '#7f5539', accent: '#9b2226', kinds: ['house', 'stall', 'figure', 'lamp', 'flower', 'bird'] },
  { id: 'meadow', name: 'Poppy Meadow', artist: 'H. Tanaka', sky: ['#fff6c9', '#ffd29d', '#f2a65a'], ground: '#5e8c31', accent: '#d90429', kinds: ['flower', 'tree', 'figure', 'bird', 'house', 'lamp'] },
  { id: 'port', water: true, name: 'Port of Lanterns', artist: 'D. Ferreira', sky: ['#ffd6a5', '#ff9770', '#b56576'], ground: '#5c4a72', accent: '#ffd166', kinds: ['boat', 'lamp', 'house', 'stall', 'figure', 'bird'] },
  { id: 'tea', name: 'Tea House Terrace', artist: 'L. Chen', sky: ['#ffefc2', '#ffc8a2', '#e5989b'], ground: '#6d6875', accent: '#b5838d', kinds: ['house', 'tree', 'figure', 'lamp', 'flower', 'cat'] },
  { id: 'festival', name: 'Festival of Kites', artist: 'N. Prasetyo', sky: ['#ffe29a', '#ffa26b', '#d65d7a'], ground: '#5f6f3e', accent: '#118ab2', kinds: ['kite', 'figure', 'tree', 'house', 'bird', 'flower'] },
  { id: 'vineyard', name: 'Terracotta Vineyard', artist: 'G. Romano', sky: ['#ffdfae', '#f4a261', '#bc4749'], ground: '#7a5c2e', accent: '#386641', kinds: ['tree', 'fruit', 'figure', 'house', 'bird', 'flower'] },
  { id: 'bookshop', name: 'The Gilded Bookshop', artist: 'F. Moreau', sky: ['#f6d7a8', '#d9a05b', '#8c5a2b'], ground: '#5a3a22', accent: '#9b2226', kinds: ['book', 'clock', 'lamp', 'figure', 'cat', 'vase'] },
  { id: 'spice', name: "Spice Merchant's Court", artist: 'A. Rahman', sky: ['#ffe3a3', '#f2a65a', '#c75146'], ground: '#8a5a33', accent: '#e9c46a', kinds: ['stall', 'fruit', 'vase', 'figure', 'lamp', 'cat'] },
  { id: 'carousel', name: 'Carousel at Golden Hour', artist: 'I. Novak', sky: ['#ffd9a0', '#ff9e7d', '#b56576'], ground: '#6d597a', accent: '#ef476f', kinds: ['figure', 'lamp', 'kite', 'flower', 'clock', 'bird'] },
  { id: 'lighthouse', water: true, name: 'Lighthouse Point', artist: 'K. Brennan', sky: ['#ffd9a3', '#ff8f6b', '#8e5ea2'], ground: '#5d4a68', accent: '#ffd166', kinds: ['boat', 'lamp', 'house', 'bird', 'figure', 'flower'] },
  { id: 'autumn', name: 'Autumn Promenade', artist: 'T. Walsh', sky: ['#ffe3ae', '#f2a65a', '#c75146'], ground: '#7a4a2b', accent: '#e76f51', kinds: ['tree', 'figure', 'lamp', 'bird', 'flower', 'house'] },
  { id: 'bazaar', name: 'The Night Bazaar', artist: 'Y. Demir', sky: ['#f9c784', '#e2703a', '#6d3b6e'], ground: '#5a3a33', accent: '#ffd166', kinds: ['stall', 'lamp', 'figure', 'vase', 'fruit', 'cat'] },
  { id: 'sunflower', name: 'Sunflower Farm', artist: 'O. Petrenko', sky: ['#fff3b0', '#ffc857', '#f08a4b'], ground: '#6a7f3f', accent: '#e9c46a', kinds: ['flower', 'house', 'tree', 'bird', 'figure', 'fruit'] },
  { id: 'mill', water: true, name: 'The River Mill', artist: 'B. Janssen', sky: ['#ffe8b3', '#ffb36b', '#d97b5f'], ground: '#5f7350', accent: '#38618c', kinds: ['house', 'tree', 'boat', 'flower', 'figure', 'bird'] },
  { id: 'harvest', name: 'Harvest Fair', artist: 'M. Alvarez', sky: ['#ffe29a', '#f4a261', '#bc4749'], ground: '#77813f', accent: '#f77f00', kinds: ['stall', 'fruit', 'figure', 'kite', 'flower', 'bird'] },
  { id: 'observatory', name: 'Amber Observatory', artist: 'S. Kovacs', sky: ['#f6d7a8', '#d98e5f', '#5d4a68'], ground: '#4a3a4a', accent: '#ffd166', kinds: ['clock', 'book', 'lamp', 'cat', 'house', 'vase'] },
  { id: 'marigold', name: 'Marigold Steps', artist: 'P. Nair', sky: ['#ffefb0', '#ffb347', '#e4572e'], ground: '#8a5632', accent: '#ef476f', kinds: ['house', 'lamp', 'flower', 'figure', 'bird', 'vase'] },
];
export const MODES = [
  { id: 'classic', name: 'Classic', time: 180, hearts: 3, mult: 1 },
  { id: 'blitz', name: 'Blitz', time: 90, hearts: 3, mult: 2 },
  { id: 'zen', name: 'Zen', time: 0, hearts: 99, mult: 1 },
  { id: 'expert', name: 'Expert', time: 150, hearts: 2, mult: 3 },
];
export const DIFFS = [
  { id: 'easy', name: 'Easy', count: 10 },
  { id: 'normal', name: 'Normal', count: 12 },
  { id: 'hard', name: 'Hard', count: 15 },
];
export const MEDALS = ['First Tell', 'Sharp Eye', 'Loupe Master', 'No Hints', 'Blitz Hand', 'Zen Mind', 'Expert Seal', 'Combo x5', 'Half Gallery', 'Full Gallery', 'Perfect Frame', 'Master Forger-Hunter'];
