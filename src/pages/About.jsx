import React from 'react'

function About() {
  return (
    <div>
        <div className="container-fluid bg-primary py-5 mb-5 hero-header">
    <div className="container py-5">
      <div className="row justify-content-center py-5">
        <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
          <h1 className="display-3 text-white animated slideInDown">
            About Us
          </h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              {/* <li className="breadcrumb-item">
                <a href="/Pages">Pages</a>
              </li> */}
              <li
                className="breadcrumb-item text-white active"
                aria-current="page"
              >
                About
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>
        
            {/* About Start */}
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5">
          <div
            className="col-lg-6 wow fadeInUp"
            data-wow-delay="0.1s"
            style={{ minHeight: 400 }}
          >
            <div className="position-relative h-100">
              <img
                className="img-fluid position-absolute w-100 h-100"
                src="assets/img/package-1.jpg"
                alt="Welcome to AirWings"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
            <h6 className="section-title bg-white text-start text-primary pe-3">
              About Us
            </h6>
            <h1 className="mb-3">
              Welcome to <span className="text-primary">AirWings Tour and Travel</span>
            </h1>
            <h4 className="text-secondary mb-4">Your Gateway to Extraordinary Journeys</h4>
            <p className="mb-4">
              At AirWings Tour and Travel, we are your trusted companion in creating unforgettable memories and enriching travel experiences. We believe that every journey is an opportunity to discover new horizons, embrace diverse cultures, and create stories that last a lifetime.
            </p>
            <p className="mb-4">
              Our dedicated team works tirelessly to ensure every trip is seamless, memorable, and tailored to your preferences. From luxury getaways to adventure tours, we offer comprehensive travel solutions that make your dreams come true.
            </p>
            <div className="row gy-2 gx-4 mb-4">
              <div className="col-sm-6">
                <p className="mb-0">
                  <i className="fa fa-arrow-right text-primary me-2" />
                  First Class Flights
                </p>
              </div>
              <div className="col-sm-6">
                <p className="mb-0">
                  <i className="fa fa-arrow-right text-primary me-2" />
                  Handpicked Hotels
                </p>
              </div>
              <div className="col-sm-6">
                <p className="mb-0">
                  <i className="fa fa-arrow-right text-primary me-2" />5 Star
                  Accommodations
                </p>
              </div>
              <div className="col-sm-6">
                <p className="mb-0">
                  <i className="fa fa-arrow-right text-primary me-2" />
                  Latest Model Vehicles
                </p>
              </div>
              <div className="col-sm-6">
                <p className="mb-0">
                  <i className="fa fa-arrow-right text-primary me-2" />
                  150 Premium City Tours
                </p>
              </div>
              <div className="col-sm-6">
                <p className="mb-0">
                  <i className="fa fa-arrow-right text-primary me-2" />
                  24/7 Service
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* About End */}
    
    {/* Our Story Start */}
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-start text-primary pe-3">
              Our Story
            </h6>
            <h1 className="mb-4 text-primary">OUR STORY</h1>
            <p className="mb-4">
              AirWings Tour and Travel emerged from a passion for exploration in the vibrant heart of Dubai. Our journey began with a simple belief: that travel should be transformative, inspiring, and accessible to all. With a team of travel enthusiasts and industry experts, we curate exquisite and tailored journeys that reflect the unique spirit of each destination.
            </p>
            <p className="mb-4">
              From the bustling streets of Dubai to the serene beaches of the Maldives, from the historic landmarks of Europe to the exotic landscapes of Asia, we've built a reputation for excellence and innovation in the travel industry.
            </p>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
            <div className="position-relative h-100" style={{ minHeight: 400 }}>
              <img
                className="img-fluid w-100 h-100 rounded"
                src="assets/img/destination-1.jpg"
                alt="Dubai Skyline"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Our Story End */}
    
    {/* Our Commitment Start */}
    <div className="container-xxl py-5 bg-light">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
            <div className="position-relative h-100" style={{ minHeight: 400 }}>
              <img
                className="img-fluid w-100 h-100 rounded"
                src="assets/img/destination-2.jpg"
                alt="Modern City"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-start text-primary pe-3">
              Our Commitment
            </h6>
            <h1 className="mb-4 text-primary">OUR COMMITMENT</h1>
            <p className="mb-4">
              At AirWings Tour and Travel, we are committed to turning your travel dreams into reality. Our commitment goes beyond booking flights and hotels; we meticulously craft each journey with attention to detail, ensuring that every moment is tailored to your individual preferences and desires.
            </p>
            <p className="mb-4">
              We understand that travel is not just about reaching a destination—it's about the experiences, the connections, and the memories you create along the way. That's why we work tirelessly to ensure an unparalleled experience that exceeds your expectations, from the moment you contact us until you return home with stories to tell.
            </p>
          </div>
        </div>
      </div>
    </div>
    {/* Our Commitment End */}
    
    {/* Why Choose AirWings Start */}
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-start text-primary pe-3">
              Why Choose Us
            </h6>
            <h1 className="mb-4 text-primary">Why Choose AirWings?</h1>
            <div className="row g-4 mb-4">
              <div className="col-12">
                <div className="d-flex align-items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                      <i className="fa fa-smile fa-lg" />
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-4">
                    <h5 className="mb-2">Personalization</h5>
                    <p className="mb-0">We believe every traveler is unique. Our team focuses on customizing journeys to your distinct preferences, ensuring that each trip reflects your individual style and interests.</p>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="d-flex align-items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                      <i className="fa fa-user-cog fa-lg" />
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-4">
                    <h5 className="mb-2">Expertise</h5>
                    <p className="mb-0">Our team consists of travel enthusiasts and industry experts who have explored the world and understand what makes a journey truly exceptional.</p>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="d-flex align-items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                      <i className="fa fa-handshake fa-lg" />
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-4">
                    <h5 className="mb-2">Reliability</h5>
                    <p className="mb-0">We are committed to reliability and trust. When you travel with AirWings, you can rest assured that every detail has been carefully planned and executed.</p>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="d-flex align-items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                      <i className="fa fa-users fa-lg" />
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-4">
                    <h5 className="mb-2">Experiences Beyond Expectations</h5>
                    <p className="mb-0">We create moments that exceed your imagination. From hidden gems to iconic landmarks, we ensure your journey is filled with extraordinary experiences.</p>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="d-flex align-items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                      <i className="fa fa-camera fa-lg" />
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-4">
                    <h5 className="mb-2">Let's Create Memories</h5>
                    <p className="mb-0">Join us as we explore the wonders of the world together. Let's create memories that will last a lifetime and embrace the beauty of diverse cultures and destinations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
            <div className="position-relative h-100" style={{ minHeight: 400 }}>
              <img
                className="img-fluid w-100 h-100 rounded"
                src="assets/img/destination-3.jpg"
                alt="Travel Experiences"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Why Choose AirWings End */}
    
    {/* Team Start */}
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">
            Travel Guide
          </h6>
          <h1 className="mb-5">Meet Our Guide</h1>
        </div>
        <div className="row g-4">
          <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
            <div className="team-item">
              <div className="overflow-hidden">
                <img className="img-fluid" src="assets/img/team-1.jpg" alt="" />
              </div>
              <div
                className="position-relative d-flex justify-content-center"
                style={{ marginTop: "-19px" }}
              >
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-facebook-f" />
                </a>
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-twitter" />
                </a>
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-instagram" />
                </a>
              </div>
              <div className="text-center p-4">
                <h5 className="mb-0">Full Name</h5>
                <small>Designation</small>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
            <div className="team-item">
              <div className="overflow-hidden">
                <img className="img-fluid" src="assets/img/team-2.jpg" alt="" />
              </div>
              <div
                className="position-relative d-flex justify-content-center"
                style={{ marginTop: "-19px" }}
              >
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-facebook-f" />
                </a>
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-twitter" />
                </a>
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-instagram" />
                </a>
              </div>
              <div className="text-center p-4">
                <h5 className="mb-0">Full Name</h5>
                <small>Designation</small>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
            <div className="team-item">
              <div className="overflow-hidden">
                <img className="img-fluid" src="assets/img/team-3.jpg" alt="" />
              </div>
              <div
                className="position-relative d-flex justify-content-center"
                style={{ marginTop: "-19px" }}
              >
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-facebook-f" />
                </a>
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-twitter" />
                </a>
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-instagram" />
                </a>
              </div>
              <div className="text-center p-4">
                <h5 className="mb-0">Full Name</h5>
                <small>Designation</small>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
            <div className="team-item">
              <div className="overflow-hidden">
                <img className="img-fluid" src="assets/img/team-4.jpg" alt="" />
              </div>
              <div
                className="position-relative d-flex justify-content-center"
                style={{ marginTop: "-19px" }}
              >
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-facebook-f" />
                </a>
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-twitter" />
                </a>
                <a className="btn btn-square mx-1" href="">
                  <i className="fab fa-instagram" />
                </a>
              </div>
              <div className="text-center p-4">
                <h5 className="mb-0">Full Name</h5>
                <small>Designation</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Team End */}
    </div>
  )
}

export default About