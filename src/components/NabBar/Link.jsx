const Link = ({ route, handleTheme }) => {
    return (
        <li className=' btn btn-ghost btn-accent md:rounded-full' >
            <a onClick={route.name.toLowerCase() === 'home' ? handleTheme : undefined} href={route.path}>{route.name}</a>
        </li>
    );
};

export default Link;