import { Menu, X } from 'lucide-react';
import Link from "./Link";
import { useEffect, useState } from 'react';


const navItems = [
    {
        id: 1,
        name: "Home",
        path: "/"
    },
    {
        id: 2,
        name: "About",
        path: "/"
    },
    {
        id: 3,
        name: "Services",
        path: "/"
    },
    {
        id: 4,
        name: "Blog",
        path: "/"
    },
    {
        id: 5,
        name: "Contact",
        path: "/"
    }
];
const NavBar = ({ handleTheme, nextTheme }) => {
    const [open, setOpen] = useState(() => {
        return localStorage.getItem('open') === 'true';
    });
    useEffect(() => {
        localStorage.setItem('open', open);
    }, [open])
    const menus = navItems.map(route => <Link key={route.id} route={route} ></Link>);

    return (
        <nav className="navbar bg-base-100 shadow-sm flex justify-between items-center ">
            <span className='flex items-center'>
                <span className='btn btn-ghost md:hidden' onClick={() => setOpen(!open)}>
                    {open ? <X></X> : <Menu></Menu>}
                </span>
                <a className="btn btn-ghost text-xl">React</a>
                <ul className={`flex flex-col ${!open ? 'opacity-0 invisible -left-27 ' : 'left-0 visible opacity-100'} top-16.25 transition-all duration-300 ease-in-out absolute   w-fit
                 bg-base-100 shadow-sm md:hidden`}>{menus}</ul>
            </span>
            <ul className="hidden md:flex justify-center space-x-5 ">
                {
                    menus
                }
            </ul>
            {/* <ul className="flex justify-evenly">
                {
                    navItems.map(route => <li key={route.id}><a href={route.path}>{route.name}</a></li>)
                }
            </ul> */}

            {/* <ul className=' flex gap-10'>
                <li><a href="home">Home</a></li>
                <li><a href="about">About</a></li>
                <li><a href="blog">Blog</a></li>
            </ul> */}
            <button className="btn btn-primary" data-theme={nextTheme} onClick={handleTheme}>Next Theme: {nextTheme.charAt(0).toUpperCase() + nextTheme.slice(1)}</button>
        </nav>
    );
};

export default NavBar;