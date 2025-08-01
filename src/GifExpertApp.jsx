import { useState } from "react";
import { AddCategory,GifGrid } from "./component";

export const GifExpertApp = () => {
  
    const [categories, setcategories] = useState([' one punch']);

    const onAddCategory = ( newCategory ) => {

        if( categories.includes(newCategory) ) return;
        setcategories([ newCategory,...categories]);
    }
    
    return (
    <>
      {/* titulo */}
      <h1>GifExpertApp</h1>
      {/* imput para ingregsar cosas */}
      <AddCategory 
         onNewCategory = { onAddCategory } />
      
      {/* listado de lo que devuelve */}
      
    {
      categories.map( category => (
        <GifGrid 
          key={ category }
          category = {  category }
        />
      ))
    }
    </>
)};
