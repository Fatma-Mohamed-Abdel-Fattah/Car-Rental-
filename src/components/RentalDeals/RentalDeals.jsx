import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./RentalDeals.module.css";
import car1 from "../../assets/imges/card/car1.png";
import car2 from "../../assets/imges/card/car2.png";
import car3 from "../../assets/imges/card/car3.png";
import star from "../../assets/imges/card/star.png";
import user from "../../assets/imges/card/user.png";
import airConditioner from "../../assets/imges/card/d8wxke_2_.png";
import automatic from "../../assets/imges/card/Frame.png";
export default function RentalDeals() {
   const carImages = [car1, car2, car3];
   let [Cars, setCars] = useState([]);
   let [search, setSearch] = useState("");
   const filteredCars = Cars.filter((car) => car.car.toLowerCase().includes(search.toLowerCase()));
  

   const navigate = useNavigate();
   useEffect(() => {
      let getCars = async () => {
         let response = await axios.get("https://myfakeapi.com/api/cars/");
         let data = response.data.cars;
         setCars(data);
         console.log(data);
      };
      getCars();
   }, []);

   return (
      <>
         <div className="container">
            <div className="row">
               <div className="container my-4">
                  <div className="row justify-content-center">
                     <div className="col-md-10">
                        <div className="d-flex align-items-center border rounded-pill overflow-hidden shadow-sm">
                           {/* icon */}
                           <span className="px-3 text-secondary">
                              <i className="fa-solid fa-location-dot"></i>
                           </span>

                           {/* input */}
                           <input
                              type="text"
                              className="form-control border-0"
                              placeholder="Search by car model"
                              value={search}
                              onChange={(e) => setSearch(e.target.value)}
                           />

                           {/* button */}
                           <button className="btn btn-primary px-4">Search</button>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="specialTitle">
                  <div className={`popularBtn col-md-12 text-center`}>popular rental deals</div>
                  <div className={`${styles.popularHeader} text-capitalize col-md-12 text-center py-3`}>
                     <h2 className={` `}>most popular cars rental</h2>
                  </div>
               </div>
            </div>
            <div className="row">
               {filteredCars.slice(0, 4).map((car, index) => (
                  <div className="col-md-3" key={car.id}>
                     <div className="card p-3">
                        <img className="w-100" src={carImages[index % carImages.length]} alt="carImg" />
                        <h5>{car.car}</h5>
                        <div className="flex">
                           <img className={styles.star} src={star} alt="start" />
                           <small className="text-muted">(1345 reviews)</small>
                        </div>
                        <div className="d-flex justify-content-between">
                           <div>
                              <img src={user} alt="user" />
                              <small className="text-muted">2Passanger</small>
                           </div>
                           <div>
                              <img src={airConditioner} alt="airConditioner" />
                              <small className="text-muted">Air conditioning</small>
                           </div>
                        </div>
                        <div className="d-flex justify-content-between">
                           <div>
                              <i className="fa-solid fa-calendar-days"></i>
                              <small className="text-muted">2021</small>
                           </div>
                           <div>
                              <img src={automatic} alt="airConditioner" />
                              <small className="text-muted">Automatic</small>
                           </div>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between">
                           <div>
                              {" "}
                              <p className="text-muted">Price</p>
                           </div>
                           <div className="d-flex">
                              <h6>{car.price}</h6>
                              <span className="text-muted">/day</span>
                           </div>
                        </div>
                        <button className="btn btn-primary text-white" onClick={() => navigate(`/vehicles/${car.id}`)}>
                           View Details <i className="fa-solid fa-arrow-right"></i>
                        </button>
                     </div>
                  </div>
               ))}
               <button className={`btn btn-outline-secondary my-4  ${styles.showAllBtn}`} onClick={() => navigate(`/vehicles`)}>
                  show all vehicles <i class="fa-solid fa-right-long"></i>
               </button>
            </div>
         </div>
      </>
   );
}
