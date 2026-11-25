import type { Lista, Texto } from "../../src/content/tipos";
import type { PacoteV1 as Pacote } from "./tipos-v1";

// Pacotes promocionais das artes delas (válidos até 19/12/2026 ou enquanto durarem as vagas).
// nome = nome de campanha ("De norte a sul"); apelido = linha de apoio ("3 passeios em 3 dias").

const t = (pt: string, en: string, es: string): Texto => ({ pt, en, es });

const incluiPacote: Lista = {
  pt: ["Um passeio por dia", "Transfer de ida e volta saindo do hotel", "Guia de turismo", "4h de permanência na praia"],
  en: ["One tour per day", "Round-trip pickup from your hotel", "Tour guide", "4 hours at the beach"],
  es: ["Un paseo por día", "Traslado de ida y vuelta desde tu hotel", "Guía de turismo", "4 h de permanencia en la playa"],
};

export const pacotes: Pacote[] = [
  {
    slug: "de-norte-a-sul",
    nome: t("De norte a sul", "North to South", "De norte a sur"),
    apelido: t("3 passeios em 3 dias", "3 tours in 3 days", "3 paseos en 3 días"),
    resumo: t(
      "Arraial d'Ajuda, Coroa Vermelha com a aldeia e Trancoso, um passeio por dia.",
      "Arraial d'Ajuda, Coroa Vermelha with the village, and Trancoso, one tour per day.",
      "Arraial d'Ajuda, Coroa Vermelha con la aldea y Trancoso, un paseo por día.",
    ),
    passeios: ["arraial-dajuda", "coroa-vermelha-aldeia", "trancoso"],
    precoAdulto: 245,
    validoAte: "2026-12-19",
    inclui: incluiPacote,
    imagem: "/img/pacotes/00.jpg",
  },
  {
    slug: "nao-pode-faltar",
    nome: t("Não pode faltar", "The must-dos", "Imperdibles"),
    apelido: t("3 passeios em 3 dias", "3 tours in 3 days", "3 paseos en 3 días"),
    resumo: t(
      "Trancoso, Arraial d'Ajuda e Praia do Espelho, um passeio por dia.",
      "Trancoso, Arraial d'Ajuda and Praia do Espelho, one tour per day.",
      "Trancoso, Arraial d'Ajuda y Praia do Espelho, un paseo por día.",
    ),
    passeios: ["trancoso", "arraial-dajuda", "praia-do-espelho"],
    precoAdulto: 285,
    validoAte: "2026-12-19",
    inclui: incluiPacote,
    imagem: "/img/pacotes/01.jpg",
  },
  {
    slug: "descobrindo-porto",
    nome: t("Descobrindo Porto e Cabrália", "Discovering Porto and Cabrália", "Descubriendo Porto y Cabrália"),
    apelido: t("4 passeios em 4 dias", "4 tours in 4 days", "4 paseos en 4 días"),
    resumo: t(
      "Trancoso, Praia do Espelho, Coroa Vermelha com a aldeia e Arraial d'Ajuda, um passeio por dia.",
      "Trancoso, Praia do Espelho, Coroa Vermelha with the village, and Arraial d'Ajuda, one tour per day.",
      "Trancoso, Praia do Espelho, Coroa Vermelha con la aldea y Arraial d'Ajuda, un paseo por día.",
    ),
    passeios: ["trancoso", "praia-do-espelho", "coroa-vermelha-aldeia", "arraial-dajuda"],
    precoAdulto: 360,
    validoAte: "2026-12-19",
    inclui: incluiPacote,
    imagem: "/img/pacotes/02.jpg",
  },
];
