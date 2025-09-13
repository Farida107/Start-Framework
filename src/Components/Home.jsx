import React from 'react'

export default function Home() {
  return (
   <header className='home text-white text-center py-5 d-flex align-items-center justify-content-center flex-column'>
    <img src='/public/images/imgi_1_avataaars.svg' className='py-5'></img>
<h2 className='fw-bold text-uppercase fs-1'>start framework</h2>
<div className='divider d-flex align-items-center justify-content-center my-4'>
    <div className='line bg-white'></div>
     <i class="fa-solid fa-star mx-3 fs-6" ></i>
     <div className='line bg-white'></div>
</div>
<p className='fs-6'>Graphic Artist - Web Designer - Illustrator</p>
   </header>
  );
}
