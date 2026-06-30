function Libro({ libro, onClick }) {

    return (

        <li
            onClick={() => onClick(libro.id)}
            style={{
                cursor: "pointer",
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px"
            }}
        >

            <strong>{libro.titulo}</strong>

            <br />

            <span>Autor: {libro.autor}</span>

        </li>

    );

}

export default Libro;