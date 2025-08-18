"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

function Banner() {
  let randomNum = Math.floor(Math.random() * 100) + 1;
  let [data, setData] = useState([]);
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${randomNum}`)
      .then((a) => a.json())
      .then((b) => setData(b));
  }, []);
  return (
    <>
      <section className="py-3 banner my-3">
        <div className="container ">
          <div className="row align-items-center ">
            <div className="col-lg-8">
              <div className="position-relative">
                <img
                  className="w-100 rounded-5"
                  src="https://cdn.squaresigns.com/images/sliders/back-to-school-2025.jpg"
                  alt=""
                />
                <div className="position-absolute py-4 px-5 bottom-0 start-0">
                  <div>
                    <h5 className="mb-0">Get Set For The New Academic Year</h5>
                    <h4 className="fw-bold">With 15% Off Select Products</h4>
                  </div>
                  <button className="btn-yellow border-0 rounded-pill fs-14 fw-bold text-gray px-5 my-3 py-3">
                    Shop Deals
                  </button>
                </div>
              </div>
            </div>
            <div className="col-lg-4 rightside rounded">
              <h5 className="text-center py-3 mb-0 fw-bold text-white rounded-3 bg-orange">
                TOP PRODUCT
              </h5>
              <div className="d-flex flex-column justify-content-betweenz">
                <div className="d-flex justify-content-center">
                  <img
                    className="img-fluid  rounded-3 imghover"
                    width={180}
                    src={data.thumbnail}
                    alt="lol"
                  />
                </div>

                <div className="text-center text-gray px-5 my-2">
                  <h5 className="fw-bold mb-0 py-2">{data.title}</h5>
                  <div>
                    <p className="fs-small line-height mb-0">
                      {data.description}
                    </p>
                  </div>
                  <h5 className="py-2 mb2">NPR {data.price}</h5>
                </div>
              </div>

              <div className="d-flex justify-content-center border p-2 rounded-3 bg-orange gap-3">
                <button className="btn-order fw-bold"><Link className="text-orange text-decoration-none" href={`/details/${data.id}/`}>Order Now</Link></button>
                
                <button className="btn-info fw-bold"><Link className="cart" href={`/details/${data.id}/`}>Info</Link></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Banner;
