import React from "react";
import styles from "./DownloadApp.module.css";
import vector from '../../assets/imges/landing-page/sec-5/Vector.png'
import img1 from "../../assets/imges/landing-page/sec-7/img1.png";
import img2 from "../../assets/imges/landing-page/sec-7/img2.png";
import img3 from "../../assets/imges/landing-page/sec-7/iPhone-14.png";
export default function DownloadApp() {
   return (
      <>
         <div className="container py-4 ">
            <div className="row">
               <div className="col-md-6">
                  <div className={styles.formItem}>
                  <img src={vector} alt="vector" className={styles.vector}/>
                     <h2>
                        Download Rentcars App for <span>FREE</span>
                     </h2>
                     <small className="py-3">For faster, easier booking and exclusive deals.</small>
                     <div className={`{styles.imgContainer} mt-3 `}>
                        <img src={img1} alt="img1"  className={`me-3`}/>
                        <img src={img2} alt="img2" />
                     </div>
                     <form action="" className={styles.myForm}>
                        <input type="text" placeholder="Name" className="form-control" />
                        <input type="number" placeholder="Phone" className="form-control mt-3" />
                        <input type="text" placeholder="Email" className="form-control mt-3" />
                        <button className="btn btn-primary mt-2 ">submit</button>
                     </form>
                  </div>
               </div>
               <div className="col-md-6">
               <div className={styles.image}>
                  <img src={img3} alt="iphone" />
               </div>
               </div>

            </div>
         </div>
      </>
   );
}
