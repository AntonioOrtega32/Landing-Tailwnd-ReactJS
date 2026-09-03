interface ButtonProps {
  text: string;
  styles?: string;
}


export const Button = ({text, styles=''}: ButtonProps) => {
  return (
    <button className={`bg-linear-to-b from-Teal-200 to-cyan-500 
    h-12 ${styles} rounded-3xl hover:to-teal-200 cursor-pointer`}>
      {text}
    </button>
  )
}
