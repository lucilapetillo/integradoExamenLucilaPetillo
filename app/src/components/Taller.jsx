function Taller({ taller, onClick }) {

    return (

        <li
            onClick={() => onClick(taller.id)}
            style={{
                cursor: "pointer",
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px"
            }}
        >

            <strong>{taller.nombre}</strong>

            <br />

            <span>costo: ${taller.costo}</span>

        </li>

    );

}

export default Taller;