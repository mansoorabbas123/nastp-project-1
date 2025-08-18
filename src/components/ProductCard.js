import { Link, useNavigate, useParams } from "react-router-dom";
import { cartContext } from "../contex/CartContext";
import { useContext } from "react";


export const ProductCard = (props) => {
    const {cart, addToCart} = useContext(cartContext);
    const navigate = useNavigate();

   
  const { image, title, price, inStock, discount,id } = props.product;
  return (
    <div className="card h-100 shadow-sm" >
      <img src={image} className="card-img-top" alt="..." style={{width:"100%", height:"300px", objectFit:"contain"}} />
      <div className="card-body text-center d-flex flex-column justify-content-between">

        {/* Sale badge */}
          {discount > 0 && (<span className="badge bg-danger position-absolute top-0 start-0 m-2">
            On Sale - {discount}%
          </span>)}
<Link to={`/product/${id}`}>
        <h5 className="card-title mt-2">{title}</h5>
        </Link>

        {/* Price display with discount */}
        <p className="card-text">
            {/* if discount > 0 then show discounted price */}
            {/* <>
              <span className="fw-bold text-danger">
                discounted price
              </span>{' '}
              <span className="text-muted text-decoration-line-through">
                original price
              </span>
            </> */}
            <span className="fw-bold text-success">${price}</span>
        </p>

        {/* Children description */}
        
        {/* {props.children} */}

        {/* Stock check */}
        {/* if in stock  */}
         {/* <p className="text-danger mt-2">Out of Stock</p> */}
         {
          inStock ? (<p className="text-success mt-2">In Stock</p>) : (<p className="text-danger mt-2">Out of Stock</p>)
         }

        <button
        //   className={`btn mt-3 ${
        //     inStock ? 'btn-primary' : 'btn-secondary disabled'
        //   }`}
          className="btn btn-primary"
        //   disable if stock is false 
        onClick={() => {
          addToCart(props.product);
          navigate('/cart');
        }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};


// const Stock = (props) => {
//   if(props.stock) {
//     return <p className="text-success mt-2">In Stock</p>
//   }else{
//     return <p className="text-danger mt-2">Out of Stock</p>
//   }
// }