import React from 'react'

export default function Portfolio() {
  return (
    <section className='py-5 text-center'>
      <div className="container">
        <h2 className='fw-bold text-uppercase fs-1' style={{ color: '#2C3E50' }}>portfolio component</h2>
        <div className='divider d-flex align-items-center justify-content-center my-4'>
          <div className='line' style={{ backgroundColor: '#2C3E50' }}></div>
          <i className='fa-solid fa-star mx-3 fs-6' style={{ color: '#2C3E50' }}></i>
          <div className='line' style={{ backgroundColor: '#2C3E50' }}></div>
        </div>

        <div className='row g-4'>

          <div className='col-md-4'>
            <div className='position-relative rounded'>
              <img src='/images/imgi_1_poert1.png' className='img-fluid rounded w-100'></img>
              <div className='layer'>
                <i class="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='position-relative rounded'>
              <img src='/images/imgi_2_port2.png' className='img-fluid rounded w-100'></img>
              <div className='layer'>
                <i class="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='position-relative rounded'>
              <img src='/images/imgi_3_port3.png' className='img-fluid rounded w-100'></img>
              <div className='layer'>
                <i class="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='position-relative rounded'>
              <img src='/images/imgi_1_poert1.png' className='img-fluid rounded w-100'></img>
              <div className='layer'>
                <i class="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='position-relative rounded'>
              <img src='/images/imgi_2_port2.png' className='img-fluid rounded w-100'></img>
              <div className='layer'>
                <i class="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='position-relative rounded'>
              <img src='/images/imgi_3_port3.png' className='img-fluid rounded w-100'></img>
              <div className='layer'>
                <i class="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>


        </div>
      </div>
    </section>

  );
}
