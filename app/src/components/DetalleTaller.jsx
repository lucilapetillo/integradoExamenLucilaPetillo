function DetalleTaller({ taller }) {

    if (!taller) {
        return <p>elecciona un taller para ver su detalle</p>;
    }

    return (

        <div style={{ border: "1px solid #ccc", padding: "15px" }}>

            <h2>Detalle del taller</h2>

            <p><strong>ID:</strong> {taller.id}</p>
            <p><strong>Nombre:</strong> {taller.nombre}</p>
            <p><strong>Profesor:</strong> {taller.profesor}</p>
            <p><strong>Duración:</strong> {taller.duracionMeses} meses</p>
            <p><strong>Costo:</strong> ${taller.costo}</p>
            <p><strong>Día y horario:</strong> {taller.diaHorario}</p>
            <p><strong>Requisitos:</strong> {taller.requisitos}</p>

        </div>

    );

}

export default DetalleTaller;