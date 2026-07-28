import React from 'react'
import { socialImgs } from '../constants'

const Footer = () => {
  return (
    <footer className='footer'>
        <div className='footer-container'>
            <div className='flex flex-col justify-center md:items-start items-center'>
                <a href="https://medium.com/@aryandhiman003">Visit my blog</a>
            </div>
            <div className='socials'>
                {socialImgs.map((img)=>(
                    <a key={img.name} href={img.url} target="_blank" rel="noreferrer" className='icon'>
                        <img 
                            src={img.imgPath} 
                            alt={img.name} 
                            className={`object-contain ${
                                img.name === 'leetcode' ? 'w-4/5 h-4/5' :
                                img.name === 'github' ? 'w-2/3 h-2/3' :
                                'w-1/2 h-1/2'
                            }`}  
                        />
                    </a>
                ))}
            </div>
            <div className='flex flex-col justify-center'>
                <p className='text-center md:text-end'>
                     © {new Date().getFullYear()} Aryan Dhiman. All rights reserved. 
                </p>
            </div>
        </div>
    </footer>
  )
}

export default Footer
