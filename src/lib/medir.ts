// Eventos para a ferramenta de medição (Umami). Enquanto o script dela não está
// no site, nada acontece: a chamada só registra quando window.umami existe.
type Dados = Record<string, string | number | boolean>;

export function registrar(evento: string, dados?: Dados) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: Dados) => void } }).umami?.track(evento, dados);
  } catch {}
}
