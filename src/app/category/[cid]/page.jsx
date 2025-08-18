"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useReducer, useState } from "react";

export let cartReducer = (state, action) => {
  switch (action.type) {
    case "addtocart":
      return { cart: [...state.cart, action.payload] };
  }
};

function page() {
  let { cid } = useParams();
  let [data, setData] = useState([]);
  let [state, dispatch] = useReducer(cartReducer, { cart: [] });
  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${cid}`)
      .then((a) => a.json())
      .then((b) => setData(b.products));
  }, []);
  return (
    <>
      <section>
        <div className="container py-4 my-2">
          <h2 className="py-3 fw-bold">Selected Category: {cid}</h2>

          <h2>Cart List {state.cart.length}</h2>
          {state.cart.map((a) => (
            <li key={a.id}>{a.title}</li>
          ))}
          <div className="row py-4 border-top">
            {data.map((a) => (
              <div className="col-lg-3 text-center p-3" key={a.id}>
                <div className="rounded-3 d-flex flex-column gap-4 py-4 px-3  product">
                  <div>
                    <img className="" height={200} src={a.thumbnail} alt="" />
                    <h5 className="fw-bold h-48">{a.title}</h5>
                  </div>

                  <div className="d-flex flex-column">
                    <h3 className="mb-0">NPR {a.price}</h3>

                    <div className="d-flex justify-content-center gap-1">
                      <button
                        className="btn-deal"
                        onClick={() =>
                          dispatch({ type: "addtocart", payload: a })
                        }
                      >
                        Add
                      </button>
                      <button className="btn-deal-info bg-softWhite">
                        <Link className="text-orange text-decoration-none" href={`/details/${a.id}/`}>Info</Link>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export default page;
