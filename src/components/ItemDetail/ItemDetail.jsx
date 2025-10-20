import { useCardContext } from "../../contexto/UseCardContext";
import { Item } from "../Item/Item";

export const ItemDetail = ({ detail }) => {
    const { addItem } = useCardContext();
    return (
        <Item {...detail}>
        <button onClick={() => {addItem(detail)}}>Enviar al carrito</button>
        </Item>
    );
    };