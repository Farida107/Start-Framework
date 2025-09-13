import React from 'react'

export default function About() {
  return (
    <section className='about text-white text-center'>
      <div className="container w-75">
        <h2 className='fw-bold text-uppercase fs-1'>About Component</h2>
        <div className='divider d-flex align-items-center justify-content-center my-4' >
          <div className='line bg-white'></div>
        <i className='fa-solid fa-star mx-3 fs-6'></i>
        <div className='line bg-white'></div>
        </div>
        <div className="row">
          <div className='col-md-6'>
           <p className=''>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
          <div className='col-md-6'>
           <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
        </div>
        </div>
    </section>
  );
}
