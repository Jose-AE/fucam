import { useState } from "react";
import "./App.css";
import MamografiaForm from "./components/MamografiaForm";
import AltaSeguimientoForm from "./components/AltaSeguimientoForm";
import RegistroSeguimientoForm from "./components/RegistroSeguimientoForm";
import CapturaClinicaForm from "./components/CapturaClinicaForm";

type Pagina =
  | "mamografia"
  | "altaSeguimiento"
  | "registroSeguimiento"
  | "capturaClinica";

function App() {
  const [pagina, setPagina] = useState<Pagina>("mamografia");

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      {/* Navegación global */}
      <div className="max-w-4xl mx-auto mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setPagina("mamografia")}
          className={`py-2 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
            pagina === "mamografia"
              ? "bg-pink-700 text-white shadow-sm"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
          }`}
        >
          Datos del paciente
        </button>

        <button
          type="button"
          onClick={() => setPagina("capturaClinica")}
          className={`py-2 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
            pagina === "capturaClinica"
              ? "bg-pink-700 text-white shadow-sm"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
          }`}
        >
          Captura Clínica
        </button>
        <button
          type="button"
          onClick={() => setPagina("altaSeguimiento")}
          className={`py-2 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
            pagina === "altaSeguimiento"
              ? "bg-pink-700 text-white shadow-sm"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
          }`}
        >
          Alta de Seguimiento
        </button>
        <button
          type="button"
          onClick={() => setPagina("registroSeguimiento")}
          className={`py-2 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
            pagina === "registroSeguimiento"
              ? "bg-pink-700 text-white shadow-sm"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
          }`}
        >
          Registro de Seguimiento
        </button>
      </div>

      {/* Contenido */}
      {pagina === "mamografia" && <MamografiaForm />}
      {pagina === "altaSeguimiento" && (
        <AltaSeguimientoForm onVolver={() => setPagina("mamografia")} />
      )}
      {pagina === "registroSeguimiento" && (
        <RegistroSeguimientoForm onVolver={() => setPagina("mamografia")} />
      )}
      {pagina === "capturaClinica" && (
        <CapturaClinicaForm onVolver={() => setPagina("mamografia")} />
      )}
    </div>
  );
}

export default App;
