export interface MemoryBookEntry {
  id: string;
  date: string;
  heading: string;
  note: string;
  photoUrl: string;
  fallbackImage?: string;
  fallbackCaption?: string;
}

export const DEFAULT_MEMORY_BOOK_ENTRIES: MemoryBookEntry[] = [
  {
    id: 'mb-1',
    date: 'How it all started',
    heading: 'Akele niche milna aur baatein karna',
    note: 'Yaad hai jab hum log thoda pehle aa ke niche akele baith ke baat karte the? Shuru mein toh bas sab ki burai karte the—aur sach bolun, usi mein sabse zyada maza aata tha! Aaj bhi sochta hoon toh hassi aa jaati hai ki hum dono ko time ka pata hi nahi chalta tha.',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_1.jpg',
    fallbackCaption: 'Sab ki burai aur humari non-stop baatein.',
  },
  {
    id: 'mb-2',
    date: 'One chaotic Sunday',
    heading: 'Woh Sunday wala Snapchat kaand',
    note: 'Phir ek Sunday ka din—pata nahi konsa nasha tha mujhe jo maine woh message kar diya! Aur twist yeh tha ki phone tumhari mummy ke paas tha, unhone dekh liya aur reply aaya "I won’t be using Snapchat anymore." 😂 Par uske baad bhi tum chupke-chupke mere liye time nikaal ke msg karti ho… hehehe yehi baat dil jeet leti hai.',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_2.jpg',
    fallbackCaption: 'Panic level 1000, par bonding aur strong!',
  },
  {
    id: 'mb-3',
    date: '22 August 2026, 9:26',
    heading: 'The Snapchat proposal',
    note: 'Aur phir aaya woh iconic 22 August, 9:26 wala moment! Na koi bada drama, na lambi speech—bas ek simple sa Snapchat message, par us ek pal ne sab kuch badal diya. Aaj bhi us time ko yaad karta hoon toh automatic smile aa jaati hai.',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_3.jpg',
    fallbackCaption: '9:26 PM · The cutest plot twist ever.',
  },
  {
    id: 'mb-4',
    date: 'After the proposal',
    heading: 'Sabse chhupa ke rakhna (Oscar acting)',
    note: 'Niche kisi ko zara bhi pata nahi tha—in fact aaj tak nahi pata chala! Matlab ek baat toh pakki ho gayi ki hum dono ki acting ek number hai. Sabke saamne bilkul innocent poker-face, aur andar hi andar chori-chhupi smiles aur replies!',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_4.jpg',
    fallbackCaption: 'Full poker-face skills, zero leaks.',
  },
  {
    id: 'mb-5',
    date: 'Drama & patch-ups',
    heading: 'Ladai aur Yamraj ki patni wala gussa',
    note: 'Beech-beech mein humari ladai bhi hui—kabhi maine kuch faltu likh diya, aur tumhara gussa toh bhai! Pairo mein gir ke maafi mangni padti thi. Yaad hai tumhari woh bachpan wali photo? Usko dekh ke lagta hi nahi ki itna gussa bhi aa sakta hai—bilkul Yamraj ki patni lagti ho! 😂 Par patch-up ke baad hasi double ho jaati thi.',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_9_fight.jpg',
    fallbackCaption: 'Bachpan wali smile, full Yamraj mood!',
  },
  {
    id: 'mb-6',
    date: '26 November',
    heading: 'Telling Hitisha (bechari ko aaj tak nahi pata!)',
    note: 'Finally tumhare bolne pe maine Hitisha ko apni feelings batayi thi—par us bechari ko abhi bhi lagta hai ki sab kuch 26 November ko hua hai! Socho agar kabhi usko pata chal gaya ki humne toh 22 August, 9:26 pe hi sab shuru kar diya tha… full shock lag jayega usko hahaha!',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_10_secret.jpg',
    fallbackCaption: 'Top-secret timeline, Hitisha still clueless!',
  },
  {
    id: 'mb-7',
    date: 'Weekend comfort hours',
    heading: 'Rare Saturday ya Sunday wali baatein',
    note: 'Aur yeh jo kabhi-kabhi Saturday ya Sunday ko baat karne ka rare time milta hai na—yeh genuinely mere liye poora hafta ka best time hota hai! Baatein chahe kitni hi random ya ajeeb kyun na hon, bas tumhare saath waqt guzar ke poora mood ek second mein light ho jaata hai.',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_6.jpg',
    fallbackCaption: 'Best hours of the entire week.',
  },
  {
    id: 'mb-8',
    date: '3rd January · Turning 14',
    heading: 'Finally mere Doreamon ka birthday!',
    note: 'Waise yeh sab baatein toh secondary hain—main baat toh yeh hai ki aaj finally pure 1 saal ke baad mere Doreamon ka birthday aaya hai! Pata hai jab se tum aayi ho na, sab kuch change ho gaya hai. Log pata nahi kyu chaand aur taaron ko sundar bolte hain… shayad kabhi tumko dekha hi nahi hoga kisi ne. Aur tumhari aankhein, Aadvika—mere ko hi pata hai kaise jhelta hoon main, koi itna sundar kaise ho sakta hai! Haan par itni tareefon ke baad bhi patne wali nahi ho, jaana toh tumko 1st ya 3rd floor hi hai! 😂',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_5.jpg',
    fallbackCaption: '1st ya 3rd floor, par dil yahin hai.',
  },
  {
    id: 'mb-9',
    date: 'Closer every day',
    heading: 'Tumhara jaadu-tona (ab neend bhi gayab!)',
    note: 'Ab itni sundar ho hi toh koi kaise na attract ho tumse? Pata nahi raat mein mere upar konsa jaadu-tona kar deti ho—na chain se sone deti ho aur na hi zyada der gussa hone deti ho! Har roz tumhare aur paas aata jaa raha hoon… kahin aisa na ho ki 2 saal baad tumhare bina rehna hi mushkil ho jaaye!',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_7.jpg',
    fallbackCaption: 'Har din thoda aur close, thoda aur special.',
  },
  {
    id: 'mb-10',
    date: 'From my heart',
    heading: 'Bas itna kehna tha…',
    note: 'Kitna waqt saath hai, yeh kise pata,\nPar tumhare saath har pal lagta hai sabse juda.\nWoh akele ki baatein, woh bekaar ki hasi—\nSach kahoon Aadvika, best memory hai meri abhi! 💖',
    photoUrl: '',
    fallbackImage: '/assets/mascot/book/mb_11_finale.jpg',
    fallbackCaption: 'Best moments of my life, truly.',
  },
];
