import React from "react";
import Slider from "react-slick";
import person1 from "../../assets/imges/landing-page/sec-6/girll.png";
import person2 from "../../assets/imges/landing-page/sec-6/Rectangle 8 (1).png";
import styles from "./Testimonial.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

// import { useState, useEffect } from "react";
export default function Testimonial() {
   // const settings = {
   //    dots: false,
   //    infinite: true,
   //    slidesToShow: 2,
   //    slidesToScroll: 1,
   //    autoplay: true,
   //    autoplaySpeed: 2000,
   //    speed: 600,
   //    arrows: false,
   //    pauseOnHover: false,
   //    responsive: [
   //       {
   //          breakpoint: 767,
   //          settings: {
   //             slidesToShow: 1,
   //             slidesToScroll: 1
   //          }
   //       }
   //    ]
   // };
   return (
      <>
         <div className={styles.testimonialSection}>
            <div className="container py-5">
               <div className="row">
                  <div className="specialTitle">
                     <div className="popularBtn col-md-12 text-center">testimonial</div>

                     <div className={`${styles.popularHeader} text-capitalize col-md-12 text-center py-3`}>
                        <h2>what people say about us?</h2>
                     </div>
                  </div>
               </div>

               <Swiper
                  modules={[Autoplay]}
                  spaceBetween={20}
                  slidesPerView={2}
                  slidesPerGroup={2}
                  autoplay={{
                     delay: 2000,
                     disableOnInteraction: false
                  }}
                  speed={600}
                  loop={true}
                  breakpoints={{
                     0: {
                        slidesPerView: 1,
                        slidesPerGroup: 1
                     },
                     768: {
                        slidesPerView: 2,
                        slidesPerGroup: 2
                     }
                     // 992: {
                     //   slidesPerView: 2,
                     // }
                  }}
               >
                  <SwiperSlide>
                     <div className="p-3">
                        <div className={`card ${styles.cardTestimonial}`}>
                           <div className="row">
                              <div className="col-12 col-md-6">
                                 <div className={styles.imagee}>
                                    <img src={person1} alt="" className={styles.testimonialImg} />
                                 </div>
                              </div>

                              <div className="col-12 col-md-6">
                                 <div className="ms-3">
                                    <h3>
                                       5.5 <small>stars</small>
                                    </h3>
                                    <div className="d-flex">
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                    </div>
                                    <p>
                                       “I feel very secure when using caretall's services. Your customer care team is very enthusiastic
                                       and the driver is always on time.”
                                    </p>

                                    <div>
                                       <p>Charlie Johnson</p>
                                       <small className="text-muted">Last updated 3 mins ago</small>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </SwiperSlide>

                  <SwiperSlide>
                     <div className="p-3">
                        <div className={`card ${styles.cardTestimonial}`}>
                           <div className="row">
                              <div className="col-12 col-md-6">
                                 <div className={styles.imagee}>
                                    <img src={person2} alt="" className={styles.testimonialImg} />
                                 </div>
                              </div>

                              <div className="col-12 col-md-6">
                                 <div className="ms-3">
                                    <h3>
                                       5.5 <small>stars</small>
                                    </h3>
                                    <div className="d-flex">
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                    </div>

                                    <p>
                                       “I feel very secure when using caretall's services. Your customer care team is very enthusiastic
                                       and the driver is always on time.”
                                    </p>

                                    <div>
                                       <p>Charlie Johnson</p>
                                       <small className="text-muted">Last updated 3 mins ago</small>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </SwiperSlide>
                  <SwiperSlide>
                     <div className="p-3">
                        <div className={`card ${styles.cardTestimonial}`}>
                           <div className="row">
                              <div className="col-12 col-md-6">
                                 <div className={styles.imagee}>
                                    <img src={person1} alt="" className={styles.testimonialImg} />
                                 </div>
                              </div>

                              <div className="col-12 col-md-6">
                                 <div className="ms-3">
                                    <h3>
                                       5.5 <small>stars</small>
                                    </h3>
                                    <div className="d-flex">
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                    </div>
                                    <p>
                                       “I feel very secure when using caretall's services. Your customer care team is very enthusiastic
                                       and the driver is always on time.”
                                    </p>

                                    <div>
                                       <p>Charlie Johnson</p>
                                       <small className="text-muted">Last updated 3 mins ago</small>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </SwiperSlide>

                  <SwiperSlide>
                     <div className="p-3">
                        <div className={`card ${styles.cardTestimonial}`}>
                           <div className="row">
                              <div className="col-12 col-md-6">
                                 <div className={styles.imagee}>
                                    <img src={person2} alt="" className={styles.testimonialImg} />
                                 </div>
                              </div>

                              <div className="col-12 col-md-6">
                                 <div className="ms-3">
                                    <h3>
                                       5.5 <small>stars</small>
                                    </h3>
                                    <div className="d-flex">
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                       <i class="fa-solid fa-star text-warning"></i>
                                    </div>
                                    <p>
                                       “I feel very secure when using caretall's services. Your customer care team is very enthusiastic
                                       and the driver is always on time.”
                                    </p>

                                    <div>
                                       <p>Charlie Johnson</p>
                                       <small className="text-muted">Last updated 3 mins ago</small>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </SwiperSlide>
               </Swiper>
            </div>
         </div>
         {/* <div className={styles.testimonialSection}>
            <div className="container py-5">
               <div className="row">
                  <div className="specialTitle">
                     <div className={`popularBtn col-md-12 text-center`}>testimonial</div>
                     <div className={`${styles.popularHeader} text-capitalize col-md-12 text-center py-3`}>
                        <h2 className={` `}>what people say about us?</h2>
                     </div>
                  </div>
               </div>
               <Slider {...settings}>
                  <div className="p-3">
                     <div className={`card ${styles.cardTestimonial}`}>
                        <div className="row ">
                           <div className={` col-12 col-md-6 `}>
                              <div className={styles.imagee}>
                                 <img src={person1} alt="" className={`${styles.testimonialImg} `} />
                              </div>
                           </div>

                           <div className="col-12 col-md-6">
                              <div className="ms-3">
                                 <h3>
                                    5.555 <small>stars</small>
                                 </h3>
                                 <p>
                                    “I feel very secure when using caretall's services. Your customer care team is very enthusiastic
                                    and the driver is always on time.”
                                 </p>
                                 <div>
                                    <p>Charlie Johnson</p>
                                    <small className="text-muted">Last updated 3 mins ago</small>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="p-3">
                     <div className={`card ${styles.cardTestimonial}`}>
                        <div className="row">
                           <div className="col-12 col-md-6">
                              <div className={styles.imagee}>
                                 <img src={person2} alt="" className={styles.testimonialImg} />
                              </div>
                           </div>
                           <div className="col-12 col-md-6">
                              <div className="ms-3">
                                 <h3>
                                    5.5 <small>stars</small>
                                 </h3>
                                 <p>
                                    “I feel very secure when using caretall's services. Your customer care team is very enthusiastic
                                    and the driver is always on time.”
                                 </p>
                                 <div>
                                    <p>Charlie Johnson</p>
                                    <small className="text-muted">Last updated 3 mins ago</small>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="p-3">
                     <div className={`card ${styles.cardTestimonial}`}>
                        <div className="row">
                           <div className=" col-12 col-md-6">
                              <div className={styles.imagee}>
                                 <img src={person1} alt="" className={`${styles.testimonialImg} `} />
                              </div>
                           </div>

                           <div className="col-12 col-md-6">
                              <div className="ms-3">
                                 <h3>
                                    5.555 <small>stars</small>
                                 </h3>
                                 <p>
                                    “I feel very secure when using caretall's services. Your customer care team is very enthusiastic
                                    and the driver is always on time.”
                                 </p>
                                 <div>
                                    <p>Charlie Johnson</p>
                                    <small className="text-muted">Last updated 3 mins ago</small>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="p-3">
                     <div className={`card ${styles.cardTestimonial}`}>
                        <div className="row">
                           <div className=" col-12 col-md-6">
                              <div className={styles.imagee}>
                                 <img src={person2} alt="" className={styles.testimonialImg} />
                              </div>
                           </div>
                           <div className="col-12 col-md-6">
                              <div className="ms-3">
                                 <h3>
                                    5.5 <small>stars</small>
                                 </h3>
                                 <p>
                                    “I feel very secure when using caretall's services. Your customer care team is very enthusiastic
                                    and the driver is always on time.”
                                 </p>
                                 <div>
                                    <p>Charlie Johnson</p>
                                    <small className="text-muted">Last updated 3 mins ago</small>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </Slider>
            </div>
         </div> */}
      </>
   );
}
