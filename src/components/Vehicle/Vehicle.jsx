import React from 'react'
import car1 from "../../assets/imges/card/car1.png";
import car2 from "../../assets/imges/card/car2.png";
import car3 from "../../assets/imges/card/car3.png";
import star from "../../assets/imges/card/star.png";
import user from "../../assets/imges/card/user.png";
import airConditioner from "../../assets/imges/card/d8wxke_2_.png";
import automatic from "../../assets/imges/card/Frame.png";
import { useNavigate } from 'react-router-dom';

export default function Vehicle(props) {
      const navigate = useNavigate();
       let carImages = [car1, car2, car3];
   let {car,index}=props;
  return (
    <>
         <div className="col-md-3" >
                     <div className="card p-3">
                        <img className="w-100" src={carImages[index % carImages.length]} alt="carImg" />
                        <h5>{car.car}</h5>
                        <div className="flex">
                           <img className="" src={star} alt="start" />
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
                              <i class="fa-solid fa-calendar-days"></i>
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
    </>
  )
}
