"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";


function page() {
      let [data, setData] = useState([]);
      let {buyId} = useParams();
      useEffect(() => {
        fetch(`https://dummyjson.com/products/${buyId}`)
          .then((a) => a.json())
          .then((b) => setData(b));
      }, []);
      let [quantity, setQuantity] = useState({});
     
  return (
     <>
      <section>
        <div className="container my-5">
          <h2 className="mb-4 fw-bold">Shopping Cart</h2>
          {/* Header row */}
          <div className="row cart-header fw-bold bg-orange text-white rounded">
            <div className="col-3 col-md-1">Product</div>
            <div className="col-5 col-md-5">Name</div>
            <div className="col-2 text-center">Price</div>
            <div className="col-1 text-center">Qty</div>
            <div className="col-2 text-end">Subtotal</div>
          </div>
          {/* Cart item 1 */}
         
            <div key={data.id}>
              <div className="row cart-item">
                <div className="col-3 col-md-1">
                  <img
                    src={data.thumbnail}
                    alt="Product 1"
                    className="cart-item-img w-100"
                  />
                </div>
                <div className="col-5 col-md-5 d-flex align-items-center">
                  {data.title}
                </div>
                <div className="col-2 text-center d-flex align-items-center justify-content-center">
                NPR {data.price}
                </div>
                <div className="col-1 text-center d-flex align-items-center justify-content-center">
                  <input
                    type="text"
                    className="quantity-input"
                    value={quantity[data.id] ?? 1}
                    onChange={(input) => {
                      setQuantity((prev) => ({
                        ...prev,
                        [data.id]: Number(input.target.value),
                      }));
                    }}
                  />
                </div>
                <div className="col-2 text-end d-flex align-items-center justify-content-end">
                 NPR {(data.price * (quantity[data.id] ?? 1)).toFixed(2)}
                </div>
              </div>
              
            </div>
   
<div className="total-section fs-1">Total: NPR {(data.price * (quantity[data.id] ?? 1)).toFixed(2)}</div>
          {/* Checkout button */}
          <div className="d-flex justify-content-end mt-4">
            <button className="btn-add fs-3">
              Proceed
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default page
