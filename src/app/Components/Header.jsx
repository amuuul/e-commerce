"use client"
import React, { useState } from "react";
import { RiPriceTag3Line } from "react-icons/ri";
import Link from "next/link";

function Header() {
  let [search,setSearch]= useState();
  
  return (
    <>
      <section className="top">
        <div className="container">
          <ul className="d-flex justify-content-end gap-3 py-2 fs-14">
            <li className="text-danger fw-bold d-flex gap-1 align-items-center">
              <RiPriceTag3Line />
              Special Deals
            </li>
            <li>Products</li>
            <li>Templates</li>
            <li>Get a quote</li>
          </ul>
        </div>
      </section>

      <header className="py-4">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 d-flex align-items-center">
              <img
                className="w-100"
                src="https://www.bbsm.com.np/sites/images/Bhatbhateni%20Logo/BBSM%20Logo%20-%20Full.png"
                alt=""
              />
            </div>
            <div className="col-lg-6 py-3 d-flex align-items-center">
              
              <button className="w-100 h-100 border-orange d-flex align-items-center bg-white rounded-pill px-4 py-1">
                <Link className="w-100 border-0" href={`/products`}>
                <input
                  type="text"
                  className="w-100 border-0 py-2  fs-14"  value={search} onChange={(input)=>setSearch(input.target.value)}
                  placeholder="Search for products or templates"
                />
                </Link>
                
                <button className="border-0 bg-white" onClick={()=>alert(search)}>
                <i className="bi bi-search text-grey fs-5  " />

                </button>
              </button>
            </div>
            <div className="col-lg-3 d-flex justify-content-end gap-5  ">
              <button className="border-0  fs-13 fw-bold text-orange d-flex align-items-center gap-2 bg-softWhite">
                <Link href={`/cart`} className="cart d-flex justify-content-center align-items-center gap-1">
                  <i className="bi bi-cart2 fs-4" />
                 <h6 className="fw-bold">Cart</h6> 
                </Link>
              </button>
              <button className="border-0 fw-bold text-orange fs-13 d-flex align-items-center gap-2 bg-softWhite ">
                <i className="bi bi-person fs-4" />
                 <h6 className="fw-boldr"><Link className="text-orange text-decoration-none" href={`/account`}>My Account</Link></h6> 
              
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}


export default Header;
