import React, { useContext, useState } from "react";
import Navbar from "../Home/Navbar";
import { NavLink } from "react-router";
import { apiValue } from "../Data/ApiData";
import { CartProvider, useCart } from "react-use-cart";

function Page() {
  const [search, setSearch] = useState(0);
  const data = useContext(apiValue);

  const getValue = (event) => {
    setSearch(event.target.value);
  };
  const {addItem} = useCart();

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-md-10 m-auto">
            <input
              onChange={getValue}
              type="text"
              className="form-control mt-2"
              placeholder="Search.."
            ></input>
          </div>
          {data.map((item) => {
            return search == 0 ? (
              <div className="col-md-4 text-center mb-5">
                <img src={item.images[0]} className=" w-100" alt=""></img>
                <h5>Name: {item.title}</h5>
                <h6>Price:{item.price}$</h6>
                <h6>ID:{item.id}</h6>
                <NavLink
                  to={`/details/${item.id}`}
                  className="btn btn-dark form-control"
                >
                  {" "}
                  <i class="fa-solid fa-eye mr-1"></i>Details
                </NavLink>
                  <button onClick={()=> addItem(item)} className="btn btn-dark form-control my-2"><i class="fa-solid fa-cart-shopping mr-1"></i>Add To Cart</button>
              </div>
            ) : item.id == search ||
              item.title.toLowerCase().includes(search.toLowerCase()) ? (
              <div className="col-md-4 text-center mb-5">
                <img src={item.images[0]} className=" w-100" alt=""></img>
                <h5>Name: {item.title}</h5>
                <h6>Price:{item.price}$</h6>
                <h6>ID:{item.id}</h6>
                <NavLink
                  to={`/details/${item.id}`}
                  className="btn btn-dark form-control"
                >
                  {" "}
                  <i class="fa-solid fa-eye mr-1"></i>Details
                </NavLink>
              </div>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}

function ProductPage() {
  return (
    <CartProvider>
      <Navbar />
      <br></br>
      <br></br>
      <br></br>
      <Page/>
    </CartProvider>
  );
}

export default ProductPage;
