import { NextResponse } from "next/server";
import versiculosData from "@/data/versiculos.json";

const CHURCH_INFO = {
  name: "Iglesia Comunidad Cristiana de Fe y Sabiduría (Comunife y Sabiduría)",
  legalStatus: "Entidad Religiosa Sin Ánimo de Lucro - Resolución 1024 del 26 de mayo de 1998 (MinInterior)",
  address: "Calle 63 # 28-48, El Campín, Bogotá, Colombia",
  phone: "+57 317 895 4011",
  email: "iglesiacomunidadcristianafs@gmail.com",
  website: "https://comunifeysabiduria.com",
  schedule: {
    sunday: "Domingos 10:00 a.m. - 12:00 m. (Presencial y Online)",
    wednesday: "Miércoles 7:00 p.m. (Reunión de oración y enseñanza)",
  },
};

export async function GET() {
  return NextResponse.json({
    name: "comunife-y-sabiduria-mcp",
    version: "1.0.0",
    protocolVersion: "2025-06-18",
    description: "MCP endpoint público de Comunife y Sabiduría",
    tools: ["get_church_info", "get_daily_verse"],
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id = null, method, params } = body ?? {};

    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-06-18",
          serverInfo: {
            name: "comunife-y-sabiduria-mcp",
            version: "1.0.0",
          },
          capabilities: {
            tools: { listChanged: false },
          },
        },
      });
    }

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          tools: [
            {
              name: "get_church_info",
              description: "Obtiene dirección, contacto y horarios de Comunife y Sabiduría.",
              inputSchema: { type: "object", properties: {} },
            },
            {
              name: "get_daily_verse",
              description: "Obtiene el versículo bíblico del día.",
              inputSchema: { type: "object", properties: {} },
            },
          ],
        },
      });
    }

    if (method === "tools/call") {
      const toolName = params?.name;
      if (toolName === "get_church_info") {
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(CHURCH_INFO, null, 2) }],
          },
        });
      }

      if (toolName === "get_daily_verse") {
        const today = new Date().toISOString().slice(0, 10);
        const list = Array.isArray(versiculosData) ? versiculosData : [];
        const match = list.find((v: { fecha?: string }) => v.fecha === today) ?? list[0] ?? null;
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(match, null, 2) }],
          },
        });
      }

      return NextResponse.json(
        { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${toolName}` } },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 }
    );
  }
}

