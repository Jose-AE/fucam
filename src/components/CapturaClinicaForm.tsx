import { useState } from "react";

/* ─── Tiny reusable UI pieces (same style) ─── */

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
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div className={className}>
      <FieldLabel required={required}>{label}</FieldLabel>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-colors resize-y"
      />
    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className="inline-flex items-center gap-1.5 text-sm cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="w-4 h-4 accent-pink-600 rounded"
      />
      <span>{label}</span>
    </label>
  );
}

function RadioGroup({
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
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
        {options.map((o) => (
          <label
            key={o}
            className="inline-flex items-center gap-1.5 text-sm cursor-pointer select-none"
          >
            <input
              type="radio"
              name={label}
              value={o}
              checked={value === o}
              onChange={() => onChange(o)}
              className="w-4 h-4 accent-pink-600"
            />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ─── Helpers ─── */

function InfoBadge({ text }: { text: string }) {
  return (
    <span className="inline-block bg-pink-50 text-pink-700 text-xs font-medium px-2 py-0.5 rounded border border-pink-200">
      {text}
    </span>
  );
}

/* ─── Form data ─── */

interface CapturaClinicaData {
  // 1. Control del estudio
  folioFUA: string;
  fecha: string;
  sedeConvenio: string;
  pacienteEvento: string;
  modalidadMastografia: boolean;
  modalidadUltrasonido: boolean;
  modalidadMastoUltra: boolean;
  modalidadOtro: boolean;
  modalidadOtroTexto: string;
  tipoAtencion: string;
  estudioCompletado: string;
  motivoNoCompletado: string;
  personalEstudio: string;
  radiologoLector: string;
  radiologoCedula: string;

  // 2. Datos técnicos
  calidadEstudio: string;
  causaLimitadaMovimiento: boolean;
  causaLimitadaCompresion: boolean;
  causaLimitadaTecnica: boolean;
  causaLimitadaDensidad: boolean;
  causaLimitadaArtefactos: boolean;
  causaLimitadaEquipo: boolean;
  causaLimitadaOtro: boolean;
  causaLimitadaOtroTexto: string;
  requiereRepeticion: string;
  queSeRequiere: string;
  comparacionPrevios: string;

  // 3. Interpretación radiológica
  densidadMamaria: string;
  hallazgoPrincipal: string;
  hallazgoPrincipalOtroTexto: string;
  lateralidad: string;
  localizacion: string;
  tamano: string;
  descripcionHallazgo: string;
  hallazgosAdicionales: string;

  // 4. BI-RADS final
  biradsFinal: string;
  justificacionDiagnostica: string;
  estudioComplementarioRequerido: string;
  prioridadBirads0: string;
  seguimientoBirads3: string;
  justificacionBirads3: string;
  referenciaBiopsiaBirads45: string;

  // 5. Recomendación y plan
  recomendacionPrincipal: string;
  recomendacionOtroTexto: string;
  prioridadRecomendacion: string;
  requiereEstudioNuevo: string;
  estudioNuevoQue: string;
  requiereSeguimientoCallCenter: string;
  motivoSeguimientoAgendar: boolean;
  motivoSeguimientoConfirmar: boolean;
  motivoSeguimientoEntrega: boolean;
  motivoSeguimientoReferencia: boolean;
  motivoSeguimientoOtro: boolean;

  // 6. Entrega de resultados
  entregaResultadoMismoDia: string;
  canalEntrega: string;
  explicoResultado: string;
  senalesAlarma: string;
  observacionesComunicacion: string;

  // 7. Cierre del registro
  estatusRegistro: string;
  comentariosInternos: string;
  firmaTecnico: string;
  firmaRadiologo: string;
}

const initialData: CapturaClinicaData = {
  folioFUA: "",
  fecha: new Date().toISOString().slice(0, 10),
  sedeConvenio: "",
  pacienteEvento: "",
  modalidadMastografia: false,
  modalidadUltrasonido: false,
  modalidadMastoUltra: false,
  modalidadOtro: false,
  modalidadOtroTexto: "",
  tipoAtencion: "",
  estudioCompletado: "",
  motivoNoCompletado: "",
  personalEstudio: "",
  radiologoLector: "",
  radiologoCedula: "",

  calidadEstudio: "",
  causaLimitadaMovimiento: false,
  causaLimitadaCompresion: false,
  causaLimitadaTecnica: false,
  causaLimitadaDensidad: false,
  causaLimitadaArtefactos: false,
  causaLimitadaEquipo: false,
  causaLimitadaOtro: false,
  causaLimitadaOtroTexto: "",
  requiereRepeticion: "",
  queSeRequiere: "",
  comparacionPrevios: "",

  densidadMamaria: "",
  hallazgoPrincipal: "",
  hallazgoPrincipalOtroTexto: "",
  lateralidad: "",
  localizacion: "",
  tamano: "",
  descripcionHallazgo: "",
  hallazgosAdicionales: "",

  biradsFinal: "",
  justificacionDiagnostica: "",
  estudioComplementarioRequerido: "",
  prioridadBirads0: "",
  seguimientoBirads3: "",
  justificacionBirads3: "",
  referenciaBiopsiaBirads45: "",

  recomendacionPrincipal: "",
  recomendacionOtroTexto: "",
  prioridadRecomendacion: "",
  requiereEstudioNuevo: "",
  estudioNuevoQue: "",
  requiereSeguimientoCallCenter: "",
  motivoSeguimientoAgendar: false,
  motivoSeguimientoConfirmar: false,
  motivoSeguimientoEntrega: false,
  motivoSeguimientoReferencia: false,
  motivoSeguimientoOtro: false,

  entregaResultadoMismoDia: "",
  canalEntrega: "",
  explicoResultado: "",
  senalesAlarma: "",
  observacionesComunicacion: "",

  estatusRegistro: "",
  comentariosInternos: "",
  firmaTecnico: "",
  firmaRadiologo: "",
};

/* ─── Component ─── */

export default function CapturaClinicaForm({
  onVolver,
}: {
  onVolver: () => void;
}) {
  const [form, setForm] = useState<CapturaClinicaData>(initialData);

  function u<K extends keyof CapturaClinicaData>(
    field: K,
    value: CapturaClinicaData[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  /* derived flags */
  const calidadLimitada =
    form.calidadEstudio === "Limitada" ||
    form.calidadEstudio === "No diagnóstica";
  const biradsRequiereComplemento = form.biradsFinal === "0";
  const biradsRequiereSeguimiento6 = form.biradsFinal === "3";
  const biradsRequiereReferencia = ["4A", "4B", "4C", "5", "6"].includes(
    form.biradsFinal,
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Validaciones BI-RADS
    if (biradsRequiereComplemento && !form.estudioComplementarioRequerido) {
      alert(
        "BI-RADS 0: Debe indicar el estudio complementario requerido y prioridad.",
      );
      return;
    }
    if (
      biradsRequiereSeguimiento6 &&
      form.seguimientoBirads3 !== "Sí" &&
      !form.justificacionBirads3
    ) {
      alert(
        "BI-RADS 3: Debe confirmar seguimiento a 6 meses o justificar la diferencia.",
      );
      return;
    }
    if (biradsRequiereReferencia && !form.referenciaBiopsiaBirads45) {
      alert(
        "BI-RADS 4/5/6: Debe indicar referencia/biopsia con prioridad inmediata.",
      );
      return;
    }

    console.log("Captura clínica:", form);
    alert("Captura clínica/técnica guardada (solo UI).");
  }

  function handleReset() {
    setForm({
      ...initialData,
      fecha: new Date().toISOString().slice(0, 10),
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
              Captura Clínica / Técnica e Interpretación Radiológica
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

      <form onSubmit={handleSubmit} className="p-5 space-y-5">
        {/* ═══════════ 1. CONTROL DEL ESTUDIO ═══════════ */}
        <SectionTitle>1. Control del estudio</SectionTitle>
        <p className="text-xs text-gray-500 italic">
          Autocompletar desde el registro previo: Folio FUA, Fecha,
          Sede/Convenio, Paciente.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            label="Folio FUA"
            value={form.folioFUA}
            onChange={(v) => u("folioFUA", v)}
            placeholder="Se autollena desde registro previo"
            required
          />
          <TextInput
            label="Fecha"
            value={form.fecha}
            onChange={(v) => u("fecha", v)}
            type="date"
          />
          <TextInput
            label="Sede / Convenio"
            value={form.sedeConvenio}
            onChange={(v) => u("sedeConvenio", v)}
            placeholder="Se autollena"
          />
          <TextInput
            label="Paciente en evento"
            value={form.pacienteEvento}
            onChange={(v) => u("pacienteEvento", v)}
            placeholder="Se autollena"
          />
        </div>

        <div className="space-y-2">
          <FieldLabel>Modalidad realizada en campaña</FieldLabel>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Checkbox
              label="Mastografía"
              checked={form.modalidadMastografia}
              onChange={(v) => u("modalidadMastografia", v)}
            />
            <Checkbox
              label="Ultrasonido"
              checked={form.modalidadUltrasonido}
              onChange={(v) => u("modalidadUltrasonido", v)}
            />
            <Checkbox
              label="Mastografía + Ultrasonido"
              checked={form.modalidadMastoUltra}
              onChange={(v) => u("modalidadMastoUltra", v)}
            />
            <Checkbox
              label="Otro"
              checked={form.modalidadOtro}
              onChange={(v) => u("modalidadOtro", v)}
            />
          </div>
          {form.modalidadOtro && (
            <TextInput
              label="Especifique modalidad"
              value={form.modalidadOtroTexto}
              onChange={(v) => u("modalidadOtroTexto", v)}
              className="max-w-sm"
            />
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <RadioGroup
            label="Tipo de atención"
            value={form.tipoAtencion}
            onChange={(v) => u("tipoAtencion", v)}
            options={["Tamizaje", "Diagnóstico por síntoma", "Seguimiento"]}
          />
          <SelectInput
            label="¿Se completó el estudio hoy?"
            value={form.estudioCompletado}
            onChange={(v) => u("estudioCompletado", v)}
            options={["Sí", "No"]}
          />
          {form.estudioCompletado === "No" && (
            <SelectInput
              label="Motivo por el que no se completó"
              value={form.motivoNoCompletado}
              onChange={(v) => u("motivoNoCompletado", v)}
              options={[
                "Equipo",
                "Falta de tiempo",
                "Dolor",
                "Paciente no toleró",
                "Otro",
              ]}
            />
          )}
          <TextInput
            label="Personal que realizó el estudio"
            value={form.personalEstudio}
            onChange={(v) => u("personalEstudio", v)}
          />
          <TextInput
            label="Radiólogo lector"
            value={form.radiologoLector}
            onChange={(v) => u("radiologoLector", v)}
          />
          <TextInput
            label="Cédula del radiólogo"
            value={form.radiologoCedula}
            onChange={(v) => u("radiologoCedula", v)}
          />
        </div>

        {/* ═══════════ 2. DATOS TÉCNICOS ═══════════ */}
        <SectionTitle>2. Datos técnicos</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="Calidad del estudio"
            value={form.calidadEstudio}
            onChange={(v) => u("calidadEstudio", v)}
            options={["Adecuada", "Limitada", "No diagnóstica"]}
            required
          />
        </div>

        {calidadLimitada && (
          <div className="space-y-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <FieldLabel>
              Causa de calidad limitada / no diagnóstica (seleccione las que
              apliquen)
            </FieldLabel>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Checkbox
                label="Movimiento"
                checked={form.causaLimitadaMovimiento}
                onChange={(v) => u("causaLimitadaMovimiento", v)}
              />
              <Checkbox
                label="Compresión insuficiente"
                checked={form.causaLimitadaCompresion}
                onChange={(v) => u("causaLimitadaCompresion", v)}
              />
              <Checkbox
                label="Técnica / posicionamiento"
                checked={form.causaLimitadaTecnica}
                onChange={(v) => u("causaLimitadaTecnica", v)}
              />
              <Checkbox
                label="Densidad alta"
                checked={form.causaLimitadaDensidad}
                onChange={(v) => u("causaLimitadaDensidad", v)}
              />
              <Checkbox
                label="Artefactos (implantes, metal, etc.)"
                checked={form.causaLimitadaArtefactos}
                onChange={(v) => u("causaLimitadaArtefactos", v)}
              />
              <Checkbox
                label="Equipo / fallas"
                checked={form.causaLimitadaEquipo}
                onChange={(v) => u("causaLimitadaEquipo", v)}
              />
              <Checkbox
                label="Otro"
                checked={form.causaLimitadaOtro}
                onChange={(v) => u("causaLimitadaOtro", v)}
              />
            </div>
            {form.causaLimitadaOtro && (
              <TextInput
                label="Especifique causa"
                value={form.causaLimitadaOtroTexto}
                onChange={(v) => u("causaLimitadaOtroTexto", v)}
                className="max-w-sm"
              />
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="¿Se requiere repetición o complemento?"
            value={form.requiereRepeticion}
            onChange={(v) => u("requiereRepeticion", v)}
            options={["Sí", "No"]}
          />
          {form.requiereRepeticion === "Sí" && (
            <SelectInput
              label="¿Qué se requiere?"
              value={form.queSeRequiere}
              onChange={(v) => u("queSeRequiere", v)}
              options={[
                "Repetir mastografía",
                "Ultrasonido complementario",
                "Tomosíntesis",
                "Otras proyecciones",
                "Otro",
              ]}
            />
          )}
          <SelectInput
            label="Comparación con estudios previos"
            value={form.comparacionPrevios}
            onChange={(v) => u("comparacionPrevios", v)}
            options={[
              "No refiere",
              "Sí, trae reporte",
              "Sí, trae imágenes",
              "No disponible",
            ]}
          />
        </div>

        {/* ═══════════ 3. INTERPRETACIÓN RADIOLÓGICA ═══════════ */}
        <SectionTitle>3. Interpretación radiológica — Resumen</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="Densidad mamaria"
            value={form.densidadMamaria}
            onChange={(v) => u("densidadMamaria", v)}
            options={[
              "A — Predominantemente grasa",
              "B — Densidades fibroglandulares dispersas",
              "C — Heterogéneamente densa",
              "D — Extremadamente densa",
              "No aplica",
            ]}
          />
          <SelectInput
            label="Hallazgo principal"
            value={form.hallazgoPrincipal}
            onChange={(v) => u("hallazgoPrincipal", v)}
            options={[
              "Sin hallazgos",
              "Masa",
              "Calcificaciones",
              "Asimetría",
              "Distorsión arquitectural",
              "Hallazgo axilar / ganglio",
              "Otro",
            ]}
          />
          {form.hallazgoPrincipal === "Otro" && (
            <TextInput
              label="Especifique hallazgo"
              value={form.hallazgoPrincipalOtroTexto}
              onChange={(v) => u("hallazgoPrincipalOtroTexto", v)}
            />
          )}
          <SelectInput
            label="Lateralidad"
            value={form.lateralidad}
            onChange={(v) => u("lateralidad", v)}
            options={["Derecha", "Izquierda", "Bilateral", "No aplica"]}
          />
          <TextInput
            label="Localización"
            value={form.localizacion}
            onChange={(v) => u("localizacion", v)}
            placeholder="Cuadrante + reloj + distancia al pezón"
          />
          <TextInput
            label="Tamaño (mm/cm)"
            value={form.tamano}
            onChange={(v) => u("tamano", v)}
            placeholder="Ej: 12 mm"
          />
        </div>
        <TextArea
          label="Descripción breve del hallazgo"
          value={form.descripcionHallazgo}
          onChange={(v) => u("descripcionHallazgo", v)}
          placeholder="Forma, márgenes, patrón, etc."
          rows={3}
        />
        <TextArea
          label="Hallazgos adicionales (opcional)"
          value={form.hallazgosAdicionales}
          onChange={(v) => u("hallazgosAdicionales", v)}
          rows={2}
        />

        {/* ═══════════ 4. BI-RADS FINAL ═══════════ */}
        <SectionTitle>4. BI-RADS final</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="BI-RADS final"
            value={form.biradsFinal}
            onChange={(v) => u("biradsFinal", v)}
            options={["0", "1", "2", "3", "4A", "4B", "4C", "5", "6"]}
            required
          />
          <TextArea
            label="Justificación / impresión diagnóstica"
            value={form.justificacionDiagnostica}
            onChange={(v) => u("justificacionDiagnostica", v)}
            rows={2}
            required
          />
        </div>

        {/* Reglas condicionales por BI-RADS */}
        {biradsRequiereComplemento && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg space-y-3">
            <p className="text-xs font-semibold text-blue-700">
              ⚠ BI-RADS 0 — Se requiere estudio complementario
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectInput
                label="Estudio complementario requerido"
                value={form.estudioComplementarioRequerido}
                onChange={(v) => u("estudioComplementarioRequerido", v)}
                options={[
                  "Ultrasonido",
                  "Proyecciones adicionales",
                  "Tomosíntesis",
                  "Resonancia",
                  "Otro",
                ]}
                required
              />
              <SelectInput
                label="Prioridad"
                value={form.prioridadBirads0}
                onChange={(v) => u("prioridadBirads0", v)}
                options={["Inmediata", "1 mes", "3 meses"]}
                required
              />
            </div>
          </div>
        )}

        {biradsRequiereSeguimiento6 && (
          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg space-y-3">
            <p className="text-xs font-semibold text-yellow-700">
              ⚠ BI-RADS 3 — Se recomienda seguimiento a 6 meses
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectInput
                label="¿Se programa seguimiento a 6 meses?"
                value={form.seguimientoBirads3}
                onChange={(v) => u("seguimientoBirads3", v)}
                options={["Sí", "No"]}
                required
              />
              {form.seguimientoBirads3 === "No" && (
                <TextArea
                  label="Justificación (si no se programa a 6 meses)"
                  value={form.justificacionBirads3}
                  onChange={(v) => u("justificacionBirads3", v)}
                  rows={2}
                  required
                />
              )}
            </div>
          </div>
        )}

        {biradsRequiereReferencia && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg space-y-3">
            <p className="text-xs font-semibold text-red-700">
              ⚠ BI-RADS {form.biradsFinal} — Requiere referencia / biopsia con
              prioridad inmediata
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectInput
                label="Referencia / Biopsia programada"
                value={form.referenciaBiopsiaBirads45}
                onChange={(v) => u("referenciaBiopsiaBirads45", v)}
                options={[
                  "Biopsia programada",
                  "Referencia a especialista",
                  "Biopsia + referencia",
                  "Otro",
                ]}
                required
              />
              <div className="flex items-end">
                <InfoBadge text="Prioridad: Inmediata" />
              </div>
            </div>
          </div>
        )}

        {/* ═══════════ 5. RECOMENDACIÓN Y PLAN ═══════════ */}
        <SectionTitle>5. Recomendación y plan</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="Recomendación principal"
            value={form.recomendacionPrincipal}
            onChange={(v) => u("recomendacionPrincipal", v)}
            options={[
              "Alta / rutina (control anual)",
              "Complementar con ultrasonido",
              "Complementar con mastografía / proyecciones adicionales",
              "Seguimiento 6 meses",
              "Biopsia",
              "Referencia a clínica (especificar)",
              "Otro",
            ]}
          />
          {(form.recomendacionPrincipal ===
            "Referencia a clínica (especificar)" ||
            form.recomendacionPrincipal === "Otro") && (
            <TextInput
              label="Especifique recomendación"
              value={form.recomendacionOtroTexto}
              onChange={(v) => u("recomendacionOtroTexto", v)}
            />
          )}
          <SelectInput
            label="Prioridad"
            value={form.prioridadRecomendacion}
            onChange={(v) => u("prioridadRecomendacion", v)}
            options={["Inmediata", "1 mes", "3 meses", "6 meses", "12 meses"]}
          />
          <SelectInput
            label="¿Requiere estudio nuevo?"
            value={form.requiereEstudioNuevo}
            onChange={(v) => u("requiereEstudioNuevo", v)}
            options={["Sí", "No"]}
          />
          {form.requiereEstudioNuevo === "Sí" && (
            <SelectInput
              label="¿Qué necesita?"
              value={form.estudioNuevoQue}
              onChange={(v) => u("estudioNuevoQue", v)}
              options={[
                "Mastografía",
                "Ultrasonido",
                "Biopsia",
                "Consulta",
                "Otro",
              ]}
            />
          )}
          <SelectInput
            label="¿Requiere seguimiento por call center?"
            value={form.requiereSeguimientoCallCenter}
            onChange={(v) => u("requiereSeguimientoCallCenter", v)}
            options={["Sí", "No"]}
          />
        </div>

        {form.requiereSeguimientoCallCenter === "Sí" && (
          <div className="p-3 bg-pink-50 border border-pink-200 rounded-lg space-y-2">
            <FieldLabel>Motivo de seguimiento (seleccione)</FieldLabel>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Checkbox
                label="Agendar estudio complementario"
                checked={form.motivoSeguimientoAgendar}
                onChange={(v) => u("motivoSeguimientoAgendar", v)}
              />
              <Checkbox
                label="Confirmar asistencia"
                checked={form.motivoSeguimientoConfirmar}
                onChange={(v) => u("motivoSeguimientoConfirmar", v)}
              />
              <Checkbox
                label="Entrega/explicación de resultados"
                checked={form.motivoSeguimientoEntrega}
                onChange={(v) => u("motivoSeguimientoEntrega", v)}
              />
              <Checkbox
                label="Referencia y navegación del paciente"
                checked={form.motivoSeguimientoReferencia}
                onChange={(v) => u("motivoSeguimientoReferencia", v)}
              />
              <Checkbox
                label="Otro"
                checked={form.motivoSeguimientoOtro}
                onChange={(v) => u("motivoSeguimientoOtro", v)}
              />
            </div>
          </div>
        )}

        {/* ═══════════ 6. ENTREGA DE RESULTADOS ═══════════ */}
        <SectionTitle>6. Entrega de resultados</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="¿Se entregó resultado el mismo día?"
            value={form.entregaResultadoMismoDia}
            onChange={(v) => u("entregaResultadoMismoDia", v)}
            options={["Sí", "No"]}
          />
          {form.entregaResultadoMismoDia === "No" && (
            <SelectInput
              label="Canal de entrega"
              value={form.canalEntrega}
              onChange={(v) => u("canalEntrega", v)}
              options={[
                "WhatsApp",
                "Correo",
                "Impreso posterior",
                "Llamada",
                "Otro",
              ]}
            />
          )}
          <SelectInput
            label="¿Se explicó a la paciente el resultado y pasos?"
            value={form.explicoResultado}
            onChange={(v) => u("explicoResultado", v)}
            options={["Sí", "No"]}
          />
          <SelectInput
            label="¿Se dieron señales de alarma?"
            value={form.senalesAlarma}
            onChange={(v) => u("senalesAlarma", v)}
            options={["Sí", "No"]}
          />
          <TextArea
            label="Observaciones de comunicación"
            value={form.observacionesComunicacion}
            onChange={(v) => u("observacionesComunicacion", v)}
            className="sm:col-span-2"
            rows={2}
          />
        </div>

        {/* ═══════════ 7. CIERRE DEL REGISTRO ═══════════ */}
        <SectionTitle>7. Cierre del registro</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectInput
            label="Estatus del registro"
            value={form.estatusRegistro}
            onChange={(v) => u("estatusRegistro", v)}
            options={["Borrador", "Finalizado", "Requiere revisión"]}
            required
          />
          <TextArea
            label="Comentarios internos (solo staff)"
            value={form.comentariosInternos}
            onChange={(v) => u("comentariosInternos", v)}
            className="sm:col-span-2"
            rows={3}
          />
          <TextInput
            label="Firma: Técnico (nombre)"
            value={form.firmaTecnico}
            onChange={(v) => u("firmaTecnico", v)}
          />
          <TextInput
            label="Firma: Radiólogo (nombre)"
            value={form.firmaRadiologo}
            onChange={(v) => u("firmaRadiologo", v)}
          />
        </div>

        {/* ─── Botones ─── */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <button
            type="submit"
            className="flex-1 bg-pink-700 hover:bg-pink-800 text-white font-bold py-2.5 rounded-lg transition-colors text-sm cursor-pointer shadow-sm"
          >
            Guardar captura clínica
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
