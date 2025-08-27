import logo from "../assets/logo.png";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useAppContext } from '../contexts/Context';


const Header = () => {

    const {setAuthOpen, setIsLogin}= useAppContext();
    const [menuOpen, setMenuOpen] = useState(false);
    const [openSubmenuIndex, setOpenSubmenuIndex] = useState(null);
    
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
        if (menuOpen) setOpenSubmenuIndex(null);
    };
    
    const toggleSubmenu = (index) => {
        setOpenSubmenuIndex(openSubmenuIndex === index ? null : index);
    };

    const menus = [
        {name:'Domaines', link:'/domaines',
            sousmenus : [
                {name:'Informatiques',link:'/categorie/informatiques'},
                {name:'Mathématiques',link:'/categorie/informatiques'},
                {name:'Agronomie',link:'/categorie/informatiques'},
                {name:'Physique',link:'/categorie/informatiques'},
                {name:'Finance',link:'/categorie/informatiques'},
                {name:'Management',link:'/categorie/informatiques'}
            ]
        },
        {name:'Documents', link:'/documents',
            sousmenus : [
                {name:'Support PDF',link:'/categorie/informatiques'},
                {name:'Livres',link:'/categorie/informatiques'}
            ]
        },
        {name:'Formations', link:'/formations',
            sousmenus : [
                {name:'Formations Présentielle',link:'/categorie/informatiques'},
                {name:'Formations en ligne',link:'/categorie/informatiques'},
                {name:'Contacter un formateur',link:'/categorie/informatiques'}
            ]
        }
    ];

    const openLoginModal = ()=>{
        setAuthOpen(true);
        setIsLogin(true);
        setMenuOpen(false);
    }

    const openSignupModal = ()=>{
        setAuthOpen(true);
        setIsLogin(false);
        setMenuOpen(false);
    }

    return(
        <header className="flex w-full justify-center bg-gray-700">
            <div className="container flex py-1 px-3 justify-between relative">
                <div className="flex items-center space-x-2">
                    <img src={logo} alt="" className="w-12 h-12"/>
                    <h1 className="text-xl text-white uppercase font-bold">Mystud</h1>
                </div>
                <div className="hidden lg:flex space-x-20 items-center">
                    <nav className="flex space-x-10 items-center">
                        {menus.map((menu, index)=>(
                            <div key={index} className="relative group list-none">
                                <span className="cursor-pointer font-semibold text-white hover:text-blue-500">{menu.name}</span>
                                <ul className="absolute left-0 mt-4 w-48 bg-white border-t-3 border-blue-500 shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition duration-300">
                                    {menu.sousmenus.map((sousmenus, index)=>(
                                        <li key={index} className="px-4 py-2 hover:bg-gray-100 hover:text-blue-500 cursor-pointer"><a href={sousmenus.link}>{sousmenus.name}</a></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                    <div className="flex">
                        <button className="w-[120px] bg-blue-500 mr-3 px-3 py-1 rounded-lg cursor-pointer  text-white text-sm  hover:bg-blue-400" onClick={openSignupModal}
                        >S'inscrire</button>
                        <button className="w-[120px] bg-white px-3 py-1 rounded-lg cursor-pointer text-sm hover:bg-blue-100" onClick={openLoginModal}>Se connecter</button>
                    </div>
                </div>
                
                <button onClick={toggleMenu} className="lg:hidden cursor-pointer">
                    {menuOpen ? <FaTimes size={30} color="white"/> : <FaBars size={30} color="white"/>}
                </button>
                
                {menuOpen && (
                    <div className="absolute lg:hidden top-[100%] right-0 py-10 px-4 bg-gray-700 border-t border-blue-500 z-50 space-y-10">
                        <nav className="w-full flex flex-col space-y-5">
                            {menus.map((menu, index) => (
                                <div key={index} className="w-full">
                                    <span 
                                        className="w-full text-white font-bold hover:text-blue-400 cursor-pointer flex items-center justify-between"
                                        onClick={() => toggleSubmenu(index)}
                                    >
                                        {menu.name}
                                        <svg className={`ml-2 transition-transform duration-200 ${openSubmenuIndex === index ? 'transform rotate-90' : ''}`} 
                                            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
                                            <polyline points="9 18 15 12 9 6"></polyline>
                                        </svg>
                                    </span>
                                    {openSubmenuIndex === index && (
                                        <ul className="ml-4 mt-1 text-white space-y-2">
                                            {menu.sousmenus.map((sousmenu, subIndex) => (
                                                <li key={subIndex}>
                                                    <a href={sousmenu.link} className="text-sm text-white hover:text-blue-300 block py-1">
                                                        {sousmenu.name}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </nav>
                        <div className="flex mt-4">
                            <button className="w-[120px] bg-blue-500 px-3 mr-3 py-1 rounded-lg cursor-pointer text-white text-sm hover:bg-blue-400" onClick={openSignupModal}>S'inscrire</button>
                            <button className="w-[120px] bg-white px-3 py-1 rounded-lg cursor-pointer text-sm hover:bg-blue-100" onClick={openLoginModal}>Se connecter</button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
