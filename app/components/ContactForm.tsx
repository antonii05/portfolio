"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { PROFILE } from "../data/cv";

export function ContactForm() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalSubject = subject.trim() || "Contacto desde tu portfolio";
    const bodyLines = [
      name.trim() ? `Hola Antonio, soy ${name.trim()}.` : "Hola Antonio,",
      "",
      message.trim(),
    ];
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    window.location.href = mailtoUrl;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-8 space-y-4"
    >
      <div>
        <h3 className="text-lg font-bold text-foreground">
          Enviar un mensaje directo
        </h3>
        <p className="mt-1 text-xs text-(--text-muted)">
          Abrirá tu cliente de correo con el borrador listo para enviar a{" "}
          <span className="font-mono text-(--text-secondary)">
            {PROFILE.email}
          </span>
          .
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-(--text-secondary)">
            Tu nombre
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Laura García"
            className="w-full rounded-xl border border-(--border) bg-(--surface-muted) px-3.5 py-2.5 text-sm text-foreground placeholder:text-(--text-muted) focus:border-(--accent) focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-(--text-secondary)">
            Asunto
          </span>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Oferta laboral / Proyecto"
            className="w-full rounded-xl border border-(--border) bg-(--surface-muted) px-3.5 py-2.5 text-sm text-foreground placeholder:text-(--text-muted) focus:border-(--accent) focus:outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-medium text-(--text-secondary)">
          Mensaje
        </span>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntame brevemente sobre el puesto o proyecto..."
          className="w-full rounded-xl border border-(--border) bg-(--surface-muted) px-3.5 py-2.5 text-sm text-foreground placeholder:text-(--text-muted) focus:border-(--accent) focus:outline-none resize-none"
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-(--accent) px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
      >
        <Send className="h-4 w-4" />
        Preparar correo
      </button>
    </form>
  );
}
