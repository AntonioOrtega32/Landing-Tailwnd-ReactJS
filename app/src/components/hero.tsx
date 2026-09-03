import { Button } from "./button";

export const Hero = () => {
  return (
    <section className='-mt-18 relative z-10 max-w-[450px] mx-auto md:-mt-40'>
        <h1 className='text-center text-2xl font-Raleway font-bold px-2'>
            Todos tus archivos en un solo lugar, 
            accesibles desde cualquier lugar.
        </h1>
        <p className='text-center text-sm mt-6 px-4'>
            Fylo guarda todos tus archivos más importantes en un solo lugar seguro. Accede a ellos desde donde
            necesites, compártelos y colabora con amigos, familiares y compañeros de trabajo.
        </p>

        <div className='flex justify-center mt-6 mb-10'>
            <Button text="Inicia ahora" styles="w-[240px]" />
        </div>
    </section>
  )
}
