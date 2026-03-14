import React, { useEffect, useState } from "react";
// import car1 from "../../assets/imges/card/car1.png";
// import car2 from "../../assets/imges/card/car2.png";
// import car3 from "../../assets/imges/card/car3.png";
// import star from "../../assets/imges/card/star.png";
// import user from "../../assets/imges/card/user.png";
// import airConditioner from "../../assets/imges/card/d8wxke_2_.png";
// import automatic from "../../assets/imges/card/Frame.png";
import axios from "axios";

import styles from "./Vehicles.module.css";
// import { useNavigate } from "react-router-dom";
import Vehicle from "../Vehicle/Vehicle";

export default function Vehicles() {
    let [cars, setCars] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
const carsPerPage = 16;
const indexOfLastCar = currentPage * carsPerPage;
const indexOfFirstCar = indexOfLastCar - carsPerPage;

const currentCars = cars.slice(indexOfFirstCar, indexOfLastCar);
const totalPages = Math.ceil(cars.length / carsPerPage);
  

 
   useEffect(() => {
      let getCars = async () => {
         let response = await axios.get("https://myfakeapi.com/api/cars/");
         let data = response.data.cars;
         setCars(data);
         //  let carWithImg =()=> {
      };
      getCars();
   }, []);
       // Handlers for Prev / Next
  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };
  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };
  const renderPageNumbers = () => {
    let pages = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage <= 3) endPage = Math.min(totalPages, maxPagesToShow);
    if (currentPage >= totalPages - 2) startPage = Math.max(1, totalPages - maxPagesToShow + 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          className={`btn mx-1 ${currentPage === i ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setCurrentPage(i)}
        >
          {i}
        </button>
      );
    }

    // Add ellipsis and first/last page if needed
    if (startPage > 1) {
      pages.unshift(
        <span key="start-ellipsis" className="mx-1">
          1 ...
        </span>
      );
    }
    if (endPage < totalPages) {
      pages.push(
        <span key="end-ellipsis" className="mx-1">
          ... {totalPages}
        </span>
      );
    }

    return pages;
  };
   return (
      // <div>Vehicles</div>
      <>
         <div className="container">
            <div className="row">
            <nav aria-label="breadcrumb" data--h-bstatus="0OBSERVED"><ol className="breadcrumb" data--h-bstatus="0OBSERVED"><li className="breadcrumb-item" data--h-bstatus="0OBSERVED"><a href="/home" data--h-bstatus="0OBSERVED">Home</a></li><li class="breadcrumb-item active" aria-current="page" data--h-bstatus="0OBSERVED">cars</li></ol></nav>
               <div className="specialTitle">
                  <div className={`popularBtn col-md-12 text-center`}>popular rental deals</div>
                  <div className={`${styles.popularHeader} text-capitalize col-md-12 text-center py-3`}>
                     <h2 className={` `}>most popular cars rental</h2>
                  </div>
               </div>
            </div>
            <div className="row">
               {currentCars.map((car, index) => (
               <Vehicle car={car} key={index} index={index}/>
               ))}
               {/* <button className={`btn btn-outline-secondary my-4  ${styles.showAllBtn}`} onClick={()=>navigate('home/vehicles')}>show all vehicles <i class="fa-solid fa-right-long"></i></button> */}
            </div>
         </div>
        {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center mt-4">
        <button className="btn btn-outline-primary mx-1" onClick={handlePrev} disabled={currentPage === 1}>
          Previous
        </button>

        {renderPageNumbers()}

        <button className="btn btn-outline-primary mx-1" onClick={handleNext} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
{/* ))} */}
      </>
   );
}
