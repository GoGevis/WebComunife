import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { email, versiculo, referencia } = await request.json();

    if (!email || !versiculo || !referencia) {
      return NextResponse.json({ ok: false, error: "Faltan datos requeridos" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // HTML para el usuario con su versículo
    const htmlUsuario = `
      <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eaeaea; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #0f172a; padding: 30px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Tu Versículo del Día</h1>
        </div>
        <div style="padding: 30px; background-color: #f8fafc; text-align: center;">
          <p style="font-size: 16px; color: #475569; margin-bottom: 20px;">¡Hola! Aquí tienes la promesa que Dios tiene para ti hoy:</p>
          <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #3b82f6; border-radius: 4px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
            <p style="font-size: 18px; font-style: italic; color: #1e293b; margin-top: 0;">"${versiculo}"</p>
            <p style="font-size: 14px; font-weight: bold; color: #3b82f6; margin-bottom: 0;">— ${referencia}</p>
          </div>
          <p style="font-size: 14px; color: #64748b; margin-top: 30px;">Esperamos que esta palabra bendiga tu vida. ¡Te esperamos en nuestros servicios!</p>
        </div>
        <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #94a3b8;">
          <p style="margin: 0;">Comunife y Sabiduría | Iglesia Cristiana</p>
        </div>
      </div>
    `;

    // Solo se envía al usuario que lo solicitó
    await transporter.sendMail({
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to: email,
      subject: `Tu Versículo del Día – ${referencia}`,
      html: htmlUsuario,
    });

    // Opcional: También enviar un aviso al administrador (si la iglesia quiere llevar un registro de correos)
    const htmlAdmin = `
      <h3>Solicitud de Versículo del Día</h3>
      <p><strong>Correo:</strong> ${email}</p>
      <p><strong>Versículo entregado:</strong> ${referencia}</p>
    `;

    await transporter.sendMail({
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `Nuevo correo guardado (Versículo del Día)`,
      html: htmlAdmin,
    });

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    console.error("Error enviando versículo:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}
