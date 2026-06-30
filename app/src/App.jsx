import { useEffect, useState } from "react";
import api from "./api/axios";

import ListaLibros from "./components/ListaLibros";
import DetalleLibro from "./components/DetalleLibro";

import ListaTalleres from "./components/ListaTalleres";
import DetalleTaller from "./components/DetalleTaller";

import "./App.css";

function App() {

    const [libros, setLibros] = useState([]);
    const [talleres, setTalleres] = useState([]);

    const [libroSeleccionado, setLibroSeleccionado] = useState(null);
    const [tallerSeleccionado, setTallerSeleccionado] = useState(null);

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchDatos = async () => {

            try {

                setCargando(true);

                const responseLibros = await api.get("/libros");
                const responseTalleres = await api.get("/talleres");

                setLibros(responseLibros.data.data);
                setTalleres(responseTalleres.data.data);

            } catch (err) {

                console.log(err);
                setError("No se pudieron cargar los datos.");

            } finally {

                setCargando(false);

            }

        };

        fetchDatos();

    }, []);

    const handleSelectLibro = async (id) => {

        try {

            const response = await api.get(`/libros/${id}`);

            setLibroSeleccionado(response.data.data);

        } catch (err) {

            console.log(err);
            setError("No se pudo cargar el libro.");

        }

    };

    const handleSelectTaller = async (id) => {

        try {

            const response = await api.get(`/talleres/${id}`);

            setTallerSeleccionado(response.data.data);

        } catch (err) {

            console.log(err);
            setError("no se pudo cargar el taller.");

        }

    };

    return (

        <div
            className="App"
            style={{
                padding: "20px",
                maxWidth: "1000px",
                margin: "0 auto"
            }}
        >

            <h1>centro cultural</h1>

            {cargando && <p>cargando datos</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            <hr />

            <ListaLibros
                libros={libros}
                onSelectLibro={handleSelectLibro}
            />

            <DetalleLibro
                libro={libroSeleccionado}
            />

            <hr />

            <ListaTalleres
                talleres={talleres}
                onSelectTaller={handleSelectTaller}
            />

            <DetalleTaller
                taller={tallerSeleccionado}
            />

        </div>

    );

}

export default App;