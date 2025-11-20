import { BrowserRouter, Link } from 'react-router-dom';


export default function Product({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.images[0].image}
        alt={product.name}
        className="product-image"
      />
      <div className="product-body">
        <h5 className="product-title">{product.name}</h5>
        <p className="product-desc">{product.description}</p>
        <h6 className="product-price">₹{product.price}</h6>
     
        <Link to={"/product/" + product._id} className="product-btn">
          View Details
        </Link>
        
      </div>
    </div>
  );
}
