import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import {
  guardarRegistro,
  obtenerRegistros,
  eliminarRegistro,
  type RegistroGuardado,
} from "../db";

type Vista = "lista" | "formulario" | "ajustes";

interface Ajustes {
  unidadMovil: string;
  evento: string;
  webhookUrls: string[];
}

function cargarAjustes(): Ajustes {
  const defaults: Ajustes = {
    unidadMovil: "",
    evento: "",
    webhookUrls: [
      "http://localhost:5678/webhook-test/5f644234-8f93-4249-b709-5cc3cf6eb090",
      "",
      "",
    ],
  };
  try {
    const raw = localStorage.getItem("fucam-ajustes");
    if (raw) {
      const parsed = JSON.parse(raw);
      const urls = Array.isArray(parsed.webhookUrls)
        ? parsed.webhookUrls
        : parsed.webhookUrl
          ? [parsed.webhookUrl]
          : [];
      return {
        ...defaults,
        ...parsed,
        webhookUrls: [urls[0] ?? "", urls[1] ?? "", urls[2] ?? ""],
      };
    }
  } catch {
    /* ignore */
  }
  return defaults;
}

function guardarAjustes(ajustes: Ajustes) {
  localStorage.setItem("fucam-ajustes", JSON.stringify(ajustes));
}

interface FormData {
  // Header
  unidadMovil: string;
  evento: string;
  numeroPaciente: string;
  fecha: string;

  // Datos personales
  apellidoPaterno: string;
  apellidoMaterno: string;
  nombres: string;
  fechaNacimiento: string;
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
  traumatismoSi: boolean;
  traumatismoNo: boolean;
  traumatismoCuando: string;

  // Fecha último estudio
  fechaUltimoEstudio: string;
}

const initialFormData: FormData = {
  unidadMovil: "",
  evento: "",
  numeroPaciente: "",
  fecha: "",
  apellidoPaterno: "",
  apellidoMaterno: "",
  nombres: "",
  fechaNacimiento: "",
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
  traumatismoSi: false,
  traumatismoNo: false,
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

function calcularEdad(fechaNacimiento: string): number | null {
  if (!fechaNacimiento) return null;
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const m = hoy.getMonth() - nacimiento.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }
  return edad;
}

function generarFUA(
  unidadMovil: string,
  evento: string,
  numeroPaciente: string,
): string {
  const anio = new Date().getFullYear().toString().slice(-2);
  const um = unidadMovil ? `UM${unidadMovil.padStart(2, "0")}` : "UM00";
  const ev = evento ? `E${evento.padStart(2, "0")}` : "E00";
  const pac = numeroPaciente ? numeroPaciente.padStart(3, "0") : "000";
  return `FUC${anio}${um}${ev}${pac}`;
}

export default function MamografiaForm() {
  const [vista, setVista] = useState<Vista>("lista");
  const [registros, setRegistros] = useState<RegistroGuardado[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(initialFormData);
  const [cargando, setCargando] = useState(false);
  const [ajustes, setAjustes] = useState<Ajustes>(cargarAjustes);

  const fua = generarFUA(form.unidadMovil, form.evento, form.numeroPaciente);
  const edadCalculada = calcularEdad(form.fechaNacimiento);

  const cargarRegistros = useCallback(async () => {
    setCargando(true);
    try {
      const datos = await obtenerRegistros();
      setRegistros(datos);
    } catch (err) {
      console.error("Error cargando registros:", err);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarRegistros();
  }, [cargarRegistros]);

  function update<K extends keyof FormData>(field: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function nuevoRegistro() {
    // Fecha de hoy en formato YYYY-MM-DD
    const hoy = new Date().toISOString().slice(0, 10);

    // Calcular siguiente número de paciente
    let maxNum = 0;
    for (const reg of registros) {
      const d = reg.data as FormData;
      const n = parseInt(d.numeroPaciente, 10);
      if (!isNaN(n) && n > maxNum) maxNum = n;
    }
    const siguienteNum = (maxNum + 1).toString();

    setForm({
      ...initialFormData,
      fecha: hoy,
      numeroPaciente: siguienteNum,
      unidadMovil: ajustes.unidadMovil,
      evento: ajustes.evento,
    });
    setEditandoId(null);
    setVista("formulario");
  }

  function editarRegistro(reg: RegistroGuardado) {
    setForm({ ...initialFormData, ...(reg.data as FormData) });
    setEditandoId(reg.id ?? null);
    setVista("formulario");
  }

  async function handleEliminar(id: number) {
    if (!confirm("¿Está seguro de eliminar este registro?")) return;
    try {
      await eliminarRegistro(id);
      await cargarRegistros();
    } catch (err) {
      console.error("Error eliminando:", err);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      const registro: RegistroGuardado = {
        ...(editandoId ? { id: editandoId } : {}),
        createdAt: "",
        updatedAt: "",
        data: { ...form },
      };
      await guardarRegistro(registro);

      alert(
        editandoId
          ? "Registro actualizado correctamente."
          : "Registro guardado correctamente.",
      );
      await cargarRegistros();
      setVista("lista");
      setForm(initialFormData);
      setEditandoId(null);
    } catch (err) {
      console.error("Error guardando:", err);
      alert("Error al guardar el registro.");
    }
  }

  function handleReset() {
    setForm(initialFormData);
  }

  function volverALista() {
    setVista("lista");
    setForm(initialFormData);
    setEditandoId(null);
  }

  // ===================== VISTA LISTA =====================
  if (vista === "lista") {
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
              <p className="text-pink-100 text-sm">Radiología e Imagen</p>
              <p className="text-pink-100 text-sm font-medium">
                Registros de Estudios Mamográficos
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setVista("ajustes")}
                className="bg-white/20 hover:bg-white/30 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm cursor-pointer"
              >
                ⚙ Ajustes
              </button>
              <button
                type="button"
                onClick={nuevoRegistro}
                className="bg-white text-pink-700 font-semibold py-2 px-5 rounded-lg hover:bg-pink-50 transition-colors text-sm cursor-pointer shadow-sm"
              >
                + Nuevo registro
              </button>
            </div>
          </div>
        </div>

        <div className="p-5">
          {cargando ? (
            <p className="text-center text-gray-500 py-8">
              Cargando registros...
            </p>
          ) : registros.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg mb-2">
                No hay registros guardados
              </p>
              <p className="text-gray-400 text-sm mb-5">
                Cree un nuevo registro para comenzar.
              </p>
              <button
                type="button"
                onClick={nuevoRegistro}
                className="bg-pink-700 hover:bg-pink-800 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm cursor-pointer"
              >
                + Crear primer registro
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm text-gray-500 mb-3">
                {registros.length} registro{registros.length !== 1 ? "s" : ""}{" "}
                guardado{registros.length !== 1 ? "s" : ""}
              </p>
              {[...registros]
                .sort(
                  (a, b) =>
                    new Date(b.updatedAt).getTime() -
                    new Date(a.updatedAt).getTime(),
                )
                .map((reg) => {
                  const d = reg.data as FormData;
                  const nombre =
                    [d.nombres, d.apellidoPaterno, d.apellidoMaterno]
                      .filter(Boolean)
                      .join(" ") || "Sin nombre";
                  const folio = generarFUA(
                    d.unidadMovil,
                    d.evento,
                    d.numeroPaciente,
                  );
                  return (
                    <div
                      key={reg.id}
                      className="border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center gap-3 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 truncate">
                          {nombre}
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mt-1">
                          <span className="font-mono text-pink-700 font-medium">
                            {folio}
                          </span>
                          {d.fecha && <span>Fecha: {d.fecha}</span>}
                          {d.telefonoCelular && (
                            <span>Tel: {d.telefonoCelular}</span>
                          )}
                          <span>
                            Guardado:{" "}
                            {new Date(reg.updatedAt).toLocaleString("es-MX")}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => editarRegistro(reg)}
                          className="bg-pink-700 hover:bg-pink-800 text-white text-xs font-semibold py-1.5 px-4 rounded-md transition-colors cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => reg.id && handleEliminar(reg.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold py-1.5 px-4 rounded-md transition-colors border border-red-200 cursor-pointer"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  );
                })}
              <button
                type="button"
                onClick={async () => {
                  // Verificar conexión real haciendo un fetch pequeño
                  try {
                    await fetch("https://www.google.com/favicon.ico", {
                      mode: "no-cors",
                      cache: "no-store",
                    });
                  } catch {
                    alert(
                      "No tienes conexión a internet. Conéctate e intenta de nuevo.",
                    );
                    return;
                  }
                  if (
                    !confirm(
                      `¿Está seguro de subir ${registros.length} registro(s) a la nube? Se eliminarán de este dispositivo después de subirlos.`,
                    )
                  )
                    return;
                  try {
                    await axios.post(ajustes.webhookUrls[0], registros);

                    // Borrar todos los registros de IndexedDB
                    for (const reg of registros) {
                      if (reg.id) await eliminarRegistro(reg.id);
                    }
                    await cargarRegistros();

                    alert(
                      `${registros.length} registro(s) subidos a la nube y eliminados localmente.`,
                    );
                  } catch {
                    alert("Error al subir registros a la nube.");
                  }
                }}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm cursor-pointer"
              >
                Subir a base de datos
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ===================== VISTA AJUSTES =====================
  if (vista === "ajustes") {
    return (
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="bg-linear-to-r from-pink-700 to-pink-600 text-white p-5">
          <div className="flex items-center gap-4">
            <div className="shrink-0 bg-white rounded-full w-12 h-12 flex items-center justify-center">
              <span className="text-pink-700 font-black text-sm">⚙</span>
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold">Ajustes</h1>
              <p className="text-pink-100 text-sm">
                Configuración de la unidad
              </p>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <TextInput
            label="Unidad Móvil (número)"
            value={ajustes.unidadMovil}
            onChange={(v) =>
              setAjustes((prev) => ({ ...prev, unidadMovil: v }))
            }
            placeholder="Ej: 3"
          />
          <TextInput
            label="Evento (número)"
            value={ajustes.evento}
            onChange={(v) => setAjustes((prev) => ({ ...prev, evento: v }))}
            placeholder="Ej: 5"
          />
          <TextInput
            label="URL del webhook 1 (POST)"
            value={ajustes.webhookUrls[0] ?? ""}
            onChange={(v) =>
              setAjustes((prev) => {
                const urls = [...(prev.webhookUrls ?? []), "", "", ""];
                urls[0] = v;
                return { ...prev, webhookUrls: urls.slice(0, 3) };
              })
            }
            placeholder="https://..."
          />
          <TextInput
            label="URL del webhook 2 (POST)"
            value={ajustes.webhookUrls[1] ?? ""}
            onChange={(v) =>
              setAjustes((prev) => {
                const urls = [...(prev.webhookUrls ?? []), "", "", ""];
                urls[1] = v;
                return { ...prev, webhookUrls: urls.slice(0, 3) };
              })
            }
            placeholder="https://..."
          />
          <TextInput
            label="URL del webhook 3 (POST)"
            value={ajustes.webhookUrls[2] ?? ""}
            onChange={(v) =>
              setAjustes((prev) => {
                const urls = [...(prev.webhookUrls ?? []), "", "", ""];
                urls[2] = v;
                return { ...prev, webhookUrls: urls.slice(0, 3) };
              })
            }
            placeholder="https://..."
          />
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                guardarAjustes(ajustes);
                setVista("lista");
              }}
              className="flex-1 bg-pink-700 hover:bg-pink-800 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm cursor-pointer"
            >
              Guardar ajustes
            </button>
            <button
              type="button"
              onClick={() => {
                setAjustes(cargarAjustes());
                setVista("lista");
              }}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm border border-gray-300 cursor-pointer"
            >
              Cancelar
            </button>
          </div>

          {ajustes.unidadMovil || ajustes.evento ? (
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">
                Vista previa del folio:
              </p>
              <span className="text-base font-bold text-pink-800 tracking-wider font-mono">
                {generarFUA(ajustes.unidadMovil, ajustes.evento, "001")}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  // ===================== VISTA FORMULARIO =====================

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
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-xl font-bold">FUCAM, A.C.</h1>
            <p className="text-pink-100 text-sm">Radiología e Imagen</p>
            <p className="text-pink-100 text-sm font-medium">
              {editandoId ? "Editando Registro" : "Nuevo Estudio Mamográfico"}
            </p>
          </div>
          <button
            type="button"
            onClick={volverALista}
            className="bg-white/20 hover:bg-white/30 text-white font-semibold py-2 px-5 rounded-lg transition-colors text-sm cursor-pointer"
          >
            ← Volver a lista
          </button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* ===== DATOS ADMINISTRATIVOS ===== */}
        <div className="grid grid-cols-2 gap-3">
          <TextInput
            label="# Paciente en evento"
            value={form.numeroPaciente}
            onChange={(v) => update("numeroPaciente", v)}
            placeholder="Ej: 12"
          />
          <TextInput
            label="Fecha"
            type="date"
            value={form.fecha}
            onChange={(v) => update("fecha", v)}
          />
        </div>

        {/* FUA generado automáticamente */}
        <div className="bg-pink-50 border border-pink-200 rounded-lg p-3 flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-gray-700">
            Folio FUA:
          </span>
          <span className="text-base font-bold text-pink-800 tracking-wider font-mono">
            {fua}
          </span>
          <span className="text-[11px] text-gray-500">
            | UM: {form.unidadMovil || "—"} | Evento: {form.evento || "—"}
          </span>
          <span className="text-[11px] text-gray-500 ml-auto">
            Generado automáticamente
          </span>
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
            <div>
              <FieldLabel>Edad</FieldLabel>
              <p className="w-full border border-gray-200 rounded-md px-2.5 py-1.5 text-sm bg-gray-100 text-gray-700">
                {edadCalculada !== null ? `${edadCalculada} años` : "—"}
              </p>
            </div>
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
                    if (v) {
                      update("retraccionPielSi", false);
                      update("retraccionPielCuando", "");
                    }
                  }}
                />
                {form.retraccionPielSi && (
                  <TextInput
                    label="Fecha de inicio/detección"
                    type="date"
                    value={form.retraccionPielCuando}
                    onChange={(v) => update("retraccionPielCuando", v)}
                    className="flex-1 min-w-35"
                  />
                )}
              </div>
            </div>

            {/* Traumatismo */}
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/50">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Traumatismo (golpe)
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Checkbox
                  label="Sí"
                  checked={form.traumatismoSi}
                  onChange={(v) => {
                    update("traumatismoSi", v);
                    if (v) update("traumatismoNo", false);
                  }}
                />
                <Checkbox
                  label="No"
                  checked={form.traumatismoNo}
                  onChange={(v) => {
                    update("traumatismoNo", v);
                    if (v) {
                      update("traumatismoSi", false);
                      update("traumatismoCuando", "");
                    }
                  }}
                />
                {form.traumatismoSi && (
                  <TextInput
                    label="Fecha del traumatismo"
                    type="date"
                    value={form.traumatismoCuando}
                    onChange={(v) => update("traumatismoCuando", v)}
                    className="flex-1 min-w-35"
                  />
                )}
              </div>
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

        {/* ===== BOTONES ===== */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 bg-pink-700 hover:bg-pink-800 active:bg-pink-900 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm cursor-pointer"
          >
            {editandoId ? "Actualizar registro" : "Guardar registro"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm border border-gray-300 cursor-pointer"
          >
            Limpiar formulario
          </button>
          <button
            type="button"
            onClick={volverALista}
            className="flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm border border-gray-300 cursor-pointer"
          >
            Cancelar
          </button>
        </div>
      </div>
    </form>
  );
}
