import React from 'react'
import { Link } from 'react-router-dom'

function PackageModal({ packageData, isOpen, onClose }) {
  if (!isOpen || !packageData) return null

  return (
    <div
      className="modal fade show"
      style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{packageData.destination} Travel Package</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <div className="row">
              <div className="col-md-6 mb-3">
                <img
                  src={packageData.image}
                  alt={packageData.destination}
                  className="img-fluid rounded"
                />
              </div>
              <div className="col-md-6">
                <h4 className="text-primary mb-3">{packageData.price} AED</h4>
                <div className="mb-3">
                  <small className="fa fa-star text-primary" />
                  <small className="fa fa-star text-primary" />
                  <small className="fa fa-star text-primary" />
                  <small className="fa fa-star text-primary" />
                  <small className="fa fa-star text-primary" />
                </div>
                <div className="mb-3">
                  <p className="mb-2">
                    <i className="fa fa-map-marker-alt text-primary me-2" />
                    <strong>Destination:</strong> {packageData.destination}
                  </p>
                  <p className="mb-2">
                    <i className="fa fa-calendar-alt text-primary me-2" />
                    <strong>Duration:</strong> {packageData.duration}
                  </p>
                  <p className="mb-2">
                    <i className="fa fa-user text-primary me-2" />
                    <strong>Capacity:</strong> {packageData.persons} Person
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <h5>Package Details</h5>
              <p>{packageData.description}</p>
              <h6 className="mt-3">What's Included:</h6>
              <ul>
                <li>Accommodation in premium hotels</li>
                <li>Daily breakfast and selected meals</li>
                <li>Airport transfers</li>
                <li>Professional tour guide</li>
                <li>Entrance fees to major attractions</li>
                <li>24/7 customer support</li>
              </ul>
              <h6 className="mt-3">Highlights:</h6>
              <ul>
                <li>Explore iconic landmarks and cultural sites</li>
                <li>Experience local cuisine and traditions</li>
                <li>Enjoy comfortable transportation</li>
                <li>Visit hidden gems and popular destinations</li>
              </ul>
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
            <Link
              to="/booking"
              className="btn btn-primary"
              onClick={onClose}
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PackageModal

