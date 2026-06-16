import Image from 'next/image'

import { IoShareSocialSharp } from "react-icons/io5";

import {newsData} from '../data'


const LatestNews = () => {

  return (
    <div className='flex flex-col items-center justify-center w-full mt-[80px] '>
      
      <main className=' m-4 max-w-[900px] w-[100%] '>
        <h2 className='text-[1.5rem] font-bold border-b-2'>Latest News</h2>
        
        <section className='post flex flex-col items-cetner m-2'>
       
       {
        newsData.map((newsData)=>(
      
           <article key={newsData.id} className=' p-2  mb-6 '>
        
          <Image className='border-[2px] rounded-[1rem]'
           src={newsData.image} alt={newsData.image} width={1000} height={400}/>
          <div className='text-right mr-6 underline'>10/5/2026</div>
          <h1 className='font-extrabold text-[2rem] max-md:text-[1.5rem]'>{newsData.title}</h1>
          <p className='text-[1.1rem]'>{newsData.description}</p>
           <div className='likeShare flex items-center gap-2 my-2 '>
             <span className='likeShareBtn'>👍</span> 
             <span className='likeShareBtn'>👎</span>
             <span className='likeShareBtn'><IoShareSocialSharp /></span>
          </div>
        </article>
      
        ))
       }
       
      

       </section>

       </main>
    </div>
  )
}

export default LatestNews