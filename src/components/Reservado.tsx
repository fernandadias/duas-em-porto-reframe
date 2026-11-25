/**
 * Marca um conteúdo que as clientes ainda vão passar. Fica visível de propósito:
 * na validação, mostra onde falta informação sem parecer texto pronto.
 */
export function Reservado({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`rounded-md border border-dashed border-ambar/70 bg-ambar-claro px-1.5 py-0.5 text-ambar-escuro [box-decoration-break:clone] ${className}`}>
      {children}
    </span>
  );
}
