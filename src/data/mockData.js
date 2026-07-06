import ggstLogo from '../assets/GGSTAssets/GGStrive_Logo.png';
import sf6logo from '../assets/SF6Assets/Street_Fighter_6_Logo.png';
import t8logo from '../assets/Tekken8Assets/600px-Tekken-8-logo.png'

export const gamesData = [
  {
    id: "street-fighter-6",
    name: "Street Fighter 6",
    logoUrl: sf6logo,
    characters: [
      { id: "ryu", name: "Ryu", portraitUrl: "https://placehold.co/200x200?text=Ryu" },
      { id: "luke", name: "Luke", portraitUrl: "https://placehold.co/200x200?text=Luke" }
    ]
  },
  {
    id: "guilty-gear-strive",
    name: "Guilty Gear STRIVE",
    logoUrl: ggstLogo,
    characters: [
      { id: "sol-badguy", name: "Sol Badguy", portraitUrl: "https://placehold.co/200x200?text=Sol" },
      { id: "ky-kiske", name: "Ky Kiske", portraitUrl: "https://placehold.co/200x200?text=Ky" }
    ]
  },
  {
    id: "tekken-8",
    name: "Tekken 8",
    logoUrl: t8logo,
    characters: [
      { id: "kazuya", name: "Kazuya", portraitUrl: "https://placehold.co/200x200?text=Kazuya" },
      { id: "jin", name: "Jin", portraitUrl: "https://placehold.co/200x200?text=Jin" }
    ]
  }
];