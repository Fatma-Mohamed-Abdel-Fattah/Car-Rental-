import React from 'react'
import styles from './NotFound.module.css'
import Notfound from '../../assets/imges/not-found/404-not-found.png'
export default function NotFound() {
  return (
    <>
     <div className={` ${styles.notfound}`}><img src={Notfound} alt="Notfound" className=""/></div>
    </>
  )
}
