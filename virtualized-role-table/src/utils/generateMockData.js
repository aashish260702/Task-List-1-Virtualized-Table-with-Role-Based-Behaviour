const FIRST_NAMES = [
  "Alice", "Bob", "Carol", "David", "Eve", "Frank", "Grace", "Helen",
  "Ivy", "Jack", "Karen", "Liam", "Mona", "Nora", "Oscar", "Paul",
  "Quinn", "Ruby", "Sam", "Tina", "Uma", "Vera", "Will", "Xena", "Yuri", "Zane",
];

const LAST_NAMES = [
  "Johnson", "Smith", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
  "Wilson", "Clark", "Lewis", "Walker", "Robinson", "Young", "Allen", "King",
  "Hall", "Wright", "Green", "Adams", "Baker", "Gonzalez", "Nelson", "Carter",
];

const DEPARTMENTS = ['Marketing', 'Engineering', 'Sales', 'HR'];
const STATUSES = ['Active', 'On Leave', 'Inactive'];
const ROLES = ['admin', 'editor', 'viewer'];
const LOCATIONS = ['Bangalore', 'London', 'SF'];


const COMPANY_DOMAINS = [
  "google.com", "amazon.com", "microsoft.com", "deloitte.com", "accenture.com",
  "ibm.com", "wipro.com", "infosys.com", "apple.com", "tcs.com", "capgemini.com",
  "oracle.com", "siemens.com", "cognizant.com", "sap.com"
];

function toEmailName(str) {
  return str.replace(/[^a-zA-Z]/g, '').toLowerCase();
}


function seededRandom(seed) {
  return function() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

export function generateMockData(rows = 50000) {
  const data = [];
  const rand = seededRandom(12345);

  for (let i = 1; i <= rows; i++) {
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)];
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];
    const company = COMPANY_DOMAINS[Math.floor(rand() * COMPANY_DOMAINS.length)];
    const name = `${first} ${last}`;

    
    const email = `${toEmailName(first)}.${toEmailName(last)}${i}@${company}`;

    data.push({
      id: `u${i}`,
      name,
      email,
      role: ROLES[i % ROLES.length],
      status: STATUSES[i % STATUSES.length],
      meta: {
        department: DEPARTMENTS[i % DEPARTMENTS.length],
        location: LOCATIONS[i % LOCATIONS.length],
      },
    });
  }
  return data;
}
