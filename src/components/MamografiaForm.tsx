import { useState } from "react";

interface FormData {
  // Header
  unidadMovil: string;
  folio: string;
  fecha: string;
  acc: string;
  id: string;

  // Datos personales
  apellidoPaterno: string;
  apellidoMaterno: string;
  nombres: string;
  fechaNacimiento: string;
  edad: string;
  lugarNacimiento: string;
  direccion: string;
  sedeConvenio: string;
  telefonoCelular: string;
  correoElectronico: string;

  // Motivo de estudio
  motivoPesquisa: boolean;
  motivoSospecha: boolean;
  observaciones: string;

  // Historial familiar
  cancerMamaSi: boolean;
  cancerMamaNo: boolean;
  cancerMamaTiempo: string;

  familiarMadreSi: boolean;
  familiarMadreNo: boolean;
  familiarHermanasSi: boolean;
  familiarHermanasNo: boolean;
  familiarTiasSi: boolean;
  familiarTiasNo: boolean;
  familiarHijasSi: boolean;
  familiarHijasNo: boolean;

  senalCicatriz: boolean;
  senalLunar: boolean;
  senalVerrugas: boolean;
  senalPezonAccesorio: boolean;

  // Estudios previos
  estudioBiopsia: boolean;
  estudioAspiracionQuiste: boolean;
  estudioCirugia: boolean;
  estudioRadioterapia: boolean;
  estudioQuimioterapia: boolean;

  // Padecimiento actual - Derecha / Izquierda
  retraccionPezonDerecha: boolean;
  retraccionPezonIzquierda: boolean;
  masaPalpableDerecha: boolean;
  masaPalpableIzquierda: boolean;
  secrecionPezonDerecha: boolean;
  secrecionPezonIzquierda: boolean;
  cambiosPielDerecha: boolean;
  cambiosPielIzquierda: boolean;
  traumatismoDerecha: boolean;
  traumatismoIzquierda: boolean;
  dolorDerecha: boolean;
  dolorIzquierda: boolean;

  // Campos adicionales
  implantesMarariosSi: boolean;
  implantesMariariosNo: boolean;
  secrecionLechosa: boolean;
  secrecionPurulenta: boolean;
  secrecionSanguinolenta: boolean;
  secrecionSerosa: boolean;
  retraccionPielSi: boolean;
  retraccionPielNo: boolean;
  retraccionPielCuando: string;
  traumatismoCuando: string;

  // Fecha último estudio
  fechaUltimoEstudio: string;
}

const initialFormData: FormData = {
  unidadMovil: "",
  folio: "",
  fecha: "",
  acc: "",
  id: "",
  apellidoPaterno: "",
  apellidoMaterno: "",
  nombres: "",
  fechaNacimiento: "",
  edad: "",
  lugarNacimiento: "",
  direccion: "",
  sedeConvenio: "",
  telefonoCelular: "",
  correoElectronico: "",
  motivoPesquisa: false,
  motivoSospecha: false,
  observaciones: "",
  cancerMamaSi: false,
  cancerMamaNo: false,
  cancerMamaTiempo: "",
  familiarMadreSi: false,
  familiarMadreNo: false,
  familiarHermanasSi: false,
  familiarHermanasNo: false,
  familiarTiasSi: false,
  familiarTiasNo: false,
  familiarHijasSi: false,
  familiarHijasNo: false,
  senalCicatriz: false,
  senalLunar: false,
  senalVerrugas: false,
  senalPezonAccesorio: false,
  estudioBiopsia: false,
  estudioAspiracionQuiste: false,
  estudioCirugia: false,
  estudioRadioterapia: false,
  estudioQuimioterapia: false,
  retraccionPezonDerecha: false,
  retraccionPezonIzquierda: false,
  masaPalpableDerecha: false,
  masaPalpableIzquierda: false,
  secrecionPezonDerecha: false,
  secrecionPezonIzquierda: false,
  cambiosPielDerecha: false,
  cambiosPielIzquierda: false,
  traumatismoDerecha: false,
  traumatismoIzquierda: false,
  dolorDerecha: false,
  dolorIzquierda: false,
  implantesMarariosSi: false,
  implantesMariariosNo: false,
  secrecionLechosa: false,
  secrecionPurulenta: false,
  secrecionSanguinolenta: false,
  secrecionSerosa: false,
  retraccionPielSi: false,
  retraccionPielNo: false,
  retraccionPielCuando: "",
  traumatismoCuando: "",
  fechaUltimoEstudio: "",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="bg-pink-700 text-white text-center font-bold text-sm py-1.5 px-3 uppercase tracking-wide rounded-md">
      {children}
    </h3>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs font-semibold text-gray-700 mb-0.5 block">
      {children}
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
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-colors"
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

export default function MamografiaForm() {
  const [form, setForm] = useState<FormData>(initialFormData);

  function update<K extends keyof FormData>(field: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Form data:", form);
    alert("Formulario guardado correctamente.");
  }

  function handleReset() {
    setForm(initialFormData);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
    >
      {/* ===== HEADER ===== */}
      <div className="bg-linear-to-r from-pink-700 to-pink-600 text-white p-5">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="shrink-0 bg-white rounded-full w-16 h-16 flex items-center justify-center">
            <span className="text-pink-700 font-black text-lg">FUCAM</span>
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-xl font-bold">FUCAM, A.C.</h1>
            <p className="text-pink-100 text-sm">Radiología e Imagen</p>
            <p className="text-pink-100 text-sm font-medium">
              Hoja Clínica de Estudio Mamográfico
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* ===== DATOS ADMINISTRATIVOS ===== */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <TextInput
            label="Unidad Móvil"
            value={form.unidadMovil}
            onChange={(v) => update("unidadMovil", v)}
          />
          <TextInput
            label="Folio"
            value={form.folio}
            onChange={(v) => update("folio", v)}
          />
          <TextInput
            label="Fecha"
            type="date"
            value={form.fecha}
            onChange={(v) => update("fecha", v)}
          />
          <TextInput
            label="ACC"
            value={form.acc}
            onChange={(v) => update("acc", v)}
          />
          <TextInput
            label="ID"
            value={form.id}
            onChange={(v) => update("id", v)}
          />
        </div>

        {/* ===== DATOS PERSONALES ===== */}
        <div>
          <SectionTitle>Datos Personales</SectionTitle>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <TextInput
              label="Apellido paterno"
              value={form.apellidoPaterno}
              onChange={(v) => update("apellidoPaterno", v)}
            />
            <TextInput
              label="Apellido materno"
              value={form.apellidoMaterno}
              onChange={(v) => update("apellidoMaterno", v)}
            />
            <TextInput
              label="Nombre(s)"
              value={form.nombres}
              onChange={(v) => update("nombres", v)}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <TextInput
              label="Fecha de nacimiento"
              type="date"
              value={form.fechaNacimiento}
              onChange={(v) => update("fechaNacimiento", v)}
            />
            <TextInput
              label="Edad"
              type="number"
              value={form.edad}
              onChange={(v) => update("edad", v)}
            />
            <TextInput
              label="Lugar de nacimiento"
              value={form.lugarNacimiento}
              onChange={(v) => update("lugarNacimiento", v)}
            />
            <TextInput
              label="Dirección"
              value={form.direccion}
              onChange={(v) => update("direccion", v)}
            />
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <TextInput
              label="SEDE / Convenio"
              value={form.sedeConvenio}
              onChange={(v) => update("sedeConvenio", v)}
            />
            <TextInput
              label="Teléfono / Celular"
              type="tel"
              value={form.telefonoCelular}
              onChange={(v) => update("telefonoCelular", v)}
            />
            <TextInput
              label="Correo electrónico"
              type="email"
              value={form.correoElectronico}
              onChange={(v) => update("correoElectronico", v)}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-gray-500 italic">
            En caso de no contar con correo, usted autoriza que el envío de sus
            resultados sea al siguiente correo, en el entendido de la
            responsabilidad que conlleva.
          </p>
        </div>

        {/* ===== MOTIVO DE ESTUDIO ===== */}
        <div>
          <SectionTitle>Motivo de Estudio</SectionTitle>
          <div className="mt-3 flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-5">
              <Checkbox
                label="Pesquisa"
                checked={form.motivoPesquisa}
                onChange={(v) => update("motivoPesquisa", v)}
              />
              <Checkbox
                label="Sospecha"
                checked={form.motivoSospecha}
                onChange={(v) => update("motivoSospecha", v)}
              />
            </div>
            <div className="flex-1">
              <FieldLabel>Observaciones</FieldLabel>
              <textarea
                value={form.observaciones}
                onChange={(e) => update("observaciones", e.target.value)}
                rows={2}
                className="w-full border border-gray-300 rounded-md px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white resize-y"
              />
            </div>
          </div>
        </div>

        {/* ===== HISTORIAL FAMILIAR DE CÁNCER DE MAMA ===== */}
        <div>
          <SectionTitle>Historial Familiar de Cáncer de Mama</SectionTitle>
          <div className="mt-3 space-y-4">
            {/* Cancer personal */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/50">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                ¿Ha tenido usted cáncer de mama?
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Checkbox
                  label="Sí"
                  checked={form.cancerMamaSi}
                  onChange={(v) => {
                    update("cancerMamaSi", v);
                    if (v) update("cancerMamaNo", false);
                  }}
                />
                <Checkbox
                  label="No"
                  checked={form.cancerMamaNo}
                  onChange={(v) => {
                    update("cancerMamaNo", v);
                    if (v) update("cancerMamaSi", false);
                  }}
                />
                <TextInput
                  label="Hace cuánto tiempo"
                  value={form.cancerMamaTiempo}
                  onChange={(v) => update("cancerMamaTiempo", v)}
                  className="flex-1 min-w-45"
                />
              </div>
            </div>

            {/* Familiares */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/50">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Familiar con cáncer de mama
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  {
                    label: "Madre",
                    si: "familiarMadreSi" as const,
                    no: "familiarMadreNo" as const,
                  },
                  {
                    label: "Hermanas",
                    si: "familiarHermanasSi" as const,
                    no: "familiarHermanasNo" as const,
                  },
                  {
                    label: "Tías maternas",
                    si: "familiarTiasSi" as const,
                    no: "familiarTiasNo" as const,
                  },
                  {
                    label: "Hijas",
                    si: "familiarHijasSi" as const,
                    no: "familiarHijasNo" as const,
                  },
                ].map(({ label, si, no }) => (
                  <div
                    key={label}
                    className="border border-gray-200 rounded-md p-2 bg-white"
                  >
                    <p className="text-xs font-semibold text-gray-600 mb-1">
                      {label}
                    </p>
                    <div className="flex gap-3">
                      <Checkbox
                        label="Sí"
                        checked={form[si]}
                        onChange={(v) => {
                          update(si, v);
                          if (v) update(no, false);
                        }}
                      />
                      <Checkbox
                        label="No"
                        checked={form[no]}
                        onChange={(v) => {
                          update(no, v);
                          if (v) update(si, false);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Señales */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/50">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                ¿Tiene alguna señal en mama?
              </p>
              <div className="flex flex-wrap gap-4">
                <Checkbox
                  label="Cicatriz"
                  checked={form.senalCicatriz}
                  onChange={(v) => update("senalCicatriz", v)}
                />
                <Checkbox
                  label="Lunar"
                  checked={form.senalLunar}
                  onChange={(v) => update("senalLunar", v)}
                />
                <Checkbox
                  label="Verrugas"
                  checked={form.senalVerrugas}
                  onChange={(v) => update("senalVerrugas", v)}
                />
                <Checkbox
                  label="Pezón accesorio"
                  checked={form.senalPezonAccesorio}
                  onChange={(v) => update("senalPezonAccesorio", v)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ===== PADECIMIENTO O MOLESTIA ACTUAL EN MAMA ===== */}
        <div>
          <SectionTitle>Padecimiento o Molestia Actual en Mama</SectionTitle>

          {/* Estudios previos */}
          <div className="mt-3 border border-gray-200 rounded-lg p-3 bg-gray-50/50">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Estudios Previos
            </p>
            <div className="flex flex-wrap gap-4">
              <Checkbox
                label="Biopsia"
                checked={form.estudioBiopsia}
                onChange={(v) => update("estudioBiopsia", v)}
              />
              <Checkbox
                label="Aspiración quiste"
                checked={form.estudioAspiracionQuiste}
                onChange={(v) => update("estudioAspiracionQuiste", v)}
              />
              <Checkbox
                label="Cirugía"
                checked={form.estudioCirugia}
                onChange={(v) => update("estudioCirugia", v)}
              />
              <Checkbox
                label="Radioterapia"
                checked={form.estudioRadioterapia}
                onChange={(v) => update("estudioRadioterapia", v)}
              />
              <Checkbox
                label="Quimioterapia"
                checked={form.estudioQuimioterapia}
                onChange={(v) => update("estudioQuimioterapia", v)}
              />
            </div>
          </div>

          {/* Tabla Derecha / Izquierda */}
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-pink-50">
                  <th className="text-left px-3 py-2 border border-gray-200 font-semibold text-gray-700">
                    Síntoma
                  </th>
                  <th className="text-center px-3 py-2 border border-gray-200 font-semibold text-gray-700 w-24">
                    Derecha
                  </th>
                  <th className="text-center px-3 py-2 border border-gray-200 font-semibold text-gray-700 w-24">
                    Izquierda
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    label: "Retracción del pezón",
                    der: "retraccionPezonDerecha" as const,
                    izq: "retraccionPezonIzquierda" as const,
                  },
                  {
                    label: "Masa palpable (nódulo/bolita)",
                    der: "masaPalpableDerecha" as const,
                    izq: "masaPalpableIzquierda" as const,
                  },
                  {
                    label: "Secreción por el pezón",
                    der: "secrecionPezonDerecha" as const,
                    izq: "secrecionPezonIzquierda" as const,
                  },
                  {
                    label: "Cambios en la piel (piel de naranja)",
                    der: "cambiosPielDerecha" as const,
                    izq: "cambiosPielIzquierda" as const,
                  },
                  {
                    label: "Traumatismo (golpe)",
                    der: "traumatismoDerecha" as const,
                    izq: "traumatismoIzquierda" as const,
                  },
                  {
                    label: "Dolor",
                    der: "dolorDerecha" as const,
                    izq: "dolorIzquierda" as const,
                  },
                ].map(({ label, der, izq }, i) => (
                  <tr
                    key={label}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-3 py-2 border border-gray-200 text-gray-700">
                      {label}
                    </td>
                    <td className="text-center border border-gray-200">
                      <input
                        type="checkbox"
                        checked={form[der]}
                        onChange={(e) => update(der, e.target.checked)}
                        className="w-4 h-4 accent-pink-600"
                      />
                    </td>
                    <td className="text-center border border-gray-200">
                      <input
                        type="checkbox"
                        checked={form[izq]}
                        onChange={(e) => update(izq, e.target.checked)}
                        className="w-4 h-4 accent-pink-600"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Campos adicionales */}
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Implantes mamarios */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/50">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Implantes mamarios
              </p>
              <div className="flex gap-4">
                <Checkbox
                  label="Sí"
                  checked={form.implantesMarariosSi}
                  onChange={(v) => {
                    update("implantesMarariosSi", v);
                    if (v) update("implantesMariariosNo", false);
                  }}
                />
                <Checkbox
                  label="No"
                  checked={form.implantesMariariosNo}
                  onChange={(v) => {
                    update("implantesMariariosNo", v);
                    if (v) update("implantesMarariosSi", false);
                  }}
                />
              </div>
            </div>

            {/* Tipo de secreción */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/50">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Tipo de secreción
              </p>
              <div className="flex flex-wrap gap-3">
                <Checkbox
                  label="Lechosa"
                  checked={form.secrecionLechosa}
                  onChange={(v) => update("secrecionLechosa", v)}
                />
                <Checkbox
                  label="Purulenta"
                  checked={form.secrecionPurulenta}
                  onChange={(v) => update("secrecionPurulenta", v)}
                />
                <Checkbox
                  label="Sanguinolenta"
                  checked={form.secrecionSanguinolenta}
                  onChange={(v) => update("secrecionSanguinolenta", v)}
                />
                <Checkbox
                  label="Serosa"
                  checked={form.secrecionSerosa}
                  onChange={(v) => update("secrecionSerosa", v)}
                />
              </div>
            </div>

            {/* Retracción de piel */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/50">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Retracción de piel
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Checkbox
                  label="Sí"
                  checked={form.retraccionPielSi}
                  onChange={(v) => {
                    update("retraccionPielSi", v);
                    if (v) update("retraccionPielNo", false);
                  }}
                />
                <Checkbox
                  label="No"
                  checked={form.retraccionPielNo}
                  onChange={(v) => {
                    update("retraccionPielNo", v);
                    if (v) update("retraccionPielSi", false);
                  }}
                />
                <TextInput
                  label="¿Cuándo?"
                  value={form.retraccionPielCuando}
                  onChange={(v) => update("retraccionPielCuando", v)}
                  className="flex-1 min-w-35"
                />
              </div>
            </div>

            {/* Traumatismo cuándo */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/50">
              <TextInput
                label="Traumatismo (golpe) — ¿Cuándo?"
                value={form.traumatismoCuando}
                onChange={(v) => update("traumatismoCuando", v)}
              />
            </div>
          </div>
        </div>

        {/* ===== FECHA ÚLTIMO ESTUDIO ===== */}
        <div>
          <SectionTitle>
            Fecha de Último Estudio de Mastografía Realizado
          </SectionTitle>
          <div className="mt-3 max-w-xs">
            <TextInput
              label="Fecha"
              type="date"
              value={form.fechaUltimoEstudio}
              onChange={(v) => update("fechaUltimoEstudio", v)}
            />
          </div>
        </div>

        {/* ===== CONSENTIMIENTO ===== */}
        <div>
          <SectionTitle>
            Consentimiento al Aviso de Privacidad y Corresponsabilidad
          </SectionTitle>
          <div className="mt-3 text-[11px] text-gray-600 leading-relaxed bg-gray-50 border border-gray-200 rounded-lg p-3 max-h-40 overflow-y-auto">
            <p>
              En virtud de que no manifesté mi oposición para que mis datos
              personales sean tratados, en este acto reconozco haber otorgado mi
              consentimiento para ello, siendo válido para todos los servicios
              de trabajo social, campañas de pesquisa, hospitalización,
              quirófanos, medicina nuclear, radioterapia, radiología e imagen,
              quimioterapia, laboratorio de análisis clínico, banco de prótesis
              mamarias, estudios médicos en patología mamaria, maligna y benigna
              en mujeres adultas, investigación y consulta externa, que de ahora
              y adelante reciba de esta institución, independientemente de
              motivo por el cual se me otorguen los mismos.
            </p>
            <p className="mt-2">
              Declaro bajo protesta de decir la verdad que he leído en su
              totalidad el aviso de privacidad y entiendo plenamente su alcance
              y contenido. Por medio del presente otorgo mi consentimiento para
              que FUCAM, A.C. trate mis datos personales y sensibles, y la
              transferencia de estos de acuerdo con el aviso de privacidad.
            </p>
            <p className="mt-2">
              Consulte nuestro aviso de privacidad completo en la siguiente
              página:{" "}
              <a
                href="https://www.fucam.org.mx/aviso-de-privacidad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-700 underline"
              >
                https://www.fucam.org.mx/aviso-de-privacidad
              </a>
            </p>
          </div>
        </div>

        {/* ===== BOTONES ===== */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 bg-pink-700 hover:bg-pink-800 active:bg-pink-900 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm cursor-pointer"
          >
            Guardar formulario
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm border border-gray-300 cursor-pointer"
          >
            Limpiar formulario
          </button>
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <div className="bg-gray-50 border-t border-gray-200 px-5 py-3 text-center text-[10px] text-gray-400">
        F-RD-01 Ver.05 — PROHIBIDA SU REPRODUCCIÓN TOTAL O PARCIAL SIN
        AUTORIZACIÓN DEL RESPONSABLE DE CONTROL DE DOCUMENTOS
        <br />
        Av. Bordo No. 100, Col. Ejido Viejo Santa Úrsula Coapa, Alcaldía
        Coyoacán, CP 04980. Ciudad de México. Tel. 5556780600.
        fucam@fucam.org.mx
      </div>
    </form>
  );
}
