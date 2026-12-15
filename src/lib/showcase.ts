export type Piece = { id: string; name: string; desc: string; image: string; category: string; price?: number | string };
const U = "https://images.unsplash.com/";
export const showcase: Piece[] = [
  { id: "l1", category: "Light fixtures", name: "Kemi Halo Cascade", desc: "Interlocking rings of warm LED, hung in a slow cascade.", image: U + "photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=1200&q=80" },
  { id: "l2", category: "Light fixtures", name: "Halo Crystal Linear", desc: "A linear crystal channel that runs the length of the ceiling.", image: U + "photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80" },
  { id: "l3", category: "Light fixtures", name: "Cradle Brass Sconce", desc: "Hand-finished, patinated brass for washing a wall in light.", image: U + "photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80" },
  { id: "b1", category: "Bathroom appliances", name: "Thermostatic Cascade Unit", desc: "Multi-zone digital flow control that holds your temperature.", image: U + "photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80" },
  { id: "b2", category: "Bathroom appliances", name: "Aero Matte Basins", desc: "Custom cast-stone basins with a soft matte finish.", image: U + "photo-1595515106878-92b81ac417d8?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=sanibell-bv-7nLG1HDJW2k-unsplash.jpg" },
  { id: "b3", category: "Bathroom appliances", name: "Hydro-Massage Column", desc: "A recessed shower column with high-pressure mist.", image: U + "photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80" },
  { id: "k1", category: "Kitchen appliances", name: "Pro-induction Core Matrix", desc: "A flush-mount induction deck with multiple cooking zones.", image: U + "photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80" },
  { id: "k2", category: "Kitchen appliances", name: "Linear Extraction Plane", desc: "A concealed ceiling hood that clears the whole perimeter.", image: U + "photo-1593853761096-d0423b545cf9?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=julia-i3NR1cnwqUo-unsplash.jpg" },
  { id: "k3", category: "Kitchen appliances", name: "Crystalline Cold Vault", desc: "Integrated, climate-controlled cold storage.", image: U + "photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80" },
];
