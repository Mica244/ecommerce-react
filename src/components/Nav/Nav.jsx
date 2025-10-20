import { useCardContext } from '../../contexto/UseCardContext';
import './Nav.css';
import { Link } from "react-router-dom";

export const Nav = () => {
    const {getTotalItems} = useCardContext();
    
    return ( 
        <nav className="navbar">
            <div className="navbar-container">
                <ul>
                    <Link className="navbar-brand" to={"/home"}>Home</Link>
                    <Link className="navbar-brand" to={"/"}> Productos </Link>
                    <Link className="navbar-brand" to={"/form"}> Contacto </Link>
                    <Link className="navbar-cart" to={"/cart"}> </Link>
                        <Link className="navbar-cart" > Carrito
                        {getTotalItems() > 0 && (
                            <span  className="cart-badge" >{getTotalItems()}</span>
                        )}
                    </Link>
                </ul>
            </div>
        </nav>
    );
}

