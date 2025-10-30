import {RevealOnScroll} from '../RevealOnScroll';
import gitLogo from '../../assets/git.png';
export const Projects = () =>{
    return (<section id="projects" className="min-h-screen flrx items-center py-20">
        <RevealOnScroll>
           <div className="max-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center"> Features Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


                    <div className="p-6 rounded-xl border-green/10 border hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[59,130,247,0.2] transition">
                        <h3 className="text-xl font-bold mb-2"> design</h3>
                        <p className="text-gray-400 mb-4"> i create a beatifull design </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["Figma"].map((tech,key) =>(
                                <span   key={key}
                                        className="bg-blue-500/10 text-blue500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                         hover:shadow-[0_2px_8px_rgba(59,130,247,0.1)] transition-all" >
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center ">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colours my-4"> View Project</a>
                        </div>
                    </div>
                      <div className="p-6 rounded-xl border-green/10 border hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[59,130,247,0.2] transition">
                        <h3 className="text-xl font-bold mb-2"> graduation studying group project</h3>
                        <p className="text-gray-400 mb-4"> we builded an impactfull web application in the medical domain</p>
                        <div>
                            {["React","Django"].map((tech,key) =>(
                                <span   key={key}
                                        className="bg-blue-500/10 text-blue500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                         hover:shadow-[0_2px_8px_rgba(59,130,247,0.1)] transition-all" >
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center ">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colours my-4"> View Project</a>
                        </div>
                    </div>
                    <div className="p-6 rounded-xl border-green/10 border hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[59,130,247,0.2] transition">
                        <h3 className="text-xl font-bold mb-2"> e-commerce</h3>
                        <p className="text-gray-400 mb-4"> i built an e-commerce platform to sell electronical devices </p>
                        <div>
                            {["Reactjs","Nodejs"].map((tech,key) =>(
                                <span   key={key}
                                        className="bg-blue-500/10 text-blue500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                         hover:shadow-[0_2px_8px_rgba(59,130,247,0.1)] transition-all" >
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center ">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colours my-4"> View Project</a>
                        </div>
                    </div>
                     <div className="p-6 rounded-xl border-green/10 border hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[59,130,247,0.2] transition">
                        <h3 className="text-xl font-bold mb-2"> web site</h3>
                        <p className="text-gray-400 mb-4"> i built an interesting web site  </p>
                        <div>
                            {["Reactjs"].map((tech,key) =>(
                                <span   key={key}
                                        className="bg-blue-500/10 text-blue500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                         hover:shadow-[0_2px_8px_rgba(59,130,247,0.1)] transition-all" >
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center ">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colours my-4"> View Project</a>
                        </div>
                    </div>
                </div>
                <p className="text-gray-300 text-center font-bold mb-6 mt-16">to see more projects click here on my Github account</p> 
                <div className="flex justify-center items-center gap-8 mt-10">
                                    <img src={gitLogo} alt="X" className="w-10 h-10 object-contain hover:scale-110 transition" />
                                </div>
           </div>
           </RevealOnScroll>
    </section>)
}