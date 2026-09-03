import 
{ Header, 
  Hero, 
  Features, 
  MoreInformation, 
  Testimonials,
  Form,
  Footer
} from "./components"

function App() {

  return (
    <main className='m-auto'> 
      <section className='bg-Navy-850 p-6 h-[420px] relative md:h-[640px]'>
      <Header />
      <img 
      src="./public/images/illustration-intro.png" 
      alt="Introduction"
      className="relative z-10 mt-12 w-[320px] md: md:w-[450px] mx-auto"
      />
      <img
      className="absolute bottom-0 left-0 w-full xl:hidden" 
      src="./public/images/bg-curvy-mobile.svg" 
      alt="Curvy mobile" 
      />

      <img
      className="absolute bottom-0 left-0 w-full xl:block" 
      src="./public/images/bg-curvy-desktop.svg" 
      alt="Curvy desktop"
      />
      </section>
        
      <section className='bg-Navy-900 p-6 pb-[300px]'>
          <Hero />
          <Features />
          <MoreInformation />
          <Testimonials />
      </section>

      <section className="bg-Navy-950 p-6 relative">
        <Form/>
      </section>
      <Footer/>
    </main>
  )
}

export default App
