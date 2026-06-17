import { Menu, X } from 'lucide-react';
import Link from "./Link";
import { useState } from 'react';


const navItems = [
    {
        id: 1,
        name: "Home",
        path: "/"
    },
    {
        id: 2,
        name: "About",
        path: "/about"
    },
    {
        id: 3,
        name: "Services",
        path: "/services"
    },
    {
        id: 4,
        name: "Blog",
        path: "/blog"
    },
    {
        id: 5,
        name: "Contact",
        path: "/contact"
    }
];
const NavBar = ({ handleTheme, theme }) => {
    const [open, setOpen] = useState(false);
    const menus = navItems.map(route => <Link key={route.id} route={route} ></Link>)
    return (
        <nav className="navbar bg-base-100 shadow-sm flex justify-between items-center ">
            <span className='flex items-center'>
                <span className='md:hidden' onClick={() => setOpen(!open)}>
                    {open ? <X></X> : <Menu></Menu>}
                </span>
                <a className="btn btn-ghost text-xl">React</a>
                <ul className={`${!open ? 'hidden' : 'block'}`}>{menus}</ul>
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
            <button className="btn btn-accent" onClick={handleTheme}>{theme.toUpperCase()}</button>
        </nav>
    );
};

export default NavBar;