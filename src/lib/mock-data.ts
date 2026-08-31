// Mock data for fallback when Go backend is unavailable

export const MOCK_POPULAR = [
  {
    title: "One Piece",
    image: "https://cdn.myanimelist.net/images/manga/2/253245l.jpg",
    desc: "Monkey D. Luffy dan kru Topi Jerami berlayar mencari harta karun legendaris One Piece di Grand Line.",
    type: "Manga",
    endpoint: "manga/one-piece",
  },
  {
    title: "Solo Leveling",
    image: "https://cdn.myanimelist.net/images/manga/3/210341l.jpg",
    desc: "Sung Jin-Woo, hunter terlemah yang mendapatkan sistem unik untuk naik level tanpa batas.",
    type: "Manhwa",
    endpoint: "manhwa/solo-leveling",
  },
  {
    title: "Tales of Demons and Gods",
    image: "https://cdn.myanimelist.net/images/manga/1/201265l.jpg",
    desc: "Nie Li kembali ke masa muda dengan pengetahuan masa depan untuk menyelamatkan kota dan orang-orang yang dicintainya.",
    type: "Manhua",
    endpoint: "manhua/tales-of-demons-and-gods",
  },
  {
    title: "Jujutsu Kaisen",
    image: "https://cdn.myanimelist.net/images/manga/3/198045l.jpg",
    desc: "Yuji Itadori memasuki dunia jujutsu setelah menelan jari terkutuk Ryomen Sukuna yang kuat.",
    type: "Manga",
    endpoint: "manga/jujutsu-kaisen",
  },
  {
    title: "Omniscient Reader's Viewpoint",
    image: "https://cdn.myanimelist.net/images/manga/3/222295l.jpg",
    desc: "Kim Dokja adalah satu-satunya pembaca novel apokaliptik yang tahu bagaimana dunia akan berakhir.",
    type: "Manhwa",
    endpoint: "manhwa/omniscient-readers-viewpoint",
  },
  {
    title: "Tower of God",
    image: "https://cdn.myanimelist.net/images/manga/1/214946l.jpg",
    desc: "Bam memasuki Menara misterius untuk menemukan teman lamanya Rachel, menghadapi ujian berbahaya di setiap lantai.",
    type: "Manhwa",
    endpoint: "manhwa/tower-of-god",
  },
];

export const MOCK_NEWEST = [
  {
    title: "Martial Peak",
    image: "https://cdn.myanimelist.net/images/manga/2/210652l.jpg",
    desc: "Perjalanan Yang Kai untuk mencapai puncak seni bela diri di dunia yang penuh dengan bahaya.",
    type: "Manhua",
    endpoint: "manhua/martial-peak",
  },
  {
    title: "The Beginning After The End",
    image: "https://cdn.myanimelist.net/images/manga/2/246978l.jpg",
    desc: "Raja terkuat terlahir kembali di dunia baru dengan sihir dan kekuatan yang berbeda.",
    type: "Manhwa",
    endpoint: "manhwa/the-beginning-after-the-end",
  },
  {
    title: "Chainsaw Man",
    image: "https://cdn.myanimelist.net/images/manga/3/217298l.jpg",
    desc: "Denji, seorang pemuda miskin yang berfusi dengan iblis gergaji mesin untuk menjadi Chainsaw Man.",
    type: "Manga",
    endpoint: "manga/chainsaw-man",
  },
  {
    title: "Nano Machine",
    image: "https://cdn.myanimelist.net/images/manga/1/237338l.jpg",
    desc: "Cheon Yeo-Woon menerima nanomachine dari masa depan yang mengubah hidupnya di klan ninja.",
    type: "Manhwa",
    endpoint: "manhwa/nano-machine",
  },
  {
    title: "Return of the Mount Hua Sect",
    image: "https://cdn.myanimelist.net/images/manga/3/256267l.jpg",
    desc: "Chung Myung, pendekar terhebat dari Sekte Mount Hua, terbangun kembali setelah 100 tahun.",
    type: "Manhwa",
    endpoint: "manhwa/return-of-the-mount-hua-sect",
  },
  {
    title: "Sakamoto Days",
    image: "https://cdn.myanimelist.net/images/manga/2/258638l.jpg",
    desc: "Taro Sakamoto, mantan pembunuh legendaris yang kini menjalankan toko dan menjaga keluarganya.",
    type: "Manga",
    endpoint: "manga/sakamoto-days",
  },
];

export const MOCK_MANGA_LIST = MOCK_POPULAR.filter(c => c.type === 'Manga');
export const MOCK_MANHWA_LIST = MOCK_POPULAR.filter(c => c.type === 'Manhwa');
export const MOCK_MANHUA_LIST = MOCK_POPULAR.filter(c => c.type === 'Manhua');

export const MOCK_COMIC_INFO = {
  thumbnail: "https://cdn.myanimelist.net/images/manga/3/210341l.jpg",
  title: "Solo Leveling",
  type: "Manhwa",
  author: "Chugong",
  status: "Completed",
  rating: "9.5",
  genre: ["Action", "Adventure", "Fantasy", "Martial Arts"],
  chapter_list: [
    { name: "Chapter 1 - Prologue", endpoint: "manhwa/solo-leveling/chapter-1" },
    { name: "Chapter 2 - The Double Dungeon", endpoint: "manhwa/solo-leveling/chapter-2" },
    { name: "Chapter 3 - The System", endpoint: "manhwa/solo-leveling/chapter-3" },
    { name: "Chapter 4 - Daily Quest", endpoint: "manhwa/solo-leveling/chapter-4" },
    { name: "Chapter 5 - E-Rank Hunter", endpoint: "manhwa/solo-leveling/chapter-5" },
    { name: "Chapter 6 - The Raid Begins", endpoint: "manhwa/solo-leveling/chapter-6" },
    { name: "Chapter 7 - I'm Used To It", endpoint: "manhwa/solo-leveling/chapter-7" },
    { name: "Chapter 8 - Arise", endpoint: "manhwa/solo-leveling/chapter-8" },
  { name: "Chapter 9 - The Demon Castle", endpoint: "manhwa/solo-leveling/chapter-9" },
    { name: "Chapter 10 - I Need A Healer", endpoint: "manhwa/solo-leveling/chapter-10" },
  ],
};

export const MOCK_CHAPTER_DETAIL = {
  title: "Solo Leveling - Chapter 1: Prologue",
  image: Array.from({ length: 12 }, (_, i) =>
    `https://picsum.photos/seed/nirvana-ch${i + 1}/800/1200`
  ),
};
