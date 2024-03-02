import React, { useState } from "react";
import "./addcall.css";

const AddCallModal = ({ showModal, handleClose }) => {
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
              <h5 className="modal-title">Log Call</h5>
              <button
                type="button"
                className="btn-close"
                onClick={handleClose}
              ></button>
            </div>
            <div className="modal-body">
              <div>
                <h3> Call Info</h3>
              </div>

              {/* Step 1 of the form */}
              {currentStep === 1 && (
                <form className="row g-3">
                  <div className="col-md-6">
                  <label htmlFor="">Contact Name</label>
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Choose Contact</option>
                      <option value="1">Mr A</option>
                      <option value="2">Miss B</option>
                      <option value="3">Mrs ABC </option>
                    </select>
                  </div>

                  <div className="col-md-6">
                  <label htmlFor="">Call Type</label>
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Select Call Type</option>
                      <option value="1">Inbound</option>
                      <option value="2">Outbound calls</option>
                      <option value="3">Missed calls</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                  <label htmlFor="">Call Outcome</label>
             
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Select Call Outcome</option>
                      <option value="1">Not Reachable</option>
                      <option value="1">Cal Back</option>
                      <option value="2">Call Drop</option>
                      <option value="3">Canceled</option>
                      <option value="3">Bad NetWork</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                  <label htmlFor="">Asign call Owner</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Call Owner"
                      aria-label="Call Owner"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="">Select Date</label>
                    <input
                      type="date"
                      className="form-control"
                      placeholder="Select Date"
                      aria-label="Select Date"
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="">Time of call</label>
                    <input
                      type="time"
                      className="form-control"
                      placeholder="Select Time"
                      aria-label="Select Time"
                    />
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
                  <label htmlFor="">Customer Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                      aria-label="Email address"
                    />
                  </div>
                  <div className="col-md-6">
                  <label htmlFor="">Customer Phone number</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Phone Number"
                      aria-label="Phone Number"
                    />
                  </div>
                  <label htmlFor="">Call Duration</label>
                  <div className="col-md-6">
                    <div className="input-group mb-3">
                      <span className="input-group-text">
                        <i class="bi bi-clock-history"></i>
                      </span>
                      <span className="input-group-text">Min</span>
                      <input
                        type="text"
                        className="form-control"
                        aria-label="Dollar amount (with dot and two decimal places)"
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="input-group mb-3">
                      <span className="input-group-text">
                        <i class="bi bi-clock-history"></i>
                      </span>
                      <span className="input-group-text">Secs</span>
                      <input
                        type="text"
                        className="form-control"
                        aria-label="Dollar amount (with dot and two decimal places)"
                      />
                    </div>
                  </div>
                  <label htmlFor="">Finish Call Logging</label>
                  <div className="col-md-6">
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Call status</option>
                      <option value="1">Following up</option>
                      <option value="1">Pendining</option>
                      <option value="2">In progress</option>
                      <option value="3">Ticket Created</option>
                      <option value="3">Closed Ticket</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select form-select-md"
                      aria-label="Small select example"
                    >
                      <option selected>Assign Task</option>
                      <option value="1">Following up</option>
                      <option value="1">Pendining</option>
                      <option value="2">In progress</option>
                      <option value="3">Ticket Created</option>
                      <option value="3">Closed Ticket</option>
                    </select>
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

export default AddCallModal;
