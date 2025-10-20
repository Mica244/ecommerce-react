import { Link } from "react-router-dom";
import "./Item.css";

export const Item = ({ name, price, description, imageUrl, children }) => {
    return (
        <article className="product-card">
            <div className="product-image">
                <img src={imageUrl} alt={description} />
        </div>
        <div className="product-info">
            <h2 className="product-title">{name}</h2>
            <p className="product-price">Precio: ${price}</p>
            <p className="product-description">{description}</p>
            <div className="product-children">{children}</div>
        </div>
        </article>
    );
};
