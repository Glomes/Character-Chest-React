import herobg from '../../utils/hero.png'
import { useNavigate } from 'react-router-dom';
const HeroSection = () => {

  const navigate = useNavigate()

  const goToLobby = () =>{
    navigate("/list")
  }
  return (
    <section className="
        pt-70 pb-40 
        text-white text-center 
        relative 
        bg-gray-900 
        overflow-hidden 
      ">

     
       <div 
         style={{ backgroundImage: `url(${herobg})` }}     className="
           absolute inset-0 
           bg-gray-900 
           bg-cover 
           bg-center 
           bg-no-repeat 
           opacity-50
         " 
       />

      <div className="container mx-auto px-4 relative z-20"> 
        <h2 className="text-5xl md:text-7xl font-extrabold mb-4 font-serif text-white relative z-30">
          Seu Arsenal de Fichas de RPG
        </h2>

        <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white relative z-30">
          Crie, Evolua e Guarde seus personagens de RPG em um só lugar.
        </p>

        <button onClick={goToLobby} className="inline-block bg-red-600 font-bold text-white text-xl px-8 py-4 rounded-lg hover:bg-red-700 transition shadow-lg relative z-30">
            Comece a criar agora!
        </button>
      </div>
    </section>
  );
};

export default HeroSection;