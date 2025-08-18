"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useReducer, useState } from "react";

function page() {
  let [data, setData] = useState([]);
  useEffect(() => {
    fetch(`https://dummyjson.com/products`)
      .then((a) => a.json())
      .then((b) => setData(b.products));
  }, []);
  return (
    <>
      <section className="container">
        <section className="d-flex align-items-center bg-white shadow rounded p-3 mb-4">
          <img
            src="https://images.unsplash.com/photo-1553527430-8635bd98656e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBvcnRyYWl0JTIwaW5kaWFufGVufDB8fDB8fHww"
            alt="Avatar"
            className="avatar me-3"
          />
          <div>
            <h2 className="h4 fw-bold mb-0">Charlie Puth</h2>
            <p className="text-secondary mb-0">charlie@puth.com</p>
          </div>
        </section>
        <section className="bg-white shadow rounded p-3 mb-4">
          <h3 className="h5 fw-semibold mb-3">Order History</h3>
          <div className="row text-center fw-semibold border-bottom py-2">
            <div className="col-lg-2 d-none d-lg-block">Image</div>
            <div className="col-6 col-lg-3 text-start">Product</div>
            <div className="col-6 col-lg-1">Order ID</div>
            <div className="col-6 col-lg-2">Date</div>
            <div className="col-6 col-lg-2">Total</div>
            <div className="col-6 col-lg-2">Status</div>
          </div>
          {data.slice(0, 5).map((a) => (
            <div className="row align-items-center border-bottom py-3">
              <div className="col-lg-2 d-none d-lg-block">
                <img
                  src={a.thumbnail}
                  alt="Product 1"
                  className="img- rounded w-100"
                />
              </div>
              <div className="col-6 col-lg-3 text-truncate">{a.title}</div>
              <div className="col-6 col-lg-1 text-center">ORD-{a.id}</div>
              <div className="col-6 col-lg-2 text-center">
                {a.meta.updatedAt}
              </div>
              <div className="col-6 col-lg-2 text-center">NPR {a.price}</div>
              <div className="col-6 col-lg-2 text-center">
                <span className="badge bg-success text-center">Delivered</span>
              </div>
            </div>
          ))}
        </section>
        <section className="bg-white shadow rounded p-3 mb-4">
          <h3 className="h5 fw-semibold mb-3">Account Settings</h3>
          <button type="button" className="btn btn-primary">
            Update Info
          </button>
          <button type="button" className="btn btn-warning text-dark">
            Change Password
          </button>
        </section>
        <button type="button" className="btn btn-danger">
          Logout
        </button>
      </section>
    </>
  );
}

export default page;
