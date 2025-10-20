import { Link } from "react-router-dom";
import { Item } from "../Item/Item";
//recibe la lista que le pasa itemlistcontainer
export const ItemList = ({ list }) => {

//hace un mapeo que por cada elemento le devuelve un item, si no hay elementos devuelve un p
    return (
        <>
        {list.length ? (
            list.map((prod) => (
                <Link to={`/detail/${prod.id}`} key={prod.id} >
                    <Item {...prod}/>
                </Link>
            ))
        ) : (
            <p>No hay productos</p>
        )}
        </>
    );
};
