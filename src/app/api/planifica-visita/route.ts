import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { nombre, email, telefono, cantidad, mensaje, origen } = data;

    if (!email) {
      return NextResponse.json({ ok: false, error: 'Correo electrónico no válido' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: Number(process.env.SMTP_PORT) === 465, 
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const htmlAdmin = `
    <!DOCTYPE html>
    <html lang="es">
    <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
    <body style="margin:0;font-family:'Segoe UI',Tahoma,sans-serif;background:#f1f5f9;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:24px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 40px rgba(15,23,42,0.08);">
    <tr><td style="background:linear-gradient(135deg,#10b981 0%,#059669 100%);padding:28px 24px;text-align:center;">
    <h1 style="margin:0;color:#fff;font-size:1.5rem;font-weight:700;">¡Alguien planificó su visita!</h1>
    <p style="margin:8px 0 0;color:rgba(255,255,255,0.95);font-size:0.95rem;">Origen: ${origen || 'Formulario Web'}</p>
    </td></tr>
    <tr><td style="padding:24px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
    <tr><td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;width:160px;">Nombre</td><td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${nombre || '-'}</td></tr>
    <tr><td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;">Correo</td><td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${email}</td></tr>
    <tr><td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;">Teléfono</td><td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${telefono || '-'}</td></tr>
    <tr><td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;">Acompañantes</td><td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${cantidad || 'Voy solo'}</td></tr>
    <tr><td style="padding:12px 16px;color:#64748b;">Mensaje</td><td style="padding:12px 16px;color:#0f172a;">${mensaje ? String(mensaje).replace(/\n/g, '<br>') : '-'}</td></tr>
    </table>
    <p style="margin:20px 0 0;color:#94a3b8;font-size:0.85rem;">Enviado el · ${new Date().toLocaleString('es-CO')}</p>
    </td></tr>
    </table>
    </body>
    </html>`;

    await transporter.sendMail({
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      replyTo: email,
      to: process.env.ADMIN_EMAIL,
      subject: `Planifica Visita – ${nombre || ''}`,
      html: htmlAdmin,
    });

    // 2. Correo de confirmación para el Usuario
    const htmlUser = `
    <!DOCTYPE html>
    <html lang="es">
    <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
    <body style="margin:0;font-family:'Segoe UI',Tahoma,sans-serif;background:#f1f5f9;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:24px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 40px rgba(15,23,42,0.08);">
    <tr><td style="background:linear-gradient(135deg,#10b981 0%,#059669 100%);padding:28px 24px;text-align:center;">
    <h1 style="margin:0;color:#fff;font-size:1.5rem;font-weight:700;">¡Te esperamos con los brazos abiertos!</h1>
    </td></tr>
    <tr><td style="padding:24px;">
    <p style="color:#0f172a;font-size:1rem;line-height:1.5;">Hola ${nombre || 'amigo(a)'},</p>
    <p style="color:#475569;font-size:1rem;line-height:1.5;">Qué alegría saber que nos visitarás. Hemos reservado tu aviso y nuestro equipo de bienvenida estará atento para recibirte y hacerte sentir en casa.</p>
    <p style="color:#475569;font-size:1rem;line-height:1.5;">Si tienes alguna duda antes de tu visita, no dudes en responder a este correo.</p>
    <p style="margin:30px 0 0;color:#94a3b8;font-size:0.85rem;text-align:center;">Comunife y Sabiduría<br/>Este es un mensaje automático.</p>
    </td></tr>
    </table>
    </body>
    </html>`;

    await transporter.sendMail({
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to: email,
      subject: `¡Prepárate para tu visita a Comunife!`,
      html: htmlUser,
    });

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    console.error('Error enviando correo de planifica visita:', error);
    return NextResponse.json({ ok: false, error: error.message || 'Error al enviar' }, { status: 500 });
  }
}
