"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Header from "../Components/Header";

function page() {
  let [data, setData] = useState([]);
  useEffect(() => {
    fetch(`https://dummyjson.com/products?limit=139`)
      .then((a) => a.json())
      .then((b) => setData(b.products));
  }, []);

  let [search, setSearch] = useState("");


  return (
    <>
      <section>
        
        <div className="container py-3 d-flex align-items-center">
          <div className="w-100 h-100 border-orange d-flex align-items-center bg-white rounded-pill px-4 py-1">
           
              <input
                type="text"
                className="w-100 border-0 py-2  fs-14"
                value={search}
                onChange={(input) => setSearch(input.target.value)}
                placeholder="Search for products or templates"
              />
              <i className="bi bi-search text-grey fs-5  " />
          
          </div>
        </div>
        <div className="container">
          <h2 className="py-3 fw-bold">All Products</h2>
          <div className="row">
            {data.map((a) => (
              (a).title.toLowerCase().startsWith(search) && (<ProductCard key={a.id} thumbnail={a.thumbnail} title={a.title} price={a.price}/>)
              
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProductCard(props){
  return (
    <div className="col-lg-3 text-center p-3">
                <div className="rounded-3 d-flex flex-column gap-4 py-4 px-3  product">
                  <div>
                    <img className="" height={200} src={props.thumbnail} alt="" />
                    <h5 className="fw-bold h-48">{props.title}</h5>
                  </div>
                  <div className="d-flex flex-column">
                    <h3 className="mb-0">NPR {props.price}</h3>

                    <button
                      className="btn-add"
                      onClick={() => alert(`${props.title} added to cart!`)}
                    >
                      ADD
                    </button>
                  </div>
                </div>
              </div>
  );
}

export default page;
