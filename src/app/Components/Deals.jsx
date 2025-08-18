"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import 'swiper/css/free-mode';
import { FreeMode, Pagination } from 'swiper/modules';
import Link from "next/link";

function Deals(props) {
  let { cid } = useParams();
  let [data, setData] = useState([]);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${props.category}`)
      .then((a) => a.json())
      .then((b) => setData(b.products));
  }, []);
  return (
    <>
      <section className="py-3">
        <div className="container">
          <h2 className="py-3 fw-bold">{props.name}:</h2>
         <Swiper
        slidesPerView={4}
        spaceBetween={30}
        freeMode={true}
        pagination={{
          clickable: true,
        }}
        modules={[FreeMode,Pagination]}
        className="mySwiper pb-5 pt-2"
      >
            {data.map((a) => (
              
                <SwiperSlide>
                <div className="h-100 rounded-3 d-flex flex-column gap-4 p-3 product">
                  <div >
                    <img className="w-100" src={a.thumbnail} alt="" />
                    <div className="text-center info-div">
                      <h5 className="fw-bold">{a.title}</h5>
                      <h4>NPR {a.price}</h4>
                    </div>
                  </div>

                  <div className="d-flex justify-content-center gap-1">
                    <button className="btn-deal" onClick={()=>alert(`${a.title} added to cart!`)}>Add</button>

                    <button className="btn-deal-info d-flex align-items-center bg-softWhite">
                          <Link className="cart" href={`/details/${a.id}/`}>Info</Link></button>
                  </div>
                </div>
              </SwiperSlide>
                
              
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}

export default Deals;
