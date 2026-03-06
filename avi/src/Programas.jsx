import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Programas = () => {

  const PROGRAMAS_API = import.meta.env.VITE_API_PROGRAMAS;

  const [programas, setProgramas] = useState([]);
  const [programasOriginales, setProgramasOriginales] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [nivel, setNivel] = useState("");

  const { nombre } = useParams();

  // FUNCIÓN PARA NORMALIZAR TEXTO (QUITA TILDES)
  const normalizar = (texto) => {
    return texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase();
  };

  // CARGAR PROGRAMAS
  useEffect(() => {
    fetch(PROGRAMAS_API)
      .then(res => res.json())
      .then(data => {

        if (nombre) {
          const filtrado = data.filter(p =>
            p.nombre.toLowerCase().replace(/\s+/g, "-") === nombre
          );

          setProgramas(filtrado);
          setProgramasOriginales(filtrado);

        } else {

          setProgramas(data);
          setProgramasOriginales(data);

        }

      })
      .catch(err => console.error(err));
  }, [nombre]);

  // FILTRO BUSQUEDA + NIVEL
  useEffect(() => {

    let filtrados = [...programasOriginales];

    // FILTRO NIVEL
    if (nivel !== "") {
      filtrados = filtrados.filter(p =>
        normalizar(p.nivel) === nivel
      );
    }

    // FILTRO BUSCADOR
    if (busqueda !== "") {
      filtrados = filtrados.filter(p =>
        p.nombre.toLowerCase().includes(busqueda.toLowerCase())
      );
    }

    setProgramas(filtrados);

  }, [busqueda, nivel, programasOriginales]);

  return (
    <main className="programas">

      <h2>Programas del SENA</h2>

      <div className="filters">

        {/* BUSCADOR */}
        <input
          type="text"
          placeholder="Buscar programa..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="buscador"
        />

        {/* FILTRO NIVEL */}
        <select
          className="btnnivel"
          value={nivel}
          onChange={(e) => setNivel(e.target.value)}
        >
          <option value="">Todos los niveles</option>
          <option value="TECNICO">Técnico</option>
          <option value="TECNOLOGO">Tecnólogo</option>
        </select>

      </div>

      <table>
        <thead>
          <tr>
            <th>Nivel</th>
            <th>Nombre del Programa</th>
            <th>Descripción</th>
          </tr>
        </thead>

        <tbody>

          {programas.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No se encontro el programa que desea buscar
              </td>
            </tr>
          ) : (
            programas.map(p => (
              <tr key={p.idPROGRAMA}>
                <td>{p.nivel}</td>
                <td>{p.nombre}</td>
                <td>{p.descripcion}</td>
              </tr>
            ))
          )}

        </tbody>

      </table>

    </main>
  );
};

export default Programas;