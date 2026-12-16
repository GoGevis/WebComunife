import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LINK_HEADER = [
  '</llms.txt>; rel="alternate"; type="text/plain"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
].join(", ");

const PAGE_MARKDOWN: Record<string, string> = {
  "/": `# Comunife y Sabiduría | Iglesia Cristiana

> Iglesia Comunidad Cristiana de Fe y Sabiduría ("I.C.F.S."), entidad religiosa sin ánimo de lucro en Bogotá, Colombia (Resolución 1024 de 1998, MinInterior).

## Visión
Traer y dar a conocer la gloria y la presencia de Dios a toda persona.

## Horarios de reunión
- **Domingos**: 10:00 a.m. – 12:00 m. (Presencial en Sede El Campín y online)
- **Miércoles**: 7:00 p.m. (Reunión entre semana por Zoom)

## Ubicación y contacto
- **Dirección**: Calle 63 # 28-48 (frente al Parque El Campín), Bogotá, Colombia
- **Teléfono / WhatsApp**: +57 317 895 4011
- **Correo**: iglesiacomunidadcristianafs@gmail.com

## Enlaces
- [Nosotros](https://comunifeysabiduria.com/nosotros)
- [Planifica tu Visita](https://comunifeysabiduria.com/planifica-visita)
- [¿Eres Nuevo?](https://comunifeysabiduria.com/eres-nuevo)
- [Muro de Oración 3D](https://comunifeysabiduria.com/muro-oracion)
- [Contacto](https://comunifeysabiduria.com/contacto)
- [Aviso Legal y Privacidad](https://comunifeysabiduria.com/aviso-legal)
`,
  "/nosotros": `# Sobre Nosotros | Comunife y Sabiduría

**Iglesia Comunidad Cristiana de Fe y Sabiduría ("I.C.F.S.")** es una entidad religiosa sin ánimo de lucro constituida en Bogotá, Colombia, reconocida mediante Resolución 1024 del 26 de mayo de 1998 del Ministerio del Interior.

## Nuestra Visión
Traer y dar a conocer la gloria y la presencia de Dios a toda persona.

## Sede y Horarios
- **Dirección**: Calle 63 # 28-48 (Sede El Campín), Bogotá, Colombia
- **Domingos**: 10:00 a.m. – 12:00 m.
- **Miércoles**: 7:00 p.m.
`,
  "/contacto": `# Contacto | Comunife y Sabiduría

- **Dirección**: Calle 63 # 28-48, Bogotá, Colombia
- **Teléfono / WhatsApp**: +57 317 895 4011
- **Correo electrónico**: iglesiacomunidadcristianafs@gmail.com
- **Horarios**: Domingos 10:00 a.m. – 12:00 m. | Miércoles 7:00 p.m.
`,
  "/planifica-visita": `# Planifica tu Visita | Comunife y Sabiduría

Te esperamos este domingo de 10:00 a.m. a 12:00 m. en Calle 63 # 28-48, frente al Parque El Campín, Bogotá. Contamos con café de bienvenida, parqueaderos cercanos y ministerio infantil.
`,
  "/eres-nuevo": `# ¿Eres Nuevo? | Comunife y Sabiduría

Queremos conocerte, orar por ti y acompañarte en tus primeros pasos de fe en Comunife y Sabiduría (Calle 63 # 28-48, Bogotá).
`,
  "/aviso-legal": `# Aviso Legal y Política de Privacidad | Comunife y Sabiduría

**Iglesia Comunidad Cristiana de Fe y Sabiduría ("I.C.F.S.")**, entidad religiosa sin ánimo de lucro con Resolución 1024 del 26 de mayo de 1998 (Ministerio del Interior), ubicada en Calle 63 # 28-48, Bogotá, D.C., Colombia. Contacto: iglesiacomunidadcristianafs@gmail.com.
`,
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accept = request.headers.get("accept") || "";

  if (accept.includes("text/markdown") && PAGE_MARKDOWN[pathname]) {
    return new NextResponse(PAGE_MARKDOWN[pathname], {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Vary": "Accept",
        "Link": LINK_HEADER,
      },
    });
  }

  const response = NextResponse.next();
  if (pathname === "/" || PAGE_MARKDOWN[pathname]) {
    response.headers.set("Link", LINK_HEADER);
    response.headers.set("Vary", "Accept");
  }
  return response;
}

export const config = {
  matcher: ["/", "/nosotros", "/contacto", "/planifica-visita", "/eres-nuevo", "/aviso-legal"],
};

