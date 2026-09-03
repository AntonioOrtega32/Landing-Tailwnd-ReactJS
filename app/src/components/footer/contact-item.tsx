interface Props{
    text:string,
    urlImg: string,
    alt: string;
    styles?: string;
}

export const ContactItem = ({urlImg, text, alt, styles=''}: Props) => {
  return (
    <div className={`flex items-start gap-6 ${styles}`}>
        <img className="mt-1" src={urlImg} alt={alt} />
        <p>{text}</p>
    </div>
  )
}
