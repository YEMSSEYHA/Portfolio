
import About from "./component/About";
import Home from "./component/Home";
import Project from "./component/Project";
import Skill from "./component/Skill";
import Header from "./component/Header";
import Services from "./component/Services";
import Contact from "./component/Contact";
import Footer from "./component/Footer";



export default function App() {
    return (
        // ដូរ h-screen ជា min-h-screen
        <div className='bg-[#0a192f] text-gray-300 min-h-screen'>
            <Header />
            {/* ត្រូវដាក់ id ឱ្យត្រូវគ្នាជាមួយឈ្មោះក្នុង Header */}
            <div id="home"><Home /></div>
            <div id="about"><About /></div>
            <div id="skill"><Skill /></div>
            <div id="project"><Project /></div>
            <div id="services"><Services/></div>
            <div id="contact"><Contact /></div>
            <Footer/>
        </div>
    )
}