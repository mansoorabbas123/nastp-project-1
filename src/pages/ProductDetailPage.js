import { useParams } from "react-router-dom";
import { Layout } from "../components/Layout";
import { useEffect, useState } from "react";

const products = [
  {
    id: 1,
    title: 'Wireless Headphones',
    price: 59.99,
    discount: 10,
    image: '/headphones.jpg',
    inStock: true,
    description: 'High-quality sound with noise cancellation.',
  },
  {
    id: 2,
    title: 'Smart Watch',
    price: 89.99,
    discount: 0,
    image: '/smart-watch.jpg',
    inStock: false,
    description: 'Track your fitness and notifications on the go.',
  },

];

export function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true)

  const getProductDetail = async (id) => {
    try {
      const request = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await request.json();
      // console.log("data::", data)
      setProduct(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProductDetail(id);
  }, [])


  return <>
    <div className="card h-100 shadow-sm" style={{ width: "300px" }} >
     {loading  ? <div>loading...</div> : <>
      <img src={product.image} className="card-img-top" alt="..." />
      <div className="card-body text-center d-flex flex-column justify-content-between">


        <h5 className="card-title mt-2">{product.title}</h5>

        <p className="card-text">

          <span className="fw-bold text-success">${product.price}</span>
        </p>

      </div></>}
    </div>
  </>
}