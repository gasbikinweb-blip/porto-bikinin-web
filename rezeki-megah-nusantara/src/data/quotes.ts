// Kutipan inspiratif tentang arsitektur & membangun. Hanya kutipan yang atribusinya jelas.
// Dua kutipan terakhir diambil dari caption Instagram @rmenconstruction.
export type Quote = {
  text: string;
  author: string;
  role: string;
};

export const quotes: readonly Quote[] = [
  {
    text: 'We shape our buildings; thereafter they shape us.',
    author: 'Winston Churchill',
    role: 'Negarawan Inggris',
  },
  {
    text: 'Form ever follows function.',
    author: 'Louis H. Sullivan',
    role: 'Arsitek, perintis gedung pencakar langit',
  },
  {
    text: 'Less is more.',
    author: 'Ludwig Mies van der Rohe',
    role: 'Arsitek modern',
  },
  {
    text: 'Architecture should speak of its time and place, but yearn for timelessness.',
    author: 'Frank Gehry',
    role: 'Arsitek',
  },
  {
    text: 'Good design makes the house look good. Good detailing makes the house last longer.',
    author: 'RMEN Construction',
    role: 'Rezeki Megah Nusantara',
  },
  {
    text: 'Lasting quality is never rushed — it is carefully considered.',
    author: 'RMEN Construction',
    role: 'Rezeki Megah Nusantara',
  },
];
