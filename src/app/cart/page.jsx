"use client";
import React, { useEffect, useState } from "react";



 let randomInit = Math.floor(Math.random() * 100) + 1;
  let randomFinal = randomInit -5;
 

function page() {
 

  let [data, setData] = useState([]);
  useEffect(() => {
    fetch(`https://dummyjson.com/products?limit=194`)
      .then((a) => a.json())
      .then((b) => setData(b.products));
  }, []);
  let [quantity, setQuantity] = useState({});
  let total= 0;
  let eachPrice = [data.slice(randomFinal, randomInit).map((a) => (  a.price * (quantity[a.id] ?? 1)    ))];
  for (let i=0;i< (eachPrice[0]).length;i++){
    total += eachPrice[0]?.[i];
  }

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
          {data.slice(randomFinal, randomInit).map((a) => (
            <div key={a.id}>
              <div className="row cart-item">
                <div className="col-3 col-md-1">
                  <img
                    src={a.thumbnail}
                    alt="Product 1"
                    className="cart-item-img w-100"
                  />
                </div>
                <div className="col-5 col-md-5 d-flex align-items-center">
                  {a.title}
                </div>
                <div className="col-2 text-center d-flex align-items-center justify-content-center">
                NPR {a.price}
                </div>
                <div className="col-1 text-center d-flex align-items-center justify-content-center">
                  <input
                    type="text"
                    className="quantity-input"
                    value={quantity[a.id] ?? 1}
                    onChange={(input) => {
                      setQuantity((prev) => ({
                        ...prev,
                        [a.id]: Number(input.target.value),
                      }));
                    }}
                  />
                </div>
                <div className="col-2 text-end d-flex align-items-center justify-content-end">
                 NPR {(a.price * (quantity[a.id] ?? 1)).toFixed(2)}
                </div>
              </div>
              
            </div>
          ))}
<div className="total-section fs-1">Total: {total.toFixed(2)}</div>
          {/* Checkout button */}
          <div className="d-flex justify-content-end mt-4">
            <button className="btn-add fs-3">
              Proceed
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default page;
