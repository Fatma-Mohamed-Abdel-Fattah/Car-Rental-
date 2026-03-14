import React from 'react'
import styles from './Steps.module.css'
import img1 from '../../assets/imges/landing-page/car-icon.png'
import img2 from '../../assets/imges/landing-page/location.png'

export default function Steps() {
  return (
    <>
      <div className="container">
         <div className="row">
            <div className="specialTitle">
               <div className={`popularBtn col-md-12 text-center`}>how it work</div>
               <div className={`${styles.popularHeader} text-capitalize col-md-12 text-center py-3`}>
                  <h2 className={` `}>Rent with following 3 working steps</h2>
               </div>
            </div>
            
         </div>
         <div className={` row  ${styles.stepss} `}>
            <div className="col-md-4">
               <div className="item">
                <img src={img1} alt="img1" className={styles.stepImg} />
                <h5>Choose location</h5>
                <p>Choose your and find your best car</p>
               </div>
            </div>
            <div className="col-md-4">
               <div className="item">
                <img src={img2} alt="img1" className={styles.stepImg}/>
                <h5>Pick-up date</h5>
                <p>Select your pick up date and time to book your car</p>
               </div>
            </div>
            <div className="col-md-4">
               <div className="item">
                <img src={img1} alt="img1" className={styles.stepImg}/>
                <h5>Book your car</h5>
                <p>Book your car and we will deliver it directly to you</p>
               </div>
            </div>
         </div>
         </div>
    </>
  )
}
