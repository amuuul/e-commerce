"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { GoDotFill } from "react-icons/go";

function page() {
  let { id } = useParams();
  let [data, setData] = useState({});
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((a) => a.json())
      .then((b) => setData(b));
  }, []);
  let discount =  (data.price - (data.discountPercentage / 100) * data.price);
  let discountPrice = discount.toFixed(2);
  console.log(discountPrice);
  console.log(data.images);
  return (
    <>
      <section>
        <div className="container">
          <div className="row py-4">
            <div className="col-lg-4">
              {/* left side*/}
              <img className="w-100" src={data.thumbnail} alt="" />
              <div className="row">
                <div className="col-lg-4">
                  <img className="w-100" src={data?.images?.[0]} alt="" />
                </div>
                <div className="col-lg-4">
                  <img className="w-100" src={data?.images?.[1]} alt="" />
                </div>
                <div className="col-lg-4">
                  <img className="w-100" src={data?.images?.[2]} alt="" />
                </div>
              </div>
            </div>
            <div className="col-lg-8 d-flex flex-column justify-content-between">
              <div className="d-flex flex-column gap-2">
                <h3>{data.title}</h3>
                <p>
                  Brand: <b>{data.brand}</b>
                  <GoDotFill className="mx-1" />
                  Category: <b>{data.category}</b>
                </p>
                <div>
                  <span className="badge fw-bolder px-3 py-1 rounded-1  bg-orange ">
                    {data.tags?.[0]} & {data.tags?.[1]}
                  </span>
                </div>
              </div>
              <div className="row py-3">
                <div className="col-lg-6">{data.description}</div>
                <div className="col-lg-6">
                  <p>
                    <b>Dimensions:</b> {data.dimensions?.width} X{" "}
                    {data.dimensions?.height} X {data.dimensions?.depth}
                  </p>
                  <p>
                    <b>Weight:</b> {data.weight} KG
                  </p>
                  <p>
                    <b>SKU:</b> {data.sku}
                  </p>
                  <p>
                    <b>Rating:</b> {data.rating}
                  </p>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12">
                  <div>
                    <p>
                      <u>
                        <b>Purchase Info:</b>
                      </u>
                    </p>
                    <p>
                      <b>Price:</b>{" "}
                      <p className="d-inline-block text-decoration-line-through">
                        NPR {data.price}{" "}
                      </p>
                      <p className="fw-bold mx-2 d-inline-flex text-danger">
                        NPR {discountPrice}
                      </p>
                    </p>
                    <p>
                      <b>Stock: </b>
                      {data.stock} ({data.availabilityStatus})
                    </p>
                    <p>
                      <b>Minimum Order: </b>
                      {data.minimumOrderQuantity}
                    </p>
                    <p>
                      <b>Warranty: </b>
                      {data.warrantyInformation}
                    </p>
                    <p>
                      <b>Shipping: </b>
                      {data.shippingInformation}
                    </p>
                  </div>
                </div>
              </div>
              <div className="row py-3">
                <div className="col-lg-12 d-flex gap-3">
                  <button className="border-0 bg-green text-white rounded-3 px-3 py-2" onClick={()=>alert(`${data.title} added to cart!`)}>
                    Add to Cart
                  </button>
                  <button className="border-orange text-orange bg-softWhite  rounded-3 px-3 py-2  ">
                    <Link className="text-orange text-decoration-none" href={`/buynow/${data.id}`}>Buy Now</Link> 
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
          
            <h3>
              <b>Reviews (3)</b>
            </h3>

            <div className="col-lg-8 border-end border-black">
              <div className="row py-2">
                <div className="col-lg-4">
                  <p>
                    <b>{data?.reviews?.[0]?.reviewerName}</b> -
                    {data?.reviews?.[0]?.date}
                  </p>
                  <p>
                    <b>Rating:</b>
                    {data?.reviews?.[0]?.rating}
                  </p>
                  <p>{data?.reviews?.[0]?.comment}</p>
                </div>
                <div className="col-lg-4">
                  <p>
                    <b>{data?.reviews?.[1]?.reviewerName}</b> -
                    {data?.reviews?.[1]?.date}
                  </p>
                  <p>
                    <b>Rating:</b>
                    {data?.reviews?.[1]?.rating}
                  </p>
                  <p>{data?.reviews?.[1]?.comment}</p>
                </div>
                <div className="col-lg-4">
                  <p>
                    <b>{data?.reviews?.[2]?.reviewerName}</b> -
                    {data?.reviews?.[2]?.date}
                  </p>
                  <p>
                    <b>Rating:</b>
                    {data?.reviews?.[2]?.rating}
                  </p>
                  <p>{data?.reviews?.[2]?.comment}</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <p>
                <b>Created: </b> {data.meta?.updatedAt} |
              </p>
              <p>
                <b>Updated: </b> {data.meta?.createdAt} |{" "}
              </p>
              <p>
                <b>Barcode:</b> {data.meta?.barcode}
              </p>
              <div className="row">
                <div className="col-lg-12">
                  <h5 className="fw-bold ">QR CODE:</h5>
                  <img src={data.meta?.qrCode} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default page;
