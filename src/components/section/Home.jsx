import {RevealOnScroll} from '../RevealOnScroll';
import stImg from '../../assets/st.png';

export const Home= () =>{
    return <section id="home" className="min-h-screen flex items-center justify-center relative"> 
    <RevealOnScroll>
    <div className="text-center z-10 px-4">
        <img
                    src={stImg}
                    alt="Ndem Andre Steve"
                    className="mx-auto mb-0 w-33 h-33
                     rounded-full object-cover shadow-lg"
                />
        <h1 className="text-5xl md:text-7xl font-bold  mb-6 bg-gradient-to-r from-blue-500 to-purple-700  bg-clip-text text-transparent leading-right">
            hi, i'm Ndem Andre Steve 
        </h1>


        <p className="text-gray-400 text-lg  mb-8 max-lg mx-auto">
            i'm a fullstack developper who love and work for creative,impactfull,scalable web site
             and mobile app.My point of vue and goal is to build solutions that offer not only beauty, 
             but exeptional quality performances user experiences. 
        </p>
        <div className="flex justify-center space-x-4">
            <a href="#Projects" className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]">view projects</a>
            <a href="#Contact" className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200  hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10">contact me</a>
        </div>
    </div>
    
    
</RevealOnScroll>
    </section>
}
