import { Fragment, useEffect, useState } from "react";
import "./Home.css"; // custom styles
import Product from "../components/products";

export default function Home() {
  const[products,setProduct]=useState([]);
  useEffect(()=>{
    fetch('http://localhost:8000/api/v1/products')
    .then(res => res.json())
    .then(res => setProduct(res.product))
  },[])
  return <Fragment>
      

      {/* Hero Section */}
      <section className="hero-section text-center text-light d-flex align-items-center justify-content-center">
        <div>
          <h1 className="display-4 fw-bold">Welcome</h1>
          <p className="lead">Premium stationery products for everyday use</p>
          <a  className="btn btn-lg btn-warning mt-3 fw-bold">
            Shop Now
          </a>
        </div>
      </section>
      <div>
         <h2 className="mb-4 text-center section-title">✨ Featured Products</h2>
      {products.map(product => <Product product={product}/>)}
      </div>
     

   
    </Fragment>
  
}
