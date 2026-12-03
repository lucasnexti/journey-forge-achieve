// Shared redaction for knowledge retrieved by the assistant.
const KEEP_EMAILS = new Set(["suporte@nexti.com", "universidade@nexti.com", "rh@nexti.com"]);
const KEEP_PHONES = new Set(["4831121123"]);
export function redactPersonalData(text: string): string {
  return text
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (m) => KEEP_EMAILS.has(m.toLowerCase()) ? m : "[e-mail oculto]")
    .replace(/\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g, "[CNPJ oculto]")
    .replace(/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b|\b\d{11}\b(?=\D|$)/g, (m) => KEEP_PHONES.has(m) ? m : "[CPF oculto]")
    .replace(/(?:\+?55\s?)?\(?\b\d{2}\)?\s?9?\d{4}[-\s]?\d{4}\b/g, (m) => KEEP_PHONES.has(m.replace(/\D/g, "").slice(-10)) ? m : "[telefone oculto]");
}