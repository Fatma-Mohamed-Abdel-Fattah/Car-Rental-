import React from "react";
import animetedCar from '../../assets/imges/landing-page/car 2 1.png'
import shap from '../../assets/imges/landing-page/Frame.png'
import styles from './Hero.module.css'
export default function Hero() {
   return (
      <>
      {/* <div  className="bg-warning h-100"> */}
      <div className={`${styles.heroSec} `}>
      <img className={styles.shapImg} src={shap} alt="heroShap" />
         <div className="container  h-100">
          <div className="row   h-100">
            <div className="col-md-4  h-100">
            <div className={`${styles.textItem} h-100   `}>
          <div className={styles.heroCaption}>
              <h1>Find, book and rent a car <span className={styles.mySpan}>Easily</span></h1>
              <p>Get a car wherever and whenever you need it with your IOS and Android device.</p>
            </div>
            </div>
            
            
            </div>
            <div className="col-md-8  h-100" >
               <div className={`${styles.carAnimation}  position-relative `}>
               
                <img className={styles.animatedImg} src={animetedCar} alt="" />
            </div>
            </div>
          </div>
         </div>
         </div>
         {/* </div> */}
      </>
   );
}
