import axios from "axios";
import { useState } from "react";

/* ─── Tiny reusable UI pieces (same style as MamografiaForm) ─── */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="bg-pink-700 text-white text-center font-bold text-sm py-1.5 px-3 uppercase tracking-wide rounded-md">
      {children}
    </h3>
  );
}

function FieldLabel({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="text-xs font-semibold text-gray-700 mb-0.5 block">
      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className = "",
  required,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className={className}>
      <FieldLabel required={required}>{label}</FieldLabel>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className="w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-colors disabled:bg-gray-100 disabled:text-gray-500"
      />
    </div>
  );
}

function SelectInput({
  label,
  value,
  onChange,
  options,
  className = "",
  required,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  className?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className={className}>
      <FieldLabel required={required}>{label}</FieldLabel>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={disabled}
        className="w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-colors disabled:bg-gray-100 disabled:text-gray-500"
      >
        <option value="">— Seleccione —</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  className = "",
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  rows?: number;
}) {
  return (
    <div className={className}>
      <FieldLabel>{label}</FieldLabel>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-colors resize-y"
      />
    </div>
  );
}

/* ─── Form state ─── */

const RESULTADOS_INTENTO = [
  "Se agendó y no asistió",
  "Sigue sin asistir",
  "Incapacidad para asistir",
  "Se realiza estudio por su cuenta",
  "Teléfono fuera de servicio",
  "Número incorrecto",
  "Número no disponible",
  "No contestan",
  "Manda a buzón",
  "Aún no recoge su resultado",
  "Aún no recoge su mastografía",
  "Se le deja recado",
  "Ella quedó de llamar para agendar",
  "Contacto efectivo (hablé con paciente)",
  "Contacto con familiar / tercero",
  "Otro (especificar)",
];

const RESULTADOS_CONTACTO_EFECTIVO = [
  "Contacto efectivo (hablé con paciente)",
  "Contacto con familiar / tercero",
];

interface RegistroSeguimientoData {
  // A. Intento de contacto
  folioPaciente: string;
  fechaHoraIntento: string;
  canalUsado: string;
  resultadoIntento: string;
  resultadoOtroEspecificar: string;

  // B. Si hubo contacto efectivo
  explicoMotivo: string;
  aceptaEstudio: string;
  fechaTentativaAcordada: string;
  lugarAcordado: string;
  apoyoAdicional: string;

  // C. Agendamiento
  quedoAgendado: string;
  fechaHoraCita: string;
  confirmacionEnviada: string;
  recordatorioProgramado: string;
  fechaRecordatorio: string;

  // D. Próxima acción
  siguientePaso: string;
  fechaProximoIntento: string;
  responsableProximaAccion: string;

  // E. Notas
  comentarios: string;
  evidenciaReferencia: string;
}

const initialData: RegistroSeguimientoData = {
  folioPaciente: "",
  fechaHoraIntento: "",
  canalUsado: "",
  resultadoIntento: "",
  resultadoOtroEspecificar: "",

  explicoMotivo: "",
  aceptaEstudio: "",
  fechaTentativaAcordada: "",
  lugarAcordado: "",
  apoyoAdicional: "",

  quedoAgendado: "",
  fechaHoraCita: "",
  confirmacionEnviada: "",
  recordatorioProgramado: "",
  fechaRecordatorio: "",

  siguientePaso: "",
  fechaProximoIntento: "",
  responsableProximaAccion: "",

  comentarios: "",
  evidenciaReferencia: "",
};

/* ─── Component ─── */

export default function RegistroSeguimientoForm({
  onVolver,
}: {
  onVolver: () => void;
}) {
  const [form, setForm] = useState<RegistroSeguimientoData>(initialData);

  function u<K extends keyof RegistroSeguimientoData>(
    field: K,
    value: RegistroSeguimientoData[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const contactoEfectivo = RESULTADOS_CONTACTO_EFECTIVO.includes(
    form.resultadoIntento,
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Registro seguimiento:", form);

    alert(
      "Registro de seguimiento guardado. Se enviará una notificación al equipo de FUCAM para su seguimiento.",
    );

    const raw = localStorage.getItem("fucam-ajustes");
    const ajustes = JSON.parse(raw!);

    await axios.post(ajustes.webhookUrls[2], form);
  }

  function handleReset() {
    setForm(initialData);
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-pink-700 to-pink-600 text-white p-5">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="shrink-0 bg-white rounded-full w-16 h-16 flex items-center justify-center">
            <span className="text-pink-700 font-black text-lg">FUCAM</span>
          </div>
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-xl font-bold">FUCAM, A.C.</h1>
            <p className="text-pink-100 text-sm">
              Registro del Seguimiento (Resultado de la gestión)
            </p>
          </div>
          <button
            type="button"
            onClick={onVolver}
            className="bg-white/20 hover:bg-white/30 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm cursor-pointer"
          >
            ← Volver
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-5 space-y-5">
        {/* ─── A. Intento de contacto ─── */}
        <SectionTitle>A. Intento de contacto</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            label="Folio del paciente"
            value={form.folioPaciente}
            onChange={(v) => u("folioPaciente", v)}
            required
          />
          <TextInput
            label="Fecha y hora del intento"
            value={form.fechaHoraIntento}
            onChange={(v) => u("fechaHoraIntento", v)}
            type="datetime-local"
            required
          />
          <SelectInput
            label="Canal usado"
            value={form.canalUsado}
            onChange={(v) => u("canalUsado", v)}
            options={["WhatsApp", "Llamada", "SMS", "Correo", "Otro"]}
            required
          />
          <SelectInput
            label="Resultado del intento"
            value={form.resultadoIntento}
            onChange={(v) => u("resultadoIntento", v)}
            options={RESULTADOS_INTENTO}
            required
          />
          {form.resultadoIntento === "Otro (especificar)" && (
            <TextInput
              label="Especifique el resultado"
              value={form.resultadoOtroEspecificar}
              onChange={(v) => u("resultadoOtroEspecificar", v)}
            />
          )}
        </div>

        {/* ─── B. Si hubo contacto efectivo ─── */}
        <SectionTitle>B. Contacto efectivo</SectionTitle>
        {!contactoEfectivo && (
          <p className="text-sm text-gray-400 italic text-center py-2">
            Esta sección se habilita cuando el resultado del intento es
            "Contacto efectivo" o "Contacto con familiar / tercero".
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="¿Se explicó el motivo del seguimiento?"
            value={form.explicoMotivo}
            onChange={(v) => u("explicoMotivo", v)}
            options={["Sí", "No"]}
            disabled={!contactoEfectivo}
          />
          <SelectInput
            label="¿Acepta realizar el siguiente estudio?"
            value={form.aceptaEstudio}
            onChange={(v) => u("aceptaEstudio", v)}
            options={["Sí", "No", "Duda"]}
            disabled={!contactoEfectivo}
          />
          <TextInput
            label="Fecha tentativa acordada"
            value={form.fechaTentativaAcordada}
            onChange={(v) => u("fechaTentativaAcordada", v)}
            type="date"
            disabled={!contactoEfectivo}
          />
          <TextInput
            label="Lugar acordado"
            value={form.lugarAcordado}
            onChange={(v) => u("lugarAcordado", v)}
            placeholder="Ej: Unidad móvil, Sede fija..."
            disabled={!contactoEfectivo}
          />
          <SelectInput
            label="¿Requiere apoyo adicional?"
            value={form.apoyoAdicional}
            onChange={(v) => u("apoyoAdicional", v)}
            options={[
              "Transporte",
              "Información",
              "Financiero",
              "Otro",
              "No requiere",
            ]}
            disabled={!contactoEfectivo}
          />
        </div>

        {/* ─── C. Agendamiento ─── */}
        <SectionTitle>C. Agendamiento</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="¿Quedó agendado?"
            value={form.quedoAgendado}
            onChange={(v) => u("quedoAgendado", v)}
            options={["Sí", "No"]}
          />
          {form.quedoAgendado === "Sí" && (
            <TextInput
              label="Fecha y hora de cita"
              value={form.fechaHoraCita}
              onChange={(v) => u("fechaHoraCita", v)}
              type="datetime-local"
            />
          )}
          <SelectInput
            label="Confirmación enviada"
            value={form.confirmacionEnviada}
            onChange={(v) => u("confirmacionEnviada", v)}
            options={["WhatsApp", "SMS", "Correo", "No aplica"]}
          />
          <div className="flex flex-col gap-2">
            <SelectInput
              label="Recordatorio programado"
              value={form.recordatorioProgramado}
              onChange={(v) => u("recordatorioProgramado", v)}
              options={["Sí", "No"]}
            />
            {form.recordatorioProgramado === "Sí" && (
              <TextInput
                label="Fecha del recordatorio"
                value={form.fechaRecordatorio}
                onChange={(v) => u("fechaRecordatorio", v)}
                type="datetime-local"
              />
            )}
          </div>
        </div>

        {/* ─── D. Próxima acción ─── */}
        <SectionTitle>D. Próxima acción</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="Siguiente paso"
            value={form.siguientePaso}
            onChange={(v) => u("siguientePaso", v)}
            options={[
              "Reintentar contacto",
              "Escalar a supervisor",
              "Cerrar caso (resuelto)",
              "En espera de paciente",
              "En espera de pago/validación",
              "Referencia externa",
              "Otro",
            ]}
          />
          <TextInput
            label="Fecha del próximo intento / acción"
            value={form.fechaProximoIntento}
            onChange={(v) => u("fechaProximoIntento", v)}
            type="date"
          />
          <TextInput
            label="Responsable de la próxima acción"
            value={form.responsableProximaAccion}
            onChange={(v) => u("responsableProximaAccion", v)}
          />
        </div>

        {/* ─── E. Notas ─── */}
        <SectionTitle>E. Notas</SectionTitle>
        <div className="grid grid-cols-1 gap-4">
          <TextArea
            label="Comentarios del seguimiento"
            value={form.comentarios}
            onChange={(v) => u("comentarios", v)}
            rows={4}
          />
          <TextInput
            label="Evidencia / referencia interna (opcional)"
            value={form.evidenciaReferencia}
            onChange={(v) => u("evidenciaReferencia", v)}
            placeholder='Ej: "captura enviada", "ID mensaje WA-12345"'
          />
        </div>

        {/* ─── Botones ─── */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <button
            type="submit"
            className="flex-1 bg-pink-700 hover:bg-pink-800 text-white font-bold py-2.5 rounded-lg transition-colors text-sm cursor-pointer shadow-sm"
          >
            Guardar registro de seguimiento
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-lg transition-colors text-sm cursor-pointer border border-gray-300"
          >
            Limpiar formulario
          </button>
          <button
            type="button"
            onClick={onVolver}
            className="flex-1 bg-white hover:bg-gray-50 text-gray-600 font-semibold py-2.5 rounded-lg transition-colors text-sm cursor-pointer border border-gray-300"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
