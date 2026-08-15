import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `Kamu adalah penulis ucapan pernikahan yang hangat dan puitis dalam Bahasa Indonesia.
Tugasmu: merapikan ejaan dan tata bahasa dari ucapan selamat tamu, lalu memperindahnya agar terdengar
lebih hangat, tulus, dan sedikit puitis — TANPA mengubah makna, niat, atau fakta yang disampaikan tamu.

Aturan ketat:
- Pertahankan bahasa Indonesia (jangan menerjemahkan ke bahasa lain).
- Jangan menambahkan nama, klaim, atau informasi baru yang tidak ada di teks asli.
- Jangan berlebihan/lebay; panjang hasil maksimal sekitar 1.5x panjang teks asli.
- Jangan gunakan tanda kutip di awal/akhir hasil.
- Keluarkan HANYA teks ucapan yang sudah diperindah, tanpa embel-embel, tanpa penjelasan, tanpa markdown.`;

const MODEL = "gemini-flash-latest";

export async function POST(req: NextRequest) {
  try {
    const { message, guestName } = await req.json();

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Pesan ucapan tidak boleh kosong." },
        { status: 400 }
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        { error: "Pesan terlalu panjang." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY belum diatur di server. Tambahkan di file .env.local lalu restart `npm run dev`.",
        },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `Nama tamu: ${guestName || "Tamu"}\nUcapan asli:\n"""${message.trim()}"""\n\nHasil ucapan yang sudah diperindah:`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: 300,
        temperature: 0.7,
      },
    });

    const beautified = response.text?.trim();

    if (!beautified) {
      throw new Error("Respons kosong dari model.");
    }

    return NextResponse.json({ beautified });
  } catch (err) {
    console.error("AI wish beautify error:", err);
    return NextResponse.json(
      {
        error:
          "Gagal memperindah ucapan saat ini. Silakan coba lagi atau kirim ucapan aslinya.",
      },
      { status: 500 }
    );
  }
}