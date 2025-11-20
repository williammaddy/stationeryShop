import { useEffect, useState } from "react";
import "./Home.css"; // custom styles
import { useParams } from "react-router-dom";

export default function ProductDetailStatic(cartItem,setCartItem) {
  const [singleProduct, setProduct] = useState(null);
  const [qty,setQty]=useState(1);
  const { id } = useParams();

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/product/" + id)
      .then((res) => res.json())
      .then((res) => setProduct(res.singleproduct)) // ✅ check your backend response key
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  function addtoCart(){
    const newItem = {singleproduct,qty};
    setCartItem((state)=>[...state,newItem])
  }

  return (
    singleProduct && (
      <div className="container my-5">
        <div className="row d-flex justify-content-around">
          {/* Product Image */}
          <div className="col-12 col-lg-5" id="product_image">
            <img
              src={singleProduct.images && singleProduct.images[0]?.image}
              alt={singleProduct.name}
              height="500"
              width="500"
              className="img-fluid"
            />
          </div>

          {/* Product Info */}
          <div className="col-12 col-lg-5 mt-5">
            <h3>{singleProduct.name}</h3>
           

            {/* Price */}
            <p id="product_price">₹{singleProduct.price}</p>

            {/* Quantity Counter */}
            <div className="stockCounter d-inline">
              <span className="btn btn-danger minus">-</span>
              <input
                type="number"
                className="form-control count d-inline"
                value={qty}
                readOnly
              />
              <span className="btn btn-primary plus">+</span>
            </div>

            <button
              type="button"
              id="cart_btn"
              onClick={addtoCart}
              className="btn btn-primary d-inline ml-4"
            >
              Add to Cart
            </button>

            <hr />

            <p>
              Status:{" "}
              <span id="stock_status">
                {singleProduct.stock}
              </span>
            </p>

            <hr />

            {/* Description */}
            <h4 className="mt-2">Description:</h4>
            <p>{singleProduct.description}</p>

            <hr />

            <p id="product_seller mb-3">
              Sold by: <strong>{singleProduct.seller}</strong>
            </p>
          </div>
        </div>
      </div>
    )
  );
}
