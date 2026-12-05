// ─────────────────────────────────────────────────────────────
//  ACHIEVEMENTS — data from the 2025 club website
//  (thecodebreakers2k25.vercel.app/achievements)
//
//  Photos: copy the old site's /public/team, /public/placement and
//  /public/achievements folders into this project's /public, then set
//  PHOTO_BASE to ''. Until then photos load from the old site.
// ─────────────────────────────────────────────────────────────

export const PHOTO_BASE = 'https://thecodebreakers2k25.vercel.app';

// rarity: 5 = gold card, 4 = purple card (pure styling, edit freely)
export const placements = [
  { name: 'Om Chillure', role: 'Software Engineer', org: 'XAI', detail: '50+ LPA', photo: '/team/Om_Chillure.webp', rarity: 5 },
  { name: 'Suyog Parkhi', role: 'Product Engineer', org: 'Juspay', detail: '21 LPA', photo: '/placement/suyog-parkhi.webp', rarity: 5 },
  { name: 'Mushan Khan', role: 'Software Engineer', org: 'Infosys', detail: '21 LPA', photo: '/team/Mushan_Khan.webp', rarity: 5 },
  { name: 'Harshit Sahu', role: 'Software Engineer', org: 'Porter', detail: '19 LPA', photo: '/team/Harshit_Sahu.webp', rarity: 5 },
  { name: 'Anas Khan', role: 'Software Engineer', org: 'Porter', detail: '19 LPA', photo: '/team/Anas_Khan.webp', rarity: 5 },
  { name: 'Prathamesh Rajbhoj', role: 'SDE 1', org: 'Kickdrum', detail: '16 LPA', photo: '/placement/prathamesh-rajbhoj.webp', rarity: 5 },
  { name: 'Pranit Rathkanthiwar', role: 'Software Engineer', org: 'PTC', detail: '14 LPA', photo: '/team/Pranit_Rathkanthiwar.webp', rarity: 4 },
  { name: 'Tejas Singh', role: 'Software Engineer', org: 'Infosys', detail: '11 LPA', photo: '/team/Tejas_Singh.webp', rarity: 4 },
  { name: 'Lavanya Chawla', role: 'Software Engineer', org: 'Infosys', detail: '11 LPA', photo: '/team/Lavanya_Chawla.webp', rarity: 4 },
  { name: 'Ikshit Talera', role: 'Software Engineer', org: 'Infosys', detail: '11 LPA', photo: '/team/Ikshit_Talera.webp', rarity: 4 },
  { name: 'Aditya Yadav', role: 'Software Engineer', org: 'Infosys', detail: '11 LPA', photo: '/team/Aditya_Yadav.webp', rarity: 4 },
  { name: 'Aditya Pande', role: 'Software Engineer', org: 'Infosys', detail: '11 LPA', photo: '/team/Aditya_Pande.webp', rarity: 4 },
  { name: 'Netal Sarda', role: 'Business Analyst', org: 'Almashines', detail: '8 LPA', photo: '/placement/netal-sarda.webp', rarity: 4 },
  { name: 'Moli Agrawal', role: 'Software Engineer', org: 'Opus Tech', detail: '7 LPA', photo: '/team/Moli_Agrawal.webp', rarity: 4 },
  { name: 'Mohd. Shayan Qureshi', role: 'Software Engineer', org: 'Infosys', detail: '7 LPA', photo: '/team/Mohd_Shayan_Qureshi.webp', rarity: 4 },
  { name: 'Aakarsh Verma', role: 'Software Engineer', org: 'Infosys', detail: '7 LPA', photo: '/team/Aakarsh_Verma.webp', rarity: 4 },
];

// The old site lists only names for this group.
// Fill in `title` (e.g. 'Winner — Smart India Hackathon 2025') and `org` (event / company).
export const hackathons = [
  { name: 'Aakarsh Verma', photo: '/team/Aakarsh_Verma.webp' },
  { name: 'Harshit Sahu', photo: '/team/Harshit_Sahu.webp' },
  { name: 'Aaditya Hajari', photo: '/team/Aaditya_Hajari.webp' },
  { name: 'Vivian Richard Demello', photo: '/team/Vivian_Richard_Demello.webp' },
  { name: 'Vyakhya Goyal', photo: '/team/Vyakhya_Goyal.webp' },
  { name: 'Swaraj Lakhe', photo: '/team/Swaraj_Lakhe.webp' },
  { name: 'Siddharth Dwivedi', photo: '/team/SIDDHARTH_DWIVEDI.webp' },
  { name: 'Mrunmayee Deshpande', photo: '/team/Mrunmayee_Deshpande.webp' },
  { name: 'Aaditya Gupta', photo: '/team/Aaditya_Gupta.webp' },
  { name: 'Mohd. Shayan Qureshi', photo: '/team/Mohd_Shayan_Qureshi.webp' },
  { name: 'Gurleen Kaur Dhillon', photo: '/team/Gurleen_Kaur_Dhillon.webp' },
  { name: 'Kaivalya Maske', photo: '/achievements/kaivalya-maske.webp' },
  { name: 'Abhishek Angadi', photo: '/team/Abhishek_Angadi.webp' },
  { name: 'Moli Agrawal', photo: '/team/Moli_Agrawal.webp' },
  { name: 'S.A. Balaji', photo: '/team/S.A.BALAJI.webp' },
  { name: 'Shubham Agarwal', photo: '/team/Shubham_Agarwal.webp' },
].map((h) => ({
  role: 'Hackathon / Internship',
  title: '', // ← add the achievement
  org: '',
  detail: '',
  rarity: 4,
  ...h,
}));

// Optional per-person links: add `github` / `linkedin` to any entry above.
