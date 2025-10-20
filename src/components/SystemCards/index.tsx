import { SwordIcon, SkullIcon, RobotIcon, CrosshairIcon } from '@phosphor-icons/react'; 

const systems = [
    {
        id: 1,
        name: "Dungeons & Dragons 5e",
        description: "Aventura medieval, um mundo para interagir com magia e criaturas fantasticas.",
        icon: SwordIcon,
        borderColor: "border-cyan-600", 
        iconColor:"text-cyan-600",
        bgColor: "bg-cyan-600" 
    },
    {
        id: 2,
        name: "Call of Cthulhu 7e",
        description: "Horror cósmico, investigação e tentativas de manter sua propria mente sâ.",
        icon: SkullIcon,
        borderColor: "border-emerald-600", 
        iconColor: "text-emerald-600",
        bgColor: "bg-emerald-600" 
    },
    {
        id: 3,
        name: "Tales From the Loop",
        description:"Ficção cientifica, uma cidade estranha e um bando de crianças pra resolver tudo",
        icon: RobotIcon,
        borderColor: "border-orange-600", 
        iconColor:"text-orange-600",
        bgColor: "bg-orange-600" 
    },
    {
        id: 4,
        name: "Cyberpunk Red",
        description:"Ciberimplantes, corporações e o limite entre o humano e a máquina.",
        icon: CrosshairIcon, 
        borderColor: "border-red-600",
        iconColor: "text-red-600",
        bgColor: "bg-red-600" 
    }
];


const SystemCards = () => {
    return (
        <section id="sistemas" className="py-20 bg-black">
            <div className="container mx-auto px-4">

                <h2 className="text-5xl font-bold text-center text-white mb-16">
                    Sistemas Disponiveis
                </h2>

                {/* ATENÇÃO: Mudança de lg:grid-cols-2 para lg:grid-cols-4 */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {systems.map((system) => (
                        <div
                            key={system.id}
                            className="bg-black p-0 rounded-xl shadow-2xl transition transform hover:scale-[1.02] overflow-hidden border border-gray-900/50" 
                        >
                           
                            <div className={`h-1.5 w-full ${system.borderColor.replace('border-', 'bg-')} rounded-t-xl`}>
                            </div>

                            <div className="flex flex-col items-center p-8">
                                <div className={`mb-4 ${system.iconColor}`}>
                              
                                    <system.icon size={48} weight="fill" /> 
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 text-center">
                                    {system.name}
                                </h3>

                                <p className="text-center text-slate-400 text-sm max-w-xs">
                                    {system.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SystemCards;