export type Photo = { id: string; title: string; gradient: string };

export const photos: Photo[] = [
  { id: "1", title: "Sunset Drive", gradient: "from-orange-500 to-rose-600" },
  { id: "2", title: "Glacier Lake", gradient: "from-cyan-400 to-blue-600" },
  { id: "3", title: "Forest Mist", gradient: "from-emerald-400 to-teal-700" },
  { id: "4", title: "Neon Alley", gradient: "from-fuchsia-500 to-indigo-600" },
  { id: "5", title: "Desert Dunes", gradient: "from-amber-300 to-orange-600" },
  { id: "6", title: "Night Sky", gradient: "from-indigo-500 to-slate-900" },
  { id: "7", title: "Cherry Blossom", gradient: "from-pink-300 to-rose-500" },
  { id: "8", title: "Northern Lights", gradient: "from-lime-300 to-violet-600" },
];

export const getPhoto = (id: string) => photos.find((p) => p.id === id);
