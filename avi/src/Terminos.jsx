const Terminos = () => {
  return (
    <main className="container privacy-page">

      {/* CUADRO DEL TITULO */}
      <div className="legal-title-box">
        <h1>Términos y Condiciones</h1>
      </div>

      {/* CUADRO DEL CONTENIDO */}
      <div className="legal-content-box">
        <p>Al utilizar la plataforma AVI, aceptas los siguientes términos:</p>

        <h3>1. Uso de la plataforma</h3>
        <p>La plataforma está diseñada únicamente para orientación vocacional de aspirantes del SENA.</p>

        <h3>2. Responsabilidad</h3>
        <p>AVI ofrece recomendaciones basadas en resultados del test, pero la decisión final es responsabilidad del usuario.</p>

        <h3>3. Modificaciones</h3>
        <p>Nos reservamos el derecho de modificar estos términos en cualquier momento.</p>
      </div>

    </main>
  );
};

export default Terminos;