function DetalleLibro({ libro }) {

    if (!libro) {
        return <p>selecciona un libro para ver su detalle.</p>;
    }

    return (

        <div style={{ border: "1px solid #ccc", padding: "15px" }}>

            <h2>Detalle del libro</h2>

            <p><strong>ID:</strong> {libro.id}</p>
            <p><strong>Título:</strong> {libro.titulo}</p>
            <p><strong>Autor:</strong> {libro.autor}</p>
            <p><strong>ISBN:</strong> {libro.isbn}</p>
            <p><strong>Páginas:</strong> {libro.paginas}</p>
            <p><strong>Editorial:</strong> {libro.editorial}</p>
            <p><strong>Sinopsis:</strong> {libro.sinopsis}</p>

        </div>

    );

}

export default DetalleLibro;