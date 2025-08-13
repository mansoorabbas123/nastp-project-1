import { useEffect, useState } from 'react';
import {ProductCard} from '../components/ProductCard';

export const ProductPage = () => {
const [products, setProducts] = useState([]);

const getProducts = async () => {
  const request = await fetch('https://fakestoreapi.com/products');
  const data = await request.json();
  setProducts(data);
}

useEffect(()=> {
   getProducts();
},[])

  if(!products){
    return null
  }

  return (
    <>
    <div className="container mt-4">
      <div className="row g-4">
        {products.map((item) => (
          <div className="col-sm-6 col-md-4" key={item.id}>
            <ProductCard product={item}/>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};