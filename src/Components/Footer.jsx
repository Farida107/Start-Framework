import React from 'react'

export default function Footer() {
  return (
    <>
    
    <footer className='text-white text-center py-5'>
      <div className="container pb-5">
        <div className="row pt-5">
          <div className='col-md-4'>
            <h3 className='text-uppercase'>Location</h3>
            <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
          </div>
          <div className='col-md-4'>
            <h3 className='text-uppercase'>AROUND THE WEB</h3>
            <div className='d-flex justify-content-center gap-3'>
          <a href='#' className='p-2 text-white border rounded-circle'><i class="fa-brands fa-facebook fs-6"></i></a>
          <a href='#' className='p-2 text-white border rounded-circle'><i class="fa-brands fa-twitter"></i></a>
          <a href='#' className='p-2 text-white border rounded-circle'><i class="fa-brands fa-linkedin-in"></i></a>
          <a href='#' className='p-2 text-white border rounded-circle'><i class="fa-brands fa-dribbble"></i></a>
            </div>
            </div>
            <div className='col-md-4'>
           <h3 className=''>ABOUT FREELANCER</h3>
           <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
        </div>
      </div>
    </footer>
    <div className='copyFooter text-white text-center py-3'>
     <p className='mb-0'>Copyright © Your Website 2021</p>
    </div>
    
    </>
  );
}
