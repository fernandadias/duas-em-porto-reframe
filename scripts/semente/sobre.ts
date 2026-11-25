import type { Texto } from "../../src/content/tipos";

// Bloco "quem somos". No Sanity vira um documento único.
// Fonte: seção "Quem Somos Nós afinal? As Duas em Porto" da página
// duasemporto.com.br/roteiro-de-5-dias-em-porto-seguro-bahia/ (nomes, foto e crédito).
// A frase de cada uma não está na fonte. As de agora são SIMULADAS, para a validação:
// trocar pelas delas. Se um campo voltar a null, o site mostra o espaço marcado como pendente.

export type Socia = {
  nome: string | null;
  frase: Texto | null;
  foto: string | null;
};

export const sobre = {
  /** Foto das duas juntas. null = lugar reservado. */
  foto: "/img/sobre/carla-e-laura.jpg" as string | null,
  fotoAlt: {
    pt: "Carla e Laura, de quepe de marinheiro, na proa de um barco com o mar ao fundo",
    en: "Carla and Laura in sailor caps on the bow of a boat, with the sea behind them",
    es: "Carla y Laura, con gorra de marinero, en la proa de un barco con el mar de fondo",
  } satisfies Texto,
  /** Crédito que acompanha a foto na página de origem. */
  fotoCredito: {
    pt: "Foto: @fernandafotografou, projeto @documentadas",
    en: "Photo: @fernandafotografou, @documentadas project",
    es: "Foto: @fernandafotografou, proyecto @documentadas",
  } satisfies Texto,
  socias: [
    {
      nome: "Carla",
      frase: {
        pt: "Meu passeio do coração é Caraíva: atravessar o rio de canoa e chegar numa vila de areia, sem carro, é outro mundo.",
        en: "Caraíva has my heart: crossing the river by canoe into a sandy village with no cars feels like another world.",
        es: "Mi paseo preferido es Caraíva: cruzar el río en canoa y llegar a un pueblo de arena, sin autos, es otro mundo.",
      },
      foto: null,
    },
    {
      nome: "Laura",
      frase: {
        pt: "Não dá pra ir embora sem o Recife de Fora na maré baixa. Parece que você entrou num aquário.",
        en: "You can't leave without seeing Recife de Fora at low tide. It's like stepping into an aquarium.",
        es: "No te podés ir sin el Recife de Fora con la marea baja. Es como meterse en un acuario.",
      },
      foto: null,
    },
  ] as Socia[],
  /** Parceiros citados na política de passeios do site atual. */
  parceiros: ["Costa Bahia", "Brasil Quadri", "Porto Adventure", "Porto Quadri", "Porto Dive", "Luanda", "Cia do Mar"],
};
