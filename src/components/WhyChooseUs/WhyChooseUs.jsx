import React from 'react'
import vector from '../../assets/imges/landing-page/sec-5/Vector.png'
import Audi from '../../assets/imges/landing-page/sec-5/Audi 1.png'
import user from '../../assets/imges/landing-page/sec-5/user.png'
import message from '../../assets/imges/landing-page/sec-5/message.png'
import chat from '../../assets/imges/landing-page/sec-5/chat.png'
import styles from './WhyChooseUs.module.css'
export default function WhyChooseUs() {
  return (
    <>
      <div className="row">
         <div className="col-md-6">
         <div className={styles.imgContainer}>
         <img src={vector} alt="vector" className={styles.vector}/>
         <img src={Audi} alt="audi" className={styles.audi}/>
         </div>
         </div>

         <div className="col-md-6 ">
         <div className={`{styles.textContainer} px-2`}>
         <div className="specialTitle">
            <div className={`${styles.whyChoosepopularBtn} popularBtn  col-md-12 `}>Why Choose Us</div>
            <div className={`${styles.popularHeader} text-capitalize col-md-12  py-3`}>
               <h2 className={` `}>We offer the best experience with our rental deals</h2>
            </div>
         </div>
         </div>
          <div className="d-flex mb-3 ">
          <img src={user} alt="user" className='d-block me-5'/>
          <div className={styles.text}>
            <h6>Best price guaranteed</h6>
            <small>Find a lower price? We’ll refund you 100% of the difference.</small>
          </div>
          </div>
           <div className="d-flex mb-3">
          <img src={user} alt="user" className='d-block me-5'/>
          <div className={styles.text}>
            <h6>24 hour car delivery</h6>
            <small>Book your car anytime and we will deliver it directly to you</small>
          </div>
          </div>
           <div className="d-flex mb-3">
          <img src={message} alt="user" className='d-block me-5'/>
          <div className={styles.text}>
            <h6>Best price guaranteed</h6>
            <small>Find a lower price? We’ll refund you 100% of the difference.</small>
          </div>
          </div>
           <div className="d-flex mb-4">
          <img src={chat} alt="user" className='d-block me-5'/>
          <div className={styles.text}>
            <h6>24/7 technical support</h6>
            <small>Have a question? Contact Rentcars support any time when you have problem</small>
          </div>
          </div>
         </div>
      </div>
    </>
  )
}
