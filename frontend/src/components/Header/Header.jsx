import React from 'react'
import './Header.css'

const Header = () => {
    return (
       <a href='#explore-menu'>
         <div className='header' id='header'>
            <div className='header-contents'>
                <h2>Order your favourite food here</h2>
                <p>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.</p>
                <a href='#explore-menu' onClick={() => setMenu("menu")}>View Menu</a>
            </div>
        </div>
       </a>
    )
}

export default Header
