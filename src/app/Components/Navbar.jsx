"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

function Navbar() {
  let [data, setData] = useState([]);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/categories`)
      .then((a) => a.json())
      .then((b) => setData(b));
  }, []);
  return (
    <>
      <section className="border bg-green">
        <nav className="navbar navbar-expand-lg  ">
          <div className="container overflow-x-scroll noscroll">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav mx-auto mb-2  mb-lg-0 gap-4">
                <li className="nav-item">
                  <a
                    className="nav-link  fs-14  fw-bold"
                    aria-current="page"
                    href="/"
                  >
                    Home
                  </a>
                </li>
                
                
                <li className="nav-item  nav-width">
                  <Link
                    className="nav-link   text-center fs-14  fw-bold"
                    aria-current="page"
                    href="/products"
                  >
                   All  Products
                  </Link>
                </li>
                {data.map((a) => (
                  <li className="nav-item nav-width" key={a.id}>
                    <Link
                      className="nav-link fs-14 text-white fw-bold  text-center px-0 "
                      href={`/category/${a.slug}`}
                    >
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </section>
    </>
  );
}

export default Navbar;
