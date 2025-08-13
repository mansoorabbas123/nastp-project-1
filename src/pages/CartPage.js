import React, { useContext, useState } from "react";
import { cartContext } from "../contex/CartContext";

export default function CartScreen() {
  const {cart,removeFromCart} = useContext(cartContext);
  const totalPrice = 500;
  console.log("cart:",cart)

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Shopping Cart</h2>
      <div className="row">
        <div className="col-md-8">
            {/* <div className="alert alert-info">Your cart is empty</div> */}

            {/* map cart items */}
             {cart.map( c => {
              return  <div
                key={c.id}
                className="d-flex align-items-center border p-2 mb-3 rounded"
              >
                <img src={c.image} alt="product1" className="me-3" style={{width:"12rem"}} />
                <div className="flex-grow-1">
                  <h5>Product 1</h5>
                  <p className="mb-1">${c.price}</p>
                  <select
                    className="form-select w-auto"
                  >
                    {[0,1,2,3,4,5].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  className="btn btn-danger ms-3"
                  onClick={() => removeFromCart(c.id)}
                >
                  Remove
                </button>
              </div>
             })}

        </div>
        <div className="col-md-4">
          <div className="border p-3 rounded">
            <h5>Order Summary</h5>
            <p className="mb-1">
              Total Items: <strong></strong>
            </p>
            <p className="mb-3">
              Total Price: <strong>$</strong>
            </p>
            <button
              className="btn btn-primary w-100"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
