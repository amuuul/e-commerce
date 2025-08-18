"use client";
import React, { useEffect, useState } from "react";
import Banner from "./Components/Banner";

import Bestdeals from "./Components/Slogan";
import Slogan from "./Components/Slogan";
import Deals from "./Components/Deals";

function page() {
  let [data, setData] = useState([]);
  useEffect(() => {
    fetch(`https://dummyjson.com/products/categories`)
      .then((a) => a.json())
      .then((b) => setData(b));
  }, []);
  return (
    <div>
      <Banner />
      <Slogan />
      <section>
        <div className="container text-center rounded-2 text-white bg-orange fw-bold py-3 my-3">
          <h1>Top Sales of the Month</h1>
        </div>
      </section>

      {data.slice(0, 24).map((a) => (
        <Deals category={a.slug} name={a.name} />
      ))}
    </div>
  );
}

export default page;
