import React, { useState } from "react";
import "./addcontact.css";

const AddContactModal = ({ showModal, handleClose }) => {
  // State to manage the current step of the form
  const [currentStep, setCurrentStep] = useState(1);

  // Function to handle moving to the next step
  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  // Function to handle moving to the previous step
  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      {/* Overlay with blurred background */}
      <div
        className={`modal-overlay ${showModal ? "show" : ""}`}
        style={{ display: showModal ? "block" : "none" }}
      ></div>

      {/* Modal */}
      <div
        className={`modal ${showModal ? "show" : ""}`}
        style={{ display: showModal ? "block" : "none" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Contact</h5>
              <button
                type="button"
                className="btn-close"
                onClick={handleClose}
              ></button>
            </div>
            <div className="modal-body">
              {/* Add your form elements here */}

              {/* Step 1 of the form */}
              {currentStep === 1 && (
                <form className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="First name"
                      aria-label="First name"
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Middle name"
                      aria-label="Middle name"
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Last name"
                      aria-label="Last name"
                    />
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Gender</option>
                      <option value="1">Male</option>
                      <option value="2">Female</option>
                      <option value="3">Others</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Marital Status</option>
                      <option value="1">Married</option>
                      <option value="2">Single</option>
                      <option value="3">Divorce</option>
                      <option value="3">Bachelor</option>
                      <option value="3">Spinster</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Mr.,Mrs,...</option>
                      <option value="1">Mr</option>
                      <option value="2">Mrs</option>
                      <option value="3">Miss</option>
                      <option value="3">Master</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm  
                    w-auto mx-auto  mt-3 justify-content-center"
                    onClick={handleNext}
                  >
                    Next
                  </button>
                </form>
              )}

              {/* Step 2 of the form */}
              {currentStep === 2 && (
                <form className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                      aria-label="Email address"
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Phone Number"
                      aria-label="Phone Number"
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Mobile Number"
                      aria-label="Mobile number"
                    />
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Source</option>
                      <option value="1">Referral</option>
                      <option value="2">Sales Team</option>
                      <option value="3">Facebook</option>
                      <option value="4">Website</option>
                      <option value="5">Google ads</option>
                      <option value="6">Email Marketing</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label htmlFor="inputAddress" className="form-label">
                      Address
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputAddress"
                      placeholder="1234 Main St"
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="inputAddress2" className="form-label">
                      Address 2
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputAddress2"
                      placeholder="Apartment, studio, or floor"
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="inputCity" className="form-label">
                      City
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="inputCity"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="inputState" className="form-label">
                      State
                    </label>
                    <select id="inputState" className="form-select">
                      <option selected>Choose...</option>
                      <option>Lagos</option>
                      <option>Ibadan</option>
                      <option>Abuja</option>
                      <option>Kaduna</option>
                      <option>Oyo</option>
                      <option>Uyo</option> g6
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="inputZip" className="form-label">
                      Zip
                    </label>
                    <input type="text" className="form-control" id="inputZip" />
                  </div>

                  <div className="col-md-6">
                  <label className="form-label">
                     Upload Contact Imgae
                    </label>
                    {selectedImage ? (
                      <img
                        src={selectedImage}
                        className="rounded float-end border shadow"
                        alt="Selected"
                      />
                    ) : (
                      <input
                        type="file"
                        accept="image/*"
                        className="form-control"
                        onChange={handleImageChange}
                      />
                    )}
                  </div>
                  
                  <div className="mt-3">
                    <button
                      type="button"
                      className="btn btn-secondary me-2 btn-sm mx-auto justify-content-center"
                      onClick={handlePrev}
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm mx-auto"
                      onClick={handleNext}
                    >
                      Save changes
                    </button>
                  </div>
                </form>
              )}
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddContactModal;
