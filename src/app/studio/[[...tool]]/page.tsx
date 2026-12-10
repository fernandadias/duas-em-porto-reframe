import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

// O Studio vira uma página só (studio/index.html). Ele navega sozinho no
// navegador; o .htaccess manda qualquer /studio/... para essa página.
export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function PaginaStudio() {
  return <NextStudio config={config} />;
}
