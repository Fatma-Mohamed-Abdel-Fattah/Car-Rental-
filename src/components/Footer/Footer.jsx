import React from "react";
import logo from "../../assets/imges/footer/logo-footer.png";
import location from "../../assets/imges/footer/location.png";
import call from "../../assets/imges/footer/call.png";
import sms from "../../assets/imges/footer/sms.png";
import facebook from "../../assets/imges/footer/facebook.png";
import instagram from "../../assets/imges/footer/instagram.png";
import youtube from "../../assets/imges/footer/youtube.png";
import styles from "./Footer.module.css";
export default function Footer() {
   return (
      <>
         <div className={styles.footer}>
            <div className="container">
               <div className="row">
                  {/* Fooooter */}
                  
                    <div className="col-md-5">
                    <div className="d-flex justify-content-between">
                      <div className="contactDiv">
                        <div>
                            <img src={logo} alt="logo" className='mb-3'/>
                        </div>
                        <div className="d-flex mb-2">
                            <img src={location} alt="location" className="me-1" />
                            <small>25566 Hc 1,Glenallen, Alaska, 99588, USA</small>
                        </div>
                        <div className="d-flex mb-2">
                            <img src={call} alt="call" className="me-1" />
                            <small>+603 4784 273 12</small>
                        </div>
                        <div className="d-flex mb-2">
                            <img src={sms} alt="sms" className="me-1" />
                            <small>rentcars@gmail.com</small>
                        </div>
                      </div>
                    
                      <div className={styles.ourProductDiv}>
                        <h6 className='text-capitalize mb-3'>our products</h6>
                        <ul>
                          <li><a href="">Carrers</a></li>
                          <li><a href="">cars</a></li>
                            <li><a href="">Packages</a></li>
                            <li><a href="">Features</a></li>
                            <li><a href="">Priceline</a></li>
                        </ul>
                      </div>
                  </div>
                  </div>
                  <div className="col-md-7">
                  <div className="d-flex justify-content-around">
                   <div className={styles.aboutCarRent}>
                        <h6 className='text-capitalize mb-3'>about rent cars</h6>
                        <ul>
                          <li><a href="">why choose us</a></li>
                          <li><a href="">our story</a></li>
                            <li><a href="">investor relations</a></li>
                            <li><a href="">press center</a></li>
                            <li><a href="">advertise</a></li>
                        </ul>
                      </div>
                      <div className={styles.resources}>
                        <h6 className='text-capitalize mb-3'>resources</h6>
                        <ul>
                          <li><a href="">download</a></li>
                          <li><a href="">help center</a></li>
                            <li><a href="">guides</a></li>
                            <li><a href="">partner network</a></li>
                            <li><a href="">cruises</a></li>
                            <li><a href="">developer</a></li>
                        </ul>
                      </div>
                        <div className={styles.followUs}>
                        <h6 className='text-capitalize mb-3'>follow us</h6>
                        <img src={facebook} alt="facebook" className='me-1'/>
                        <img src={instagram} alt="instagram" className='me-1'/>
                        <img src={youtube} alt="youtube" className='me-1'/>
                        </div>
                  </div>

                  </div>
               </div>
               <hr />
               <p className=" py-3 mb-0 ">Copyright 2023 ・ Rentcars, All Rights Reserved</p>
            </div>
         </div>
      </>
   );
}
