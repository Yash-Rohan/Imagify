import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import {motion} from 'framer-motion'

const Testimonials = () => {
  return (
    <motion.div 
     initial={{ opacity: 0.2, y: 100 }}
    transition={{ duration: 1 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className='flex flex-col items-center justify-center my-20 py-12'>

      <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>Customer Testimonials</h1>
      <p className='text-gray-500 mb-12'>What Our Users Are Saying</p>

      <div className='flex flex-wrap gap-6'>
        {testimonialsData.map((testimonial, index) => (
          <div 
            key={index} 
            className='bg-white/20 p-8 rounded-lg shadow-md w-80 cursor-pointer hover:scale-[1.02] transition-all'
          >
            {/* horizontal layout */}
            <div className='flex items-center gap-4 mb-4'>
              <img 
                src={testimonial.image} 
                alt="" 
                className='rounded-full w-14 h-14 object-cover'
              />
              <div>
                <h2 className='text-lg font-semibold'>{testimonial.name}</h2>
                <p className='text-gray-500 text-sm'>{testimonial.role}</p>
              </div>
            </div>

            {/* stars */}
            <div className='flex mb-4'>
              {Array(testimonial.stars).fill().map((item, idx) => (
                <img key={idx} src={assets.rating_star} alt='' className='w-4 h-4'/>
              ))}   
            </div>

            {/* feedback text */}
            <p className='text-sm text-gray-600'>{testimonial.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default Testimonials
