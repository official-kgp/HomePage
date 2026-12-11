export type Release = {
  title: string;
  artist: string;
  kind: 'solo' | 'unit';
  date: string;
  image: string;
  url: string;
};

export const officialMusicUrl = 'https://hololive.hololivepro.com/music/';
export const irohaArt = 'https://hololive.hololivepro.com/wp-content/uploads/2020/07/bg_Kazama-Iroha_01-768x1195.png';

// Source: hololive official talent page (hololive.hololivepro.com/talents/kazama-iroha/).
export const releases: Release[] = [
  { title: 'カイセイノウタ', artist: '風真いろは', kind: 'solo', date: '2026-12-01', image: 'https://hololive.hololivepro.com/wp-content/uploads/2026/12/SongofRebirth.png', url: 'https://hololive.hololivepro.com/music/876/' },
  { title: 'Watcha Gatcha!!!!!!!!', artist: 'hololive 5th Generation, 秘密結社holoX', kind: 'unit', date: '2026-08-26', image: 'https://hololive.hololivepro.com/wp-content/uploads/2026/08/WatchaGatcha.png', url: 'https://hololive.hololivepro.com/music/801/' },
  { title: '夢色ワンダー', artist: 'hololive IDOL PROJECT', kind: 'unit', date: '2026-07-24', image: 'https://hololive.hololivepro.com/wp-content/uploads/2026/07/yumeirowonder.png', url: 'https://hololive.hololivepro.com/music/782/' },
  { title: '風向きエントロピー', artist: '風真いろは', kind: 'solo', date: '2026-06-19', image: 'https://hololive.hololivepro.com/wp-content/uploads/2026/06/Entropyofwinddirection.png', url: 'https://hololive.hololivepro.com/music/764/' },
  { title: 'BEEP BEEP', artist: 'Hoshimatic Project', kind: 'unit', date: '2026-04-18', image: 'https://hololive.hololivepro.com/wp-content/uploads/2026/04/BEEPBEEP.png', url: 'https://hololive.hololivepro.com/music/724/' },
  { title: 'Secret ORDER', artist: '秘密結社holoX', kind: 'unit', date: '2026-04-08', image: 'https://hololive.hololivepro.com/wp-content/uploads/2026/04/SecretORDER.png', url: 'https://hololive.hololivepro.com/music/025/' },
  { title: 'ドリームキャッチピュアいろは！', artist: '風真いろは', kind: 'solo', date: '2026-04-01', image: 'https://hololive.hololivepro.com/wp-content/uploads/2026/04/DreamCatchPureIroha.png', url: 'https://hololive.hololivepro.com/music/736/' },
  { title: '暁闇エクスデス', artist: '秘密結社holoX', kind: 'unit', date: '2025-12-02', image: 'https://hololive.hololivepro.com/wp-content/uploads/2025/12/GyouanXdeath.png', url: 'https://hololive.hololivepro.com/music/680/' },
  { title: 'Private EyeZ', artist: '秘密結社holoX 鷹嶺ルイ×風真いろは', kind: 'unit', date: '2025-11-21', image: 'https://hololive.hololivepro.com/wp-content/uploads/2025/11/PrivateEyeZ.png', url: 'https://hololive.hololivepro.com/music/677/' },
  { title: 'あずいろ BESTIE DAYS', artist: 'AZKi×風真いろは', kind: 'unit', date: '2025-09-18', image: 'https://hololive.hololivepro.com/wp-content/uploads/2025/09/AZUIROBESTIEDAYS.png', url: 'https://hololive.hololivepro.com/music/642/' },
  { title: 'ホントノワタシ', artist: '風真いろは', kind: 'solo', date: '2025-06-19', image: 'https://hololive.hololivepro.com/wp-content/uploads/2025/06/MyTrueSelf.png', url: 'https://hololive.hololivepro.com/music/585/' },
  { title: '君にしか読めない手紙', artist: '風真いろは', kind: 'solo', date: '2025-06-15', image: 'https://hololive.hololivepro.com/wp-content/uploads/2025/06/Aletteronlyyoucanread.png', url: 'https://hololive.hololivepro.com/music/584/' },
  { title: 'ハードモード', artist: '風真いろは', kind: 'solo', date: '2024-12-01', image: 'https://hololive.hololivepro.com/wp-content/uploads/2024/12/Hardmode.png', url: 'https://hololive.hololivepro.com/music/491/' },
  { title: '暁光クロニクル', artist: '秘密結社holoX', kind: 'unit', date: '2024-11-19', image: 'https://hololive.hololivepro.com/wp-content/uploads/2024/11/GyoukouChronicle.png', url: 'https://hololive.hololivepro.com/music/505/' },
  { title: 'GET THE CROWN', artist: 'Hoshimatic Project', kind: 'unit', date: '2024-11-08', image: 'https://hololive.hololivepro.com/wp-content/uploads/2024/11/GETTHECROWN.png', url: 'https://hololive.hololivepro.com/music/497/' },
  { title: 'ちょ～ゆめドデッカい！', artist: '秘密結社holoX', kind: 'unit', date: '2024-07-13', image: 'https://hololive.hololivepro.com/wp-content/uploads/2024/07/ChoYumeDodekkai.png', url: 'https://hololive.hololivepro.com/music/440/' },
  { title: 'Dreamy Sky', artist: '風真いろは', kind: 'solo', date: '2024-06-19', image: 'https://hololive.hololivepro.com/wp-content/uploads/2024/06/DreamySky.png', url: 'https://hololive.hololivepro.com/music/437/' },
  { title: '魔法少女まじかる☆ござる', artist: '風真いろは', kind: 'solo', date: '2024-06-14', image: 'https://hololive.hololivepro.com/wp-content/uploads/2024/06/MahouShoujo☆MagicalGOZARU.png', url: 'https://hololive.hololivepro.com/music/419/' },
  { title: 'ホロライブ言えるかな？hololive SUPER EXPO 2024 ver.', artist: 'hololive IDOL Project', kind: 'unit', date: '2024-03-15', image: 'https://hololive.hololivepro.com/wp-content/uploads/2024/03/CanYouDothehololive2024.png', url: 'https://hololive.hololivepro.com/music/406/' },
  { title: 'Capture the Moment', artist: 'hololive IDOL PROJECT', kind: 'unit', date: '2024-03-07', image: 'https://hololive.hololivepro.com/wp-content/uploads/2024/03/CapturetheMoment.webp', url: 'https://hololive.hololivepro.com/music/396/' },
  { title: '風を仰ぎし麗容な', artist: '風真いろは', kind: 'solo', date: '2023-12-01', image: 'https://hololive.hololivepro.com/wp-content/uploads/2023/12/kaze.webp', url: 'https://hololive.hololivepro.com/music/364/' },
  { title: 'いろはすてっぷ！', artist: '風真いろは', kind: 'solo', date: '2022-12-01', image: 'https://hololive.hololivepro.com/wp-content/uploads/2022/12/irohastep_jacket.png', url: 'https://hololive.hololivepro.com/music/%E3%81%84%E3%82%8D%E3%81%AF%E3%81%99%E3%81%A6%E3%81%A3%E3%81%B7%EF%BC%81/' },
];
