import type { ComQuem, Estilo, Texto } from "./tipos";

// Duas formas de filtrar, em vez de uma lista só: "com quem você vem" e
// "o que você quer fazer". Misturar as duas numa lista ("aventura" ao lado de
// "casal") faz a pessoa escolher entre coisas que não se excluem.

export type Categoria<T extends string> = {
  id: T;
  rotulo: Texto;
  icone: string; // nome do ícone no FontAwesome (ver components/Icone.tsx)
};

export const comQuem: Categoria<ComQuem>[] = [
  { id: "casal", rotulo: { pt: "Casal", en: "Couples", es: "En pareja" }, icone: "heart" },
  { id: "familia", rotulo: { pt: "Família", en: "Family", es: "En familia" }, icone: "people-roof" },
  { id: "criancas", rotulo: { pt: "Com crianças", en: "With kids", es: "Con niños" }, icone: "child-reaching" },
  { id: "amigos", rotulo: { pt: "Amigos", en: "Friends", es: "Con amigos" }, icone: "user-group" },
  { id: "solo", rotulo: { pt: "Viagem solo", en: "Solo trip", es: "Viaje solo" }, icone: "person-walking-luggage" },
];

export const estilos: Categoria<Estilo>[] = [
  { id: "praia", rotulo: { pt: "Praia", en: "Beach", es: "Playa" }, icone: "umbrella-beach" },
  { id: "mar", rotulo: { pt: "Mar e barco", en: "Sea and boats", es: "Mar y barco" }, icone: "sailboat" },
  { id: "aventura", rotulo: { pt: "Aventura", en: "Adventure", es: "Aventura" }, icone: "person-hiking" },
  { id: "cultura", rotulo: { pt: "Cultura", en: "Culture", es: "Cultura" }, icone: "feather" },
  { id: "noite", rotulo: { pt: "Noite", en: "Nightlife", es: "Noche" }, icone: "moon" },
];
