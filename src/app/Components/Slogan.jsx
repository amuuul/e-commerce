"use client";
import React, { useEffect, useState } from "react";

function Slogan() {
  let [data, setData] = useState([]);
  let [product, setProduct] = useState([]);
  useEffect(() => {
    fetch(`https://dummyjson.com/products/categories`)
      .then((a) => a.json())
      .then((b) => setData(b));
  }, []);

  return (
    <>
      <section className="bg-green">
        <div className="container">
          <div className="row py-5 ">
            <div className="col-2"></div>
            <div className="col-lg-8 py-3 text-center d-flex flex-column gap-3">
              <h1>Click It. Get It. Love It.</h1>
              <p className="pb-3">
                Shopping made easy. Just click what you like, get it delivered,
                and enjoy every bit of it. From gadgets to groceries — it’s all
                here.
              </p>

            </div>
            <div className="col-lg-2"></div>
            <img className="w-100" src="https://bbsm.com.np/uploads/images/banners/50265c02-a069-4a03-9c87-1e2c40796b47.png" alt="" />

          </div>
          <div className="row py-3">
            <div className="col-lg-12">

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Slogan;
