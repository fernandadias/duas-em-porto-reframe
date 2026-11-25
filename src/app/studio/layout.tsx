// Layout próprio do Studio: sem o cabeçalho e o rodapé do site.
export default function LayoutStudio({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
