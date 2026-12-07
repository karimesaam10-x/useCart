import React, { useContext } from 'react'
import Navbar from '../Home/Navbar'
import { NavLink, useParams } from 'react-router'
import { apiValue } from '../Data/ApiData';

function DetailsPage() {
  const {id} = useParams();
   const index = id-1;
   const data = useContext(apiValue);
  return (
    <div>
        <Navbar/>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <div className='container'>
              {data.length == 0 ? null : (
                <div className='row'>

            <div className='col-md-6'>
                <img src={data[index].images[0]} className='w-100'></img>
            </div>
            <div className='col-md-6 mt-5 pt-5 text-center'>
              <h4 className='mt-3'>Name: {data[index].title}</h4>
              <h6 className='mt-3'>Brand: {data[index].brand}</h6>
              <h6 className='mt-3'>Category: {data[index].category}</h6>
              <h6 className='mt-3'>Stock: {data[index].stock}</h6>
              <h6 className='mt-3'>Discount: {data[index].discountPercentage}%</h6>
              <h6 className='mt-3'>Rating: {data[index].rating} of 5</h6>
              <h6 className='mt-3'>Price: {data[index].price}$</h6>
              <h6 className='mt-3'>ID: {data[index].id}</h6>
              <NavLink to="/product" className="btn btn-dark form-control">Continue Shopping</NavLink>

            </div>
                </div>
              )}
              </div>



        </div>
  )
}

export default DetailsPage