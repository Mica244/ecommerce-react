import { useEffect, useState } from "react";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { useParams } from "react-router-dom";

export const ItemDetailContainer = () => {
    const [detail, setDetail] = useState({}); // {}= objeto vacio

    const {id} = useParams() //no olvidar parentesis

    useEffect(() => {
        fetch("/data/products.json")
        .then((res) => { //obtengo los elementos del json
            if (!res.ok) { //si no los obtengo da error
            throw new Error("No se encontro el producto");
            }

            return res.json();
        })
        .then((data) => { //si los obtengo compruebo cual es el que tien id 3 y lo mando al estado
            const found = data.find(prod => prod.id === id); //ddevuelve un objeto
            if (found) {
            setDetail(found);
            } else {
            throw new Error("Producto no encontrado"); //si no lo encuentro devuelvo este mensaje
            }
        })
        .catch((err) => {
            console.log(err);
        });
    }, [id]); //esta atento a los cambios de id

    return (
        <main> 
        {Object.keys(detail).length ? ( //trae las key del objeto, si tien claves renderiza item detail
            <ItemDetail detail={detail} /> //le paso detail a itemdetaiel
        ) : (
            <p>Cargando...</p>
        )}
        </main>
    );
    };