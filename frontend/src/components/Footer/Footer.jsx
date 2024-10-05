import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img id="image" src={assets.KORE_CAFE} alt="" />
            <p>KORE Food Cafe is committed to delivering high-quality meals using fresh, premium ingredients.the food is made with care and precision, highlighting both traditional indian food
 the cafe's open layout and cozy seating arrangements create a relaxed environment. KORE Food Cafe offers a range of pricing options to suit different budgets.
</p>
            <div className="footer-social-icons">
               <a href='https://www.facebook.com/kore.s.716'> <img src={assets.facebook_icon} alt="" /></a>
               <a href=""><img src={assets.twitter_icon} alt="" /></a> 
               <a href="https://www.linkedin.com/in/sangmeshwar-kore-35790b262"><img src={assets.linkedin_icon} alt="" /></a> 
               <a href="https://wa.me/8329364205"><img src={assets.WhatsApp_icon} alt="" /></a> 
               <a href="https://www.instagram.com/sangmeshwar_kore17?igsh=MW43dTdvemM0djY4Zw=="><img src={assets.Instagram} alt="" /></a> 
               

                
               
                
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
               <a href='#header'><li>Home</li></a> 
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <a href='tel:08329364205'>+91-8329364205</a>
                <p><a href='mailto:sangmeshwarkore122@gmail.com'>sangmeshwarkore122@gmail.com</a></p>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright 2024 © koreCafe.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer
