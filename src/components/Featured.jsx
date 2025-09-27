import { motion, useAnimation } from 'framer-motion'
import React, { useState } from 'react'

function Featured() {
  
    const cards =[useAnimation(),useAnimation()];

  const handleHover=(index)=>{
     cards[index].start({y:"0"})
  }
  const handleHoverEnd=(index)=>{
    cards[index].start({y:"100%"})
 }

  return (
    <div className='w-full py-20'>
         <div className='w-full border-b-[1px] border-zinc-700 pb-20 '>
            <h1 className='text-7xl   px-20 font["Neue_Montreal"] tracking-tight'>Featured Projects</h1> 
         </div>
     
          <div className="px-20 cards w-full flex gap-10 mt-10">
            <motion.div 
             onHoverStart={()=>handleHover(0)}
               onHoverEnd={()=> handleHoverEnd(0)}
                className='cardcontainer relative w-1/2 h-[75vh] '>
                  <h1 className="absolute flex text-[#CDEA68] overflow-hidden left-full -translate-x-1/2 top-1/2 -translate-y-1/2 leading-none tracking-tighter text-8xl  z-10">
                   {"FYDE".split("").map((item, index)=>(
                     <motion.span 
                         initial={{y:"100%"}}
                         animate={cards[0]}
                         transition={{ease:[0.22, 1, 0.36, 1],delay:index*.05}}
                         className="inline-block" >{item}</motion.span>
                     ))}
                </h1>
              <div className='card w-full h-full rounded-xl'>
                 <img className="w-full h-full bg-cover"src="https://ochi.design/wp-content/uploads/2023/09/Fyde7-550x500.png" alt="" />
              </div>
            </motion.div>
            <motion.div 
               onHoverStart={()=>handleHover(1)}
               onHoverEnd={()=> handleHoverEnd(1)} 
            className='cardcontainer relative w-1/2 h-[75vh] '>
              
              <h1 className="absolute flex overflow-hidden text-[#CDEA68] right-full  translate-x-1/2 top-1/2 -translate-y-1/2 leading-none tracking-tighter text-8xl  ">
                {"VISE".split("").map((item, index)=>(
                   <motion.span 
                   initial={{y:"100%"}}
                   animate={cards[1]}
                    transition={{ease:[0.22, 1, 0.36, 1],delay:index*0.05}}
                    className="inline-block" >{item}</motion.span>
                ))}
                </h1>
                <div className='card w-full h-full rounded-xl '>
                  <img className="w-full h-full bg-cover"src="https://ochi.design/wp-content/uploads/2022/09/Vise_front2-663x551.jpg" alt="" />
                </div>
            </motion.div>
         </div>
         <div className='flex'>
         <div className='w-1/2  flex gap-3 px-20 mt-5 overflow-hidden'>
         <h1 className='border-2 p-2 rounded-3xl  px-4'>AUDIT</h1>
            <h1 className='border-2 rounded-3xl  px-4 p-2'>COPYWRITING</h1>
            <h1 className='border-2 p-2 rounded-3xl  px-4'>SALES DECK</h1>
            <h1 className='border-2 rounded-3xl  px-4 p-2'>SLIDES DESIGN</h1>
         </div>
         <div className='w-1/2  flex gap-3 px-20 mt-5 overflow-hidden'>
         <h1 className='border-2 p-2 rounded-3xl  px-4'>AGENCY</h1>
            <h1 className='border-2 rounded-3xl  px-4 p-2'>COMPANY PRESENTATION</h1>
          
         </div>
         </div>
         
         
     
           
    </div>
  )
}

export default Featured