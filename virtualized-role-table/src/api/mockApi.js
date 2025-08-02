import { generateMockData } from '../utils/generateMockData';

const DATA = generateMockData();


export function fetchRows(page = 0, pageSize = 100) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = page * pageSize;
      resolve({
        rows: DATA.slice(start, start + pageSize),
        total: DATA.length,
      });
    }, 300 + Math.random() * 300);
  });
}


export function fetchUserDetails(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        hobbies: ['Reading', 'Running', 'Gaming'],
        favoriteColor: ['Blue', 'Green', 'Red'][id.charCodeAt(2) % 3]
      });
    }, 500 + Math.random() * 500);
  });
}
