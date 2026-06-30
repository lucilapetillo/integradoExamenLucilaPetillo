import Taller from "./Taller";

function ListaTalleres({ talleres, onSelectTaller }) {

    return (

        <div>

            <h2>talleres</h2>

            {talleres.length === 0 ? (

                <p>no hay talleres para mostrar.</p>

            ) : (

                <ul style={{ listStyle: "none", padding: 0 }}>

                    {talleres.map((taller) => (

                        <Taller
                            key={taller.id}
                            taller={taller}
                            onClick={onSelectTaller}
                        />

                    ))}

                </ul>

            )}

        </div>

    );

}

export default ListaTalleres;