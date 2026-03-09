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
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  required?: boolean;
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
        className="w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-colors"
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
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  className?: string;
  required?: boolean;
}) {
  return (
    <div className={className}>
      <FieldLabel required={required}>{label}</FieldLabel>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-colors"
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

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="inline-flex items-center gap-1.5 text-sm cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 accent-pink-600 rounded"
      />
      <span>{label}</span>
    </label>
  );
}

/* ─── Form state ─── */

interface AltaSeguimientoData {
  // A. Identificación
  folioPaciente: string;
  campanaAliado: string;
  fechaAlta: string;
  responsableNombre: string;
  responsableArea: string;

  // B. Datos del paciente
  nombres: string;
  apellidos: string;
  edadOFechaNac: string;
  telefonoPrincipal: string;
  telefonoAlterno: string;
  correoElectronico: string;
  medioContacto: string;

  // C. Motivo
  motivoPrincipal: string;
  motivoOtroEspecificar: string;
  biradsInicial: string;
  fechaEstudioPrevio: string;
  observacionesClinicas: string;

  // D. Siguiente estudio
  siguienteEstudio: string;
  siguienteEstudioOtro: string;
  prioridadEstudio: string;
  fechaSugeridaLimite: string;
  lugarSugerido: string;

  // E. Costo y pago
  costoEstimado: string;
  costoConfirmado: string;
  quienCubreCosto: string;
  estatusPago: string;
  notasCostoPago: string;

  // F. Contacto
  estatusContacto: string;
  cuandoContactar: string;
  canalContacto: string;
  numeroCorreoUsar: string;
  guionMensaje: string;

  // G. Validación
  consentimientoContacto: string;
  confirmacionDatos: boolean;
}

const initialData: AltaSeguimientoData = {
  folioPaciente: "",
  campanaAliado: "",
  fechaAlta: new Date().toISOString().slice(0, 10),
  responsableNombre: "",
  responsableArea: "",

  nombres: "",
  apellidos: "",
  edadOFechaNac: "",
  telefonoPrincipal: "",
  telefonoAlterno: "",
  correoElectronico: "",
  medioContacto: "",

  motivoPrincipal: "",
  motivoOtroEspecificar: "",
  biradsInicial: "",
  fechaEstudioPrevio: "",
  observacionesClinicas: "",

  siguienteEstudio: "",
  siguienteEstudioOtro: "",
  prioridadEstudio: "",
  fechaSugeridaLimite: "",
  lugarSugerido: "",

  costoEstimado: "",
  costoConfirmado: "",
  quienCubreCosto: "",
  estatusPago: "",
  notasCostoPago: "",

  estatusContacto: "",
  cuandoContactar: "",
  canalContacto: "",
  numeroCorreoUsar: "",
  guionMensaje: "",

  consentimientoContacto: "",
  confirmacionDatos: false,
};

/* ─── Component ─── */

export default function AltaSeguimientoForm({
  onVolver,
}: {
  onVolver: () => void;
}) {
  const [form, setForm] = useState<AltaSeguimientoData>(initialData);

  function u<K extends keyof AltaSeguimientoData>(
    field: K,
    value: AltaSeguimientoData[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    alert(
      "Alta de seguimiento guardada. Se enviará una notificación al equipo de FUCAM para su seguimiento.",
    );

    console.log("Alta seguimiento:", form);

    const raw = localStorage.getItem("fucam-ajustes");
    const ajustes = JSON.parse(raw!);

    await axios.post(ajustes.webhookUrls[1], form);
  }

  function handleReset() {
    setForm({
      ...initialData,
      fechaAlta: new Date().toISOString().slice(0, 10),
    });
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
              Alta de Seguimiento de Paciente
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
        {/* ─── A. Identificación del caso ─── */}
        <SectionTitle>A. Identificación del caso</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            label="Folio del paciente"
            value={form.folioPaciente}
            onChange={(v) => u("folioPaciente", v)}
            required
          />
          <SelectInput
            label="Campaña / Aliado"
            value={form.campanaAliado}
            onChange={(v) => u("campanaAliado", v)}
            options={["AXXA", "SANFER", "SWISS RE", "Otro"]}
          />
          <TextInput
            label="Fecha de alta del seguimiento"
            value={form.fechaAlta}
            onChange={(v) => u("fechaAlta", v)}
            type="date"
          />
          <TextInput
            label="Responsable (nombre)"
            value={form.responsableNombre}
            onChange={(v) => u("responsableNombre", v)}
          />
          <TextInput
            label="Área del responsable"
            value={form.responsableArea}
            onChange={(v) => u("responsableArea", v)}
          />
        </div>

        {/* ─── B. Datos mínimos del paciente ─── */}
        <SectionTitle>B. Datos mínimos del paciente</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            label="Nombre(s)"
            value={form.nombres}
            onChange={(v) => u("nombres", v)}
          />
          <TextInput
            label="Apellido(s)"
            value={form.apellidos}
            onChange={(v) => u("apellidos", v)}
          />
          <TextInput
            label="Edad / Fecha de nacimiento"
            value={form.edadOFechaNac}
            onChange={(v) => u("edadOFechaNac", v)}
            placeholder="Ej: 45 o 1981-03-15"
          />
          <TextInput
            label="Teléfono principal"
            value={form.telefonoPrincipal}
            onChange={(v) => u("telefonoPrincipal", v)}
            type="tel"
          />
          <TextInput
            label="Teléfono alterno (opcional)"
            value={form.telefonoAlterno}
            onChange={(v) => u("telefonoAlterno", v)}
            type="tel"
          />
          <TextInput
            label="Correo electrónico (opcional)"
            value={form.correoElectronico}
            onChange={(v) => u("correoElectronico", v)}
            type="email"
          />
          <SelectInput
            label="Medio de contacto preferido"
            value={form.medioContacto}
            onChange={(v) => u("medioContacto", v)}
            options={["WhatsApp", "Llamada", "SMS", "Correo", "Otro"]}
          />
        </div>

        {/* ─── C. Motivo del seguimiento ─── */}
        <SectionTitle>C. Motivo del seguimiento</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="Motivo principal del seguimiento"
            value={form.motivoPrincipal}
            onChange={(v) => u("motivoPrincipal", v)}
            options={[
              "Entrega/explicación de resultados",
              "Repetición de estudio",
              "Referencia a clínica/servicio",
              "Seguimiento por BI-RADS",
              "Seguimiento por hallazgo clínico",
              "Administrativo (documentos / pago / datos)",
              "Otro (especificar)",
            ]}
          />
          {form.motivoPrincipal === "Otro (especificar)" && (
            <TextInput
              label="Especifique el motivo"
              value={form.motivoOtroEspecificar}
              onChange={(v) => u("motivoOtroEspecificar", v)}
            />
          )}
          <SelectInput
            label="BI-RADS inicial"
            value={form.biradsInicial}
            onChange={(v) => u("biradsInicial", v)}
            options={["0", "1", "2", "3", "4", "5", "6", "No aplica"]}
          />
          <TextInput
            label="Fecha del estudio previo"
            value={form.fechaEstudioPrevio}
            onChange={(v) => u("fechaEstudioPrevio", v)}
            type="date"
          />
          <TextArea
            label="Observaciones clínicas relevantes"
            value={form.observacionesClinicas}
            onChange={(v) => u("observacionesClinicas", v)}
            className="sm:col-span-2"
            rows={2}
          />
        </div>

        {/* ─── D. Siguiente estudio requerido ─── */}
        <SectionTitle>D. Siguiente estudio requerido</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="Siguiente estudio a realizar"
            value={form.siguienteEstudio}
            onChange={(v) => u("siguienteEstudio", v)}
            options={[
              "Mastografía",
              "Ultrasonido",
              "Resonancia",
              "Biopsia",
              "Consulta especialista",
              "Otro (especificar)",
            ]}
          />
          {form.siguienteEstudio === "Otro (especificar)" && (
            <TextInput
              label="Especifique el estudio"
              value={form.siguienteEstudioOtro}
              onChange={(v) => u("siguienteEstudioOtro", v)}
            />
          )}
          <SelectInput
            label="Prioridad del estudio"
            value={form.prioridadEstudio}
            onChange={(v) => u("prioridadEstudio", v)}
            options={["Urgente", "Alta", "Media", "Baja"]}
          />
          <TextInput
            label="Fecha sugerida / límite"
            value={form.fechaSugeridaLimite}
            onChange={(v) => u("fechaSugeridaLimite", v)}
            type="date"
          />
          <SelectInput
            label="Lugar sugerido"
            value={form.lugarSugerido}
            onChange={(v) => u("lugarSugerido", v)}
            options={[
              "Unidad móvil",
              "Sede fija",
              "Referido externo",
              "Por definir",
            ]}
          />
        </div>

        {/* ─── E. Costo y pago ─── */}
        <SectionTitle>E. Costo y pago</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            label="Costo estimado del siguiente estudio ($)"
            value={form.costoEstimado}
            onChange={(v) => u("costoEstimado", v)}
            type="number"
            placeholder="0.00"
          />
          <SelectInput
            label="¿El costo ya está confirmado?"
            value={form.costoConfirmado}
            onChange={(v) => u("costoConfirmado", v)}
            options={["Sí", "No"]}
          />
          <SelectInput
            label="¿Quién cubre el costo?"
            value={form.quienCubreCosto}
            onChange={(v) => u("quienCubreCosto", v)}
            options={["Paciente", "Aliado", "FUCAM", "Mixto", "Por definir"]}
          />
          <SelectInput
            label="Estatus de pago"
            value={form.estatusPago}
            onChange={(v) => u("estatusPago", v)}
            options={[
              "No aplica",
              "Pendiente",
              "Pagado",
              "Parcial",
              "En validación",
            ]}
          />
          <TextArea
            label="Notas de costo/pago (opcional)"
            value={form.notasCostoPago}
            onChange={(v) => u("notasCostoPago", v)}
            className="sm:col-span-2"
            rows={2}
          />
        </div>

        {/* ─── F. Contacto ─── */}
        <SectionTitle>F. Contacto</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="Estatus de contacto actual"
            value={form.estatusContacto}
            onChange={(v) => u("estatusContacto", v)}
            options={[
              "No contactado",
              "Ya contactado",
              "Se contactará hoy",
              "Se contactará después",
            ]}
          />
          <TextInput
            label="¿Cuándo se planea contactar?"
            value={form.cuandoContactar}
            onChange={(v) => u("cuandoContactar", v)}
            type="datetime-local"
          />
          <SelectInput
            label="Canal de contacto a usar"
            value={form.canalContacto}
            onChange={(v) => u("canalContacto", v)}
            options={["WhatsApp", "Llamada", "SMS", "Correo", "Otro"]}
          />
          <TextInput
            label="Número / correo a usar"
            value={form.numeroCorreoUsar}
            onChange={(v) => u("numeroCorreoUsar", v)}
            placeholder="Se autollena según datos del paciente"
          />
          <TextArea
            label="Guion breve / mensaje a enviar (opcional)"
            value={form.guionMensaje}
            onChange={(v) => u("guionMensaje", v)}
            className="sm:col-span-2"
            rows={3}
          />
        </div>

        {/* ─── G. Validación final ─── */}
        <SectionTitle>G. Validación final</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="¿Se cuenta con consentimiento para contacto y seguimiento?"
            value={form.consentimientoContacto}
            onChange={(v) => u("consentimientoContacto", v)}
            options={["Sí", "No"]}
            required
          />
          <div className="flex items-end pb-1">
            <Checkbox
              label="Revisé folio, contacto y estudio requerido"
              checked={form.confirmacionDatos}
              onChange={(v) => u("confirmacionDatos", v)}
            />
          </div>
        </div>

        {/* ─── Botones ─── */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <button
            type="submit"
            className="flex-1 bg-pink-700 hover:bg-pink-800 text-white font-bold py-2.5 rounded-lg transition-colors text-sm cursor-pointer shadow-sm"
          >
            Guardar alta de seguimiento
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
