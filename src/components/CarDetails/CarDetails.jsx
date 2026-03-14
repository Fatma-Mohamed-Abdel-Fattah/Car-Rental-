import React from "react";
import vector from "../../assets/imges/landing-page/sec-5/Vector.png";
import Audi from "../../assets/imges/landing-page/sec-5/Audi 1.png";
import user from "../../assets/imges/card/user.png";
import airConditioner from "../../assets/imges/card/d8wxke_2_.png";
import automatic from "../../assets/imges/card/Frame.png";
import door from "../../assets/imges/card/doors.png";
import styles from "./CarDetails.module.css";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
/**
 * CarDetails组件 - 显示汽车详情页面
 * 使用React和Hooks实现，包含获取和展示汽车信息的功能
 */
export default function CarDetails() {
   const { id } = useParams();
   const [vehicle, setVehicle] = useState(null);

   useEffect(() => {
      const getVehicle = async () => {
         try {
            let response = await axios.get(`https://myfakeapi.com/api/cars/${id}`);
            setVehicle(response?.data);
         } catch (error) {
            console.log(error);
         }
      };
      getVehicle();
   }, [id]);

   if (!vehicle) return <p>Loading....</p>;
   return (
      <>
         <div className="container">
            <div className="row">
               <nav aria-label="breadcrumb" data--h-bstatus="0OBSERVED">
                  <ol className="breadcrumb mt-md-5 mt-2 mx-md-5 mx-1" data--h-bstatus="0OBSERVED">
                     <li className="breadcrumb-item fs-5" data--h-bstatus="0OBSERVED">
                        <a href="/home" data--h-bstatus="0OBSERVED">
                           Home
                        </a>
                     </li>
                     <li className="breadcrumb-item fs-5" data--h-bstatus="0OBSERVED">
                        <a href="/home" data--h-bstatus="0OBSERVED">
                           Cars
                        </a>
                     </li>
                     <li className="breadcrumb-item active fs-5" aria-current="page" data--h-bstatus="0OBSERVED">
                        Car Details
                     </li>
                     <li className="breadcrumb-item active fs-5" aria-current="page" data--h-bstatus="0OBSERVED" />
                  </ol>
               </nav>
            </div>

            <div className="row">
               {" "}
               <div className="col-md-6">
                  <div className={styles.imgContainer}>
                     <img src={vector} alt="vector" className={styles.vector} />
                     <img src={Audi} alt="audi" className={styles.audi} />
                  </div>
               </div>
               <div className="col-md-6 ">
                  <div className={`${styles.textContainer} px-2`}>
                     <div className="specialTitle">
                        <div className={`${styles.whyChoosepopularBtn} popularBtn  col-md-12 `}>Why Choose Us</div>
                        <div className={`${styles.popularHeader} text-capitalize col-md-12  py-3`}>
                           <h2 className={` `}>We offer the best experience with our rental deals</h2>
                        </div>
                     </div>
                  </div>
                  <div className="d-flex mb-3 ">
                     <img src={user} alt="user" className="d-block me-2" />
                     <div className={styles.text}>
                        <small>2 Passanger.</small>
                     </div>
                  </div>
                  <div className="d-flex mb-3">
                     <img src={airConditioner} alt="airConditioner" className="d-block me-2" />
                     <div className={styles.text}>
                        <small>Air conditioning</small>
                     </div>
                  </div>
                  <div className="d-flex mb-3">
                     <img src={automatic} alt="automatic" className="d-block  me-2" />
                     <div className={styles.text}>
                        <small>CVT</small>
                     </div>
                  </div>
                  <div className="d-flex mb-4">
                     <img src={door} alt="door" className="d-block me-2" />
                     <div className={styles.text}>
                        <small>Door</small>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </>
   );
}
