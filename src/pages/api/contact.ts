import type { APIRoute } from "astro";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mblpvkny";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const nombre = String(body?.nombre ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const mensaje = String(body?.mensaje ?? "").trim();

    if (!email || !nombre || nombre.length < 2 || mensaje.length < 10) {
      return new Response(
        JSON.stringify({ success: false, message: "Faltan campos obligatorios" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    const payload = {
      nombre,
      email,
      mensaje,
      empresa: body?.empresa ? String(body.empresa) : undefined,
      telefono: body?.telefono ? String(body.telefono) : undefined,
      servicio: body?.servicio ? String(body.servicio) : undefined,
      _subject: "Nuevo contacto desde devint.cl",
    };

    const upstream = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "No se pudo enviar el mensaje. Usa el formulario de contacto.",
        }),
        {
          status: 502,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: "No se pudo procesar el formulario" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};
