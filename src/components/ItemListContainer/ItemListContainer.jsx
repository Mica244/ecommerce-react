import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import './ItemListContainer.css';

export const ItemListContainer = ({ titulo }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("/data/products.json") //obtengo los datos del json
        .then((res) => {
            if (!res.ok) { 
            throw new Error("Hubo un problema al buscar productos"); //si la respuesta no fue exitosa muestra un error
            }
            return res.json(); //transformamos la respuesta datos de js
        })
        .then((data) => {
            setProducts(data); //actualiza los productos
        })
        .catch((err) => { //maneja los errores de todo la cadena then
            console.log(err);
        });
    }, []);

    return (
        <div className="container">
        <h1>{titulo}</h1>
        <section className="section-products">
        <ItemList list= {products} />
        </section>
        </div>
    );
    };