import React from 'react'

export default function Contact() {
  return (
   <section className='py-5 text-center'>
    <div className="container">
      <h2 className='fw-bold text-uppercase fs-1' style={{ color: '#2C3E50' }}>contact section</h2>
      <div className='divider d-flex align-items-center justify-content-center my-4'>
        <div className='line' style={{ backgroundColor: '#2C3E50' }}></div>
          <i className='fa-solid fa-star mx-3 fs-6' style={{ color: '#2C3E50' }}></i>
          <div className='line' style={{ backgroundColor: '#2C3E50' }}></div>
      </div>
      <form className='w-50 mx-auto text-start mt-5'>
        <input type="text" placeholder='userName' className='form-control mb-3 border-0'></input>
        
        <hr className='pb-4'></hr>
        <input type='number' placeholder='userAge' className='form-control mb-3 border-0'></input>
        
        <hr className='pb-4'></hr>
        <input type='email' placeholder='userEmail' className='form-control mb-3 border-0'></input>
       
        <hr className='pb-4'></hr>
        <input type='password' placeholder='userPassword' className='form-control mb-3 border-0'></input>
       
        <hr className='pb-4'></hr>
        <button className='px-3 text-white rounded border-0 py-2'>send Message</button>
      </form>
    </div>
   </section>
  );
}
