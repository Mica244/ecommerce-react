import { useState } from "react"
import { CardContext } from "./CardContext"

export const CardProvider=({children})=>{

    const [card,setCard] = useState([])

    const exists=(id)=>{
        const exist = card.some((p) => p.id === id);
        return exist;
    }
    const addItem=(item)=>{

        if (exists(item.id)){
            alert("El producto ya existe en el carrito")
            return
        }
        setCard([...card,item])
        alert (`${item.name} agregado al carrito`)
    }
    const clearCard=()=>{setCard([])}

    const getTotalItems=()=>{
        if (card.length){
            return card.length
        } 
    };

    const values={card,addItem,clearCard,getTotalItems};

    return <CardContext.Provider value={values}>
            {children}
        </CardContext.Provider>



}   