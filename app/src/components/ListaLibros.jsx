import Libro from "./Libro";

function ListaLibros({ libros, onSelectLibro }) {

    return (

        <div>

            <h2>libros</h2>

            {libros.length === 0 ? (

                <p>no hay libros para mostrar</p>

            ) : (

                <ul style={{ listStyle: "none", padding: 0 }}>

                    {libros.map((libro) => (

                        <Libro
                            key={libro.id}
                            libro={libro}
                            onClick={onSelectLibro}
                        />

                    ))}

                </ul>

            )}

        </div>

    );

}

export default ListaLibros;