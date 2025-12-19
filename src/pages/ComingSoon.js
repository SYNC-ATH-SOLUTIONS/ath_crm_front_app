import React from "react";

const ComingSoon = () => {
	return (
		<div
			className='container-fluid d-flex flex-column justify-content-center align-items-center'
			style={{
				minHeight: "100vh",
				background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
				fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
			}}>
			<div
				className='card shadow-lg border-0 p-5 text-center'
				style={{
					maxWidth: "600px",
					width: "90%",
					borderRadius: "15px",
					backgroundColor: "rgba(255, 255, 255, 0.95)",
				}}>
				{/* Logo Section */}
				<div className='mb-4'>
					<img
						// Direct path to file in public folder
						src='/assets/img/athbrand.png'
						alt='Brand Logo'
						className='img-fluid'
						style={{ maxHeight: "150px", objectFit: "contain" }}
					/>
				</div>

				{/* Main Text */}
				<h1
					className='display-5 fw-bold text-dark mb-3'
					style={{ letterSpacing: "-1px" }}>
					Something Amazing is Coming
				</h1>

				<p className='lead text-muted mb-5'>
					We are currently working hard to build a better experience for you.
					Our platform is undergoing scheduled maintenance and upgrades. Please
					check back soon!
				</p>

				{/* Divider */}
				<hr className='my-4 w-50 mx-auto' />

				{/* Footer info */}
				<div className='text-secondary small'>
					<p className='mb-0'>Have questions?</p>
					<a
						href='mailto:info@advancetechhub.com'
						className='text-decoration-none fw-bold'
						style={{ color: "#333" }}>
						Contact Support
					</a>
				</div>
			</div>

			{/* Copyright Footer */}
			<footer className='mt-5 text-muted small'>
				&copy; {new Date().getFullYear()} All rights reserved SYNC ATH SOLUTIONS
				LIMITED.
			</footer>
		</div>
	);
};

export default ComingSoon;
