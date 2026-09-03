
import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "./button"



export const Form = () => {

const [inputValue, setInputValue] = useState<string>('');

const handleSubmit = (e: FormEvent) =>{

  e.preventDefault();
  console.log('Enviado')
}


  return (
    <div className="mb-[300px] absolute top-[-190px] left-0 right-0 mx-auto 
    text-center py-10 px-6 bg-Navy-850 rounded-[9px] w-[336px] md:w-[480px] xl:w-[720px]">

        <h2 className="font-bold mb-4 text-[1.25rem]">Obtén acceso anticipado hoy mismo.</h2>

        <p className="text-sm mb-8">Registrarse solo lleva un minuto y 
            nuestro plan inicial gratuito es sumamente generoso.
            Si tienes alguna pregunta, 
            nuestro equipo de soporte estará encantado de ayudarte.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 xl:flex-row">
            <input 
            onChange={()=>setInputValue}
            className="bg-white rounded-3xl text-black
            placeholder:text-gray-400 text-center h-12 xl:flex-1" 
            type="email" 
            placeholder="email@example.com"
            value={inputValue} />
            <Button styles="xl:w-[200px]" text='Inicia Gratis!'/>
        </form>

    </div>
  )
}
