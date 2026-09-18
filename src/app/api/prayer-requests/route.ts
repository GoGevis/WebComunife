import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const prayers = await prisma.prayerRequest.findMany({
      where: { isPublic: true },
      orderBy: { createdAt: 'desc' },
      take: 100, // Limit to 100 recent prayers for performance
    });
    
    // Format to match what the frontend expects
    const formattedPrayers = prayers.map(p => ({
      id: p.id,
      author: p.name || 'Anónimo',
      text: p.request,
      count: 0 // Mock count for now, could add to DB later
    }));

    return NextResponse.json(formattedPrayers);
  } catch (error) {
    console.error('Error fetching prayers:', error);
    return NextResponse.json({ error: 'Error fetching prayers' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    if (!body.nombre || !body.peticion) {
      return NextResponse.json({ status: 'error', message: 'Faltan campos requeridos' }, { status: 400 });
    }

    const newPrayer = await prisma.prayerRequest.create({
      data: {
        name: body.nombre,
        request: body.peticion,
        isPublic: true
      }
    });

    return NextResponse.json({ 
      status: 'success', 
      data: {
        id: newPrayer.id,
        author: newPrayer.name,
        text: newPrayer.request,
        count: 0
      }
    });
  } catch (error) {
    console.error('Error creating prayer:', error);
    return NextResponse.json({ status: 'error', message: 'Error interno del servidor' }, { status: 500 });
  }
}
