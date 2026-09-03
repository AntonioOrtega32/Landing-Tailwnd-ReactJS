
export const MoreInformation = () => {
    return (
        <div className="mt-40 mb-26 md:flex md:items-center md:gap-4 max-w-[920px] m-auto">
            <img className="mb-12 md:w-[380px]" src="/images/illustration-stay-productive.png"
                alt="illustration stay productive" />

            <div>
                <h2 className="font-bold mb-4">Mantente productivo, donde quiera que estés</h2>
                <p className="text-sm mb-4">
                    Nunca dejes que la ubicación sea un problema al acceder a tus archivos.
                    Fylo cubre todas tus necesidades de almacenamiento de archivos.
                </p>
                <p className="text-sm mb-4">
                    Comparte archivos y carpetas de forma segura con amigos,
                    familiares y compañeros para colaborar en tiempo real.
                    No se requieren archivos adjuntos por correo electrónico.
                </p>

                <a href="#" className="text-teal-200 flex items-center gap-2">
                    <p>Descubre cómo funciona Fylo</p>
                    <img src="/images/icon-arrow.svg" alt="arrow" />
                </a>
            </div>
        </div>
    )
}
