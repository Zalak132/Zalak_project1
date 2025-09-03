import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8091/api/products");
      console.log("Fetched products:", response.data);  
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      setIsError(true);
    }
  };

  fetchData();
}, []);


  if (isError) {
    return (
      <h2 className="text-center" style={{ padding: "10rem" }}>
        Something went wrong...
      </h2>
    );
  }

    return (
    <>
      <div className="grid">
        {products.map((product) => (
          <div
            className="card mb-3"
            key={product.prod_id}
            style={{
              width: "18rem",
              height: "14rem",
              boxShadow: "rgba(0, 0, 0, 0.24) 0px 2px 3px",
              margin: "10px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Link
              to={`/product/${product.prod_id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div
                className="card-body"
                style={{
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "10px",
                }}
              >
                <div>
                  <h5 className="card-title" style={{ margin: "0 0 10px 0" }}>
                    {product.name.toUpperCase()}
                  </h5>
                  <span className="card-brand">
                    by <i style={{ fontStyle: "italic" }}>{product.brand}</i>
                  </span>
                </div>
                <div>
                  <h5
                    className="card-text"
                    style={{ fontWeight: "600", margin: "10px 0" }}
                  >
                    {"$" + product.price}
                  </h5>
                  <button
                    className="btn btn-primary"
                    style={{ width: "100%", marginTop: "15px" }}
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;
