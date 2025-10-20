import { SignInIcon, PlusCircleIcon, PenNibIcon, CheckCircleIcon } from '@phosphor-icons/react';
import sheetsImage from '../../utils/sheets.png'
const InstructionsBanner = () => {
    const steps = [
        { icon: SignInIcon, text: "Acesse o App ou Entre na Guilda." },
        { icon: PlusCircleIcon, text: "Na Listagem, clique em '+ Nova Ficha' e escolha o sistema." },
        { icon: PenNibIcon, text: "Preencha os campos e estatísticas do seu personagem." },
        { icon: CheckCircleIcon, text: "Clique em 'Salvar Ficha' para garantir que os dados sejam armazenados." },
    ];

    return (
        <section className="py-16 md:py-20">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="lg:pr-10">
                    <h2
                        className="text-4xl md:text-5xl font-extrabold font-serif mb-6 leading-tight"
                    >
                        Em 4 Passos, Sua Ficha Está Pronta.
                    </h2>

                    <ol className="space-y-5">
                        {steps.map(({ icon: Icon, text }, index) => (
                            <li key={index} className="flex items-start">
                                <div
                                    className="flex-shrink-0 mr-4 p-2 rounded-full shadow-lg"
                                >
                                    <Icon size={20} /> 
                                </div>
                                <p className="text-lg" >
                                    <span className="font-bold mr-1">{index + 1}.</span> {text}
                                </p>
                            </li>
                        ))}
                    </ol>

                    <a
                        href="#app"
                        className="inline-block mt-8 bg-red-600 font-bold text-white text-xl px-8 py-4 rounded-lg hover:bg-red-700 transition shadow-lg relative z-30"
                    >
                        Comece a Criar Agora!
                    </a>
                </div>
                <div className="hidden lg:block">
                    <img
            
                        src={sheetsImage}
                        alt="Exemplo de ficha de personagem de RPG"
                        className="w-full h-auto object-cover rounded-xl shadow-2xl"
                    />
                </div>
            </div>
        </section>
    );
};
export default InstructionsBanner