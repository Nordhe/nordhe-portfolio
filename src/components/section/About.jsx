import {RevealOnScroll} from '../RevealOnScroll';
import xLogo from '../../assets/x.png';
import faceLogo from '../../assets/face.png';
import whatLogo from '../../assets/what.jpg';




export const About = ()=>{

   const frontendSkills =[
    "React.js",
    "React-native",
     "Vue",
     "html",
     "CSS",
     "javascript",
     "TailwindCss",
     "Figma",
    ];

    const backendSkills =[
    "Node.js",
    "Django",
     "Mysql", 
     "Postgresql",
     "MongoDB",
    ];


    return <section id="about" className="min-h-screen flex items-center justify-center py-20">
                  <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">About Me</h2>
             <div className=" rounded-xl p-8 border-green/10 border hover:-translate-y-1 transition-all">
                 <p className="text-gray-300 mb-6">Engage and passionate developper with an expertise in building web  and mobile applications and creating innovative solutions.</p> 

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                               <h3 className="text-xl font-bold mb-4"> Frontend </h3>
                               <div className="flex flex-wrap gap-2">
                                    {frontendSkills.map((tech,key) => (
                                        <span 
                                           key={key}
                                        className="bg-blue-500/10 text-blue500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                         hover:shadow-[0_2px_8px_rgba(59,130,247,0.2)] transition                                        
                                        ">
                                           {tech}
                                        </span>
                                    ))}
                               </div>
                        </div>

                         <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                               <h3 className="text-xl font-bold mb-4"> Backend </h3>
                               <div className="flex flex-wrap gap-2">
                                    {backendSkills.map((tech,key) => (
                                        <span 
                                           key={key}
                                        className="bg-blue-500/10 text-blue500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                         hover:shadow-[0_2px_8px_rgba(59,130,2247,0.2)] transition                                        
                                        ">
                                           {tech}
                                        </span>
                                    ))}
                               </div>
                       </div>
                    </div>   
             </div>   

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="p-7 rounded-xl bg-[#10151a] glow-animated-border hover:-translate-y-1 transition-all">
                             <h3 className="text-xl font-bold mb-4"> Education</h3>
                             <ul className="list-disc list-inside text-black space-y-2">
                                <li>
                                    <strong> DUT in software engeneering </strong> - institute university of technologie
                                </li>
                                <li>
                                    <strong> bachelor in software engeneering </strong> - institute university of technologie -[2024/2025]
                                </li>
                                <li>
                                    relevant coursework: security Engineering , data analyst certification,cloud computing certification...
                                </li>
                             </ul>
                        </div>
                        <div className="p-7 rounded-xl bg-[#10151a] glow-animated-border hover:-translate-y-1 transition-all">
                             <h3 className="text-xl font-bold mb-4"> work Experience</h3>
                                <div className="space-y-4 text-black">
                                     <div>
                                        <h4 className="font-semibold"> intern as software developper at Infintytech-SARL</h4>
                                        <p> assisted in building web application for events like (salon des metiers)</p>
                                     </div>

                                     <div>
                                        <h4 className="font-semibold"> worked at  Genuis Home </h4>
                                        <p> i worked as a ui/ux designer.i produced mobile app design </p>
                                     </div>
                                </div>
                        </div>
             </div>
             <p className="text-gray-300 text-center font-bold mb-6 mt-16">to know more bout me click here on my social media acount</p> 
             <div className="flex justify-center items-center gap-8 mt-10">
                    <img src={xLogo} alt="X" className="w-10 h-10 object-contain hover:scale-110 transition" />
                    <img src={faceLogo} alt="Facebook" className="w-10 h-10 object-contain hover:scale-110 transition" />
                    <img src={whatLogo} alt="WhatsApp" className="w-10 h-10 object-contain hover:scale-110 transition" />
                </div>
        </div>
        </RevealOnScroll>
    </section>
}