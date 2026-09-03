import { features } from "../common/constants"
import type { Feature } from "../types/type"

//En esta parte se dibujan los objeto a partir de su variables xd
export const Features = () => {
  return (
    <div className="grid grid-cols-1 flex flex-col gap-20 mt-[110px] md:grid-cols-2 max-w-[920px] m-auto">
        {
            features.map(({title, description, iconUrl} : Feature) => (
                <div key={title} className="flex flex-col items-center text-center">
                    <img className="mb-6" src={iconUrl} alt={title}/>
                    <div>
                        <h3 className="font-bold mb-2">{title}</h3>
                        <p className="mb-2">{description}</p>
                    </div>
                </div>
            ))
               
            
        }
    </div>
  )
}
