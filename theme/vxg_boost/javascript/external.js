
$(document).ready(function() {
	function initializeSlider(selector, settings) {
		var $carousel = $(selector);
		if ($carousel) {
			function setSlideVisibility() {
				var visibleSlides = $carousel.find('.slick-slideshow__slide[aria-hidden="false"]');
				// Ensure all visible slides have an opacity of 1
				$(visibleSlides).each(function() {
					$(this).css('opacity', 1);
				});

				// Set the opacity of the first and last partial slides.
				$(visibleSlides).first().prev().css('opacity', 0);
			}

			$carousel.slick(settings);
			$carousel.slick('slickGoTo', 1);
			//  setSlideVisibility();

			$carousel.on('afterChange', function() {
				setSlideVisibility();
			});
		}
	}
	// Initialize Courses Slider
	const coursesslider = document.querySelector('.courses-slider');
	if (coursesslider) {
		initializeSlider('.courses-slider', {
			dots: false,
			slidesToShow: 4,           // Number of slides to show fully
			slidesToScroll: 1,
			// centerMode: true,          // Enable center mode to show partial slides
			// centerPadding: '40px',     // Adjust padding to control how much of the surrounding slides are visible
			focusOnSelect: true,
			responsive: [
				{
					breakpoint: 1200, // For screens less than 1200px width
					settings: {
						slidesToShow: 4
					}
				},
				{
					breakpoint: 992,  // For screens less than 992px width
					settings: {
						slidesToShow: 3
					}
				},
				{
					breakpoint: 768,  // For screens less than 768px width
					settings: {
						slidesToShow: 2
					}
				},
				{
					breakpoint: 576,  // For screens less than 576px width
					settings: {
						slidesToShow: 1
					}
				}
			]
		});
	}

	// Initialize Team Slider
	const teamslider = document.querySelector('.team-slider');
	if (teamslider) {
		initializeSlider('.team-slider', {
			dots: false,
			slidesToShow: 6,           // Number of slides to show fully
			slidesToScroll: 1,
			// centerMode: true,          // Enable center mode to show partial slides
			// centerPadding: '20px',     // Adjust padding as needed
			focusOnSelect: true,
			responsive: [
				{
					breakpoint: 1200, // For screens less than 1200px width
					settings: {
						slidesToShow: 4
					}
				},
				{
					breakpoint: 992,  // For screens less than 992px width
					settings: {
						slidesToShow: 4
					}
				},
				{
					breakpoint: 768,  // For screens less than 768px width
					settings: {
						slidesToShow: 1
					}
				},
				{
					breakpoint: 576,  // For screens less than 576px width
					settings: {
						slidesToShow: 1
					}
				}
			]
		});
	}
	// Toggle Button overlay

	const toggleBtn = document.getElementById('toggleBtn');
	if (toggleBtn) {
		toggleBtn.addEventListener('click', function() {
			const sidebar = document.getElementById('sidebar');
			const overlay = document.getElementById('overlay');
			sidebar.classList.toggle('open');
			overlay.classList.toggle('show');
		});
	}



	const overlayBtn = document.getElementById('overlay');
	if (overlayBtn) {
		document.getElementById('overlay').addEventListener('click', function() {
			this.classList.remove('show');
			document.getElementById('sidebar').classList.remove('open');
		});
	}

	const picture = document.getElementById('file');
	if (picture) {
		picture.addEventListener('change', function(event) {
			const file = event.target.files[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = function(e) {
					// Find the img tag inside the div with id 'pp'
					const img = document.querySelector('#pp img');
					if (img) {
						img.src = e.target.result; // Set the src attribute of the img tag
					}
				};
				reader.readAsDataURL(file);
			}
		});

	}
	const closeBtn = document.getElementById('closeBtn');
	if (closeBtn) {
		closeBtn.addEventListener('click', function() {
			document.getElementById('overlay').classList.remove('show');
			document.getElementById('sidebar').classList.remove('open');
		});

	}

	//   document.getElementById('menucloseBtn').addEventListener('click', function () {
	//     document.getElementById('overlay').classList.remove('show');
	//     document.getElementById('sidebar').classList.remove('open');
	//     document.getElementById('nav-drawer').classList.add('closed');
	//     document.getElementById('nav-drawer').setAttribute('aria-hidden', 'true');

	//   });

	// Add this code to handle the active class and closing the sidebar
	document.querySelectorAll('.sidebar-menu-link').forEach(link => {
		link.addEventListener('click', function() {
			// Remove 'active' class from all menu items
			document.querySelectorAll('.sidebar-menu-item').forEach(item => {
				item.classList.remove('active');
			});

			// Add 'active' class to the clicked menu item
			this.parentElement.classList.add('active');

			// Close the sidebar and overlay
			document.getElementById('overlay').classList.remove('show');
			document.getElementById('sidebar').classList.remove('open');
		});
	});


	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function(e) {
			e.preventDefault();

			const targetId = this.getAttribute('href').substring(1);
			const targetElement = document.getElementById(targetId);
			const headerclass = document.querySelector('header');
			if (headerclass) {
				const headerHeight = headerclass.offsetHeight;
				const extraSpace = 0; // Add 50 pixels of extra space
				if (headerHeight) {
					window.scrollTo({
						top: targetElement.offsetTop - headerHeight - extraSpace,
						behavior: 'smooth'
					});
				}
			}
		});

	});





});
$(document).ready(function() {
	// Select all accordion buttons
	const accordionButtons = document.querySelectorAll('.accordion-button');
	// Add click event listener to each button
	accordionButtons.forEach(button => {
		button.addEventListener('click', function() {
			// Toggle the active class on the button
			this.classList.toggle('active');

			// Get the associated content div
			const content = this.nextElementSibling;

			// Check if the content is already visible
			if (content.style.display === "block") {
				// Hide the content
				content.style.display = "none";
			} else {
				// Hide all other contents
				document.querySelectorAll('.accordion-content').forEach(item => item.style.display = "none");

				// Show the clicked content
				content.style.display = "block";
			}
		});
	});


});
$(document).ready(function() {
	$('form').on('submit', function(e) {
		var valid = true;

		// Loop through each required input field within the closest form
		$(this).find('input:required,input[aria-label="required"]').each(function() {
			if ($(this).val().trim() === "") {
				valid = false;
				$(this).css('border', '1px solid red'); // Highlight invalid required fields
			} else {
				$(this).css('border', ''); // Remove highlight if the field is valid
			}
		});

		if (!valid) {
			e.preventDefault();  // Prevent form submission if any required field is invalid
		}
	});



});


$(window).on('load', function() {
	const queryParams = Object.fromEntries(new URLSearchParams(window.location.search));
	console.log(queryParams);

	if (queryParams.useridfrom) {
		console.log(queryParams, 'yes inside');
		//"v-pills-home-tab-"+queryParams.useridfrom


		const elementId = "v-pills-home-tab-" + queryParams.useridfrom;
		const targetElement = document.getElementById(elementId);

		if (targetElement) {
			targetElement.click(); // Simulates a click
		}


		//selectUser(queryParams.useridfrom, queryParams.useridto, [])
	}

});


// $(document).ready(function () {
//     const form = document.getElementById('mform');
//     const button = document.getElementById('id_submit');
//     const requiredFields = form.querySelectorAll('[aria-label="required"]');

//     function checkFields() {
//       let allFilled = true;
//   console.log('hello 33333');
//       requiredFields.forEach(field => {
//         if (!field.value.trim()) {
//           allFilled = false;
//         }
//       });

//       button.disabled = !allFilled;
//     }

//     requiredFields.forEach(field => {
//       field.addEventListener('input', checkFields);
//     });

//     // Initial check to ensure button state is correct on page load
//     checkFields();
//   });
let currentStep = 1;
const totalSteps = 5;
var conn;
function updateStep(step) {
	// Update content display
	document.querySelectorAll('.content').forEach((content) => {
		content.classList.remove('active');
		if (step == 1) {
			document.getElementById('backbutton').classList.add('d-none');
		} else {
			document.getElementById('backbutton').classList.remove('d-none');
		}
		if (content.id === `step-${step}`) {
			content.classList.add('active');
		}
	});

	// Update progress bar
	if (step != 1) {
		const progressPercentage = ((step - 1) / (totalSteps - 1)) * 100;
		document.querySelector('.progress-active').style.width = `${progressPercentage}%`;
	}
	currentStep = step;
}

function nextStep() {
	if (currentStep < totalSteps) {
		updateStep(currentStep + 1);
	}
}
function backStep() {

	if (currentStep <= totalSteps) {
		updateStep(currentStep - 1);
	}
}
function finishStepper() {
	alert('Stepper Completed!');
	// Add any final step actions here
}

// script.js


function toggleNavMenu() {
	const menu = document.querySelector('.expand-header');
	menu.classList.toggle('expanded');
}


document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('myForm');
	const button = document.getElementById('submitButton');
	const requiredFields = form ? form.querySelectorAll('[aria-label="required"]') : null;
	const emailInput = document.getElementById('email_input');
	const emailError = document.getElementById('emailError');
	const termsCheckbox = document.getElementById('terms');
	const termsError = document.getElementById('termsError');
	const passwordField = document.querySelector('#password');
	const confirmPasswordField = document.querySelector('#cpassword');
	const otpInputs = document.querySelectorAll('.otp-input');



	function checkFields() {
		let allFilled = true;
		// Check if all required fields are filled  
		if (requiredFields) {
			requiredFields.forEach(field => {
				if (field.type === 'checkbox') {
					// For checkboxes, ensure it's checked
					if (!field.checked) {
						allFilled = false;
					}
				} else {
					// For other fields, ensure they are not empty
					if (!field.value.trim()) {
						allFilled = false;
					}
				}
			});
			requiredFields.forEach(field => {
				field.addEventListener('input', checkFields);
			});
		}

		// Check if email field has error
		if (emailInput) {
			const emailValid = validateEmail(emailInput.value.trim());
			if (emailInput.hasAttribute('aria-label') && emailInput.getAttribute('aria-label') === 'required') {
				allFilled = allFilled && emailValid;
			}
		}

		// Check if the terms checkbox is checked (if it exists)
		if (termsCheckbox) {
			const termsValid = termsCheckbox.checked;
			allFilled = allFilled && termsValid;
		}
		if (otpInputs && button) {
			const allFilled = Array.from(otpInputs).every(input => input.value.trim() !== '');
			button.disabled = !allFilled;

		}

		// Set button state
		if (button) {
			button.disabled = !allFilled;  // Button should be enabled when allFilled is true
		}
	}

	function restrictToSingleDigit(event) {
		const input = event.target;
		if (input.value.length > 1) {
			input.value = input.value.slice(0, 1); // Ensure only the first digit is kept
		}
	}

	function validateEmail(email) {
		// Regular expression for basic email format validation
		const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
		return emailPattern.test(email);
	}

	function showError(element, message) {
		const errorElement = document.getElementById(element + 'Error');
		const inputElement = document.getElementById(element);

		const imageElement = document.getElementById(element + 'Image');
		if (errorElement) {
			errorElement.textContent = message;
		}
		if (inputElement) {
			inputElement.style.borderColor = '#f36060'; // Change border color to red
		}

		if (imageElement) {
			imageElement.style.fill = '#f36060'; // Change image color to red
			imageElement.style.filter = 'invert(100%)'; // Change the color of the image
		}
	}

	function clearError(element) {
		const errorElement = document.getElementById(element + 'Error');
		if (errorElement) {
			errorElement.textContent = '';
		}
	}
	function validatePassword() {
		let allFilled = true;
		const password = passwordField.value.trim();
		const confirmPassword = confirmPasswordField ? confirmPasswordField.value.trim() : '';

		// Basic password validation (adjust as needed)
		const isPasswordValid = password.length >= 6; // Example: Password must be at least 6 characters

		if (!isPasswordValid) {
			allFilled = false;

		}

		// Check confirm password if the field exists
		if (confirmPasswordField) {
			const isConfirmPasswordValid = password === confirmPassword;

			allFilled = allFilled && isConfirmPasswordValid;
		}

		// Check additional fields (if any)
		// Example: termsCheckbox validation
		if (termsCheckbox) {
			const termsValid = termsCheckbox.checked;
			allFilled = allFilled && termsValid;
		}

		// Enable or disable the button
		button.disabled = !allFilled;
		checkFields();
	}
	if (emailInput) {
		emailInput.addEventListener('input', function() {
			const email = emailInput.value.trim();
			if (email === '') {
				$(this).css('border', '1px solid #73DFFF');
				$('.mail-icon').css('fill', '');
				$('.mail-icon').css('filter', 'invert(0)');
				clearError('email');
			} else if (validateEmail(email)) {
				$(this).css('border', '1px solid #73DFFF');
				$('.mail-icon').css('fill', '');
				$('.mail-icon').css('filter', 'invert(0)');
				clearError('email');
			} else {
				$(this).css('border', '1px solid #f36060');
				$('.mail-icon').css('fill', '#f36060');
				$('.mail-icon').css('filter', 'invert(100)');
				showError('email', 'The email address is not valid.');
			}
			checkFields();
		});

		emailInput.addEventListener('blur', function() {
			const email = emailInput.value.trim();
			if (email !== '' && !validateEmail(email)) {
				$(this).css('border', '1px solid #f36060');
				$('.mail-icon').css('fill', '#f36060');
				$('.mail-icon').css('filter', 'invert(100)');
				showError('email', 'The email address is not valid.');
			} else {
				$(this).css('border', '1px solid #73DFFF');
				$('.mail-icon').css('fill', '');
				$('.mail-icon').css('filter', 'invert(0)');
				clearError('email');
			}
			checkFields();
		});
	}
	if (passwordField) {
		// Add event listeners for input fields
		passwordField.addEventListener('input', validatePassword);
		if (confirmPasswordField) {
			confirmPasswordField.addEventListener('input', validatePassword);
		}
	}
	// Event listeners for other required fields

	// Event listener for the checkbox
	// Check if the element exists
	if (termsCheckbox) {
		// Add event listener if the element is found
		termsCheckbox.addEventListener('change', function() {
			if (termsCheckbox.checked) {
				clearError('terms');
			} else {
				showError('terms', 'You must agree to the Terms & Conditions and Privacy Policy.');
			}
			checkFields();
		});
	}
	if (termsCheckbox) {
		// Add event listener if the element is found
		termsCheckbox.addEventListener('change', function() {
			if (termsCheckbox.checked) {
				clearError('tefrms');
			} else {
				showError('terms', 'You must agree to the Terms & Conditions and Privacy Policy.');
			}
			checkFields();
		});
	}
	if (otpInputs) {
		otpInputs.forEach(input => {
			input.addEventListener('blur', function(event) {
				restrictToSingleDigit(event);
				checkFields();
			});

		});
	}
	// Initial check to ensure button state is correct on page load
	checkFields();
});

document.addEventListener('DOMContentLoaded', function() {
	const inputs = document.querySelectorAll('.form-control');
	inputs.forEach(input => {
		// Add an event listener for the 'input' event
		input.addEventListener('keyup', function() {
			if (this.value.startsWith(' ')) {
				this.value = this.value.replace(/^\s+/, '');
			}
			// Check if the input field has a value                                                                                         
			if (this.value.trim() !== '') {
				this.classList.add('active'); // Add the 'active' class when there is input
			} else {
				this.classList.remove('active'); // Remove the 'active' class if the input is empty
			}
		});
	});

});
document.addEventListener('DOMContentLoaded', function() {
	const inputs = document.querySelectorAll('.input-message');
	inputs.forEach(input => {
		// Add an event listener for the 'input' event
		input.addEventListener('keyup', function() {
			if (this.value.startsWith(' ')) {
				this.value = this.value.replace(/^\s+/, '');
			}
			// Check if the input field has a value                                                                                         
			if (this.value.trim() !== '') {
				this.classList.add('active'); // Add the 'active' class when there is input
			} else {
				this.classList.remove('active'); // Remove the 'active' class if the input is empty
			}
		});
	});

});
document.addEventListener('DOMContentLoaded', () => {
	const passwordField = document.getElementById('password');
	const cpasswordField = document.getElementById('cpassword');
	const eyeShow = document.getElementById('eyeShow');
	const eyeShowGray = document.getElementById('eyeShowGray');
	const eyeHide = document.getElementById('eyeHide');
	const eyeHideGray = document.getElementById('eyeHideGray');

	const ceyeShow = document.getElementById('ceyeShow');
	const ceyeShowGray = document.getElementById('ceyeShowGray');
	const ceyeHide = document.getElementById('ceyeHide');
	const ceyeHideGray = document.getElementById('ceyeHideGray');

	const togglePasswordButton = document.querySelector('.togglePassword1');
	const togglePassword = document.querySelector('.togglePassword');

	if (togglePasswordButton && cpasswordField) {
		togglePasswordButton.addEventListener('click', () => {
			cpasswordField.type = cpasswordField.type === 'password' ? 'text' : 'password';
			cupdateIcon(); // Make sure cupdateIcon() is defined elsewhere
		});
	}
	if (togglePassword && passwordField) {
		togglePassword.addEventListener('click', () => {
			// Toggle the type attribute
			const type = passwordField.type === 'password' ? 'text' : 'password';
			passwordField.type = type;

			// Update the icon based on the current type
			updateIcon(type);
		});
	}

	if (!passwordField || !eyeShow || !eyeShowGray || !eyeHide || !eyeHideGray) {
		console.log('Password field or icons not found.');
		return;
	}

	// Initialize the visibility state
	function updateIcon() {
		if (passwordField.type === 'password') {
			eyeShow.classList.add('d-none');
			eyeShowGray.classList.add('d-none');
			eyeHide.classList.remove('d-none');
			eyeHideGray.classList.remove('d-none');
		} else {
			eyeShow.classList.remove('d-none');
			eyeShowGray.classList.remove('d-none');
			eyeHide.classList.add('d-none');
			eyeHideGray.classList.add('d-none');
		}
	}

	function cupdateIcon() {
		if (cpasswordField.type === 'password') {
			ceyeShow.classList.add('d-none');
			ceyeShowGray.classList.add('d-none');
			ceyeHide.classList.remove('d-none');
			ceyeHideGray.classList.remove('d-none');
		} else {
			ceyeShow.classList.remove('d-none');
			ceyeShowGray.classList.remove('d-none');
			ceyeHide.classList.add('d-none');
			ceyeHideGray.classList.add('d-none');
		}
	}
	// Initial icon update
	updateIcon();

	// Toggle password visibility

});
document.addEventListener('DOMContentLoaded', () => {
	const toggleButton = document.getElementById('toggleButton');
	const profilePictureContent = document.getElementById('profile_picture');
	const avatarContent = document.getElementById('avatar_picture');
	const profilePictureImage = document.querySelector('#profile_picture #pp img');
	const fileInput = document.getElementById('file');
	// Optionally, you can trigger the handler if a default radio button is pre-selected
	const defaultSelectedButton = document.querySelector('#subrole-checklist input[type="radio"]:checked');
	if (defaultSelectedButton) {
		handleRadioChange({ target: defaultSelectedButton });
	}

	// Function to handle radio button change
	function handleRadioChange(event) {
		const selectedValue = event.target.value;
		const roleInput = document.getElementById('role_input');

		if (selectedValue === '8') { // Check if "Other" option is selected
			roleInput.classList.remove('hidden'); // Show the role input section
			subroleother();
		} else {
			roleInput.classList.add('hidden'); // Hide the role input section
			document.getElementById('subrole').value = '';
			validateStep3();
		}


	}

	// Attach event listeners to all radio buttons
	const radioButtons = document.querySelectorAll('#subrole-checklist input[type="radio"]');
	radioButtons.forEach(button => {
		button.addEventListener('change', handleRadioChange);
	})

	// Toggle between profile picture upload and avatar selection
	function toggleContent() {
		if (profilePictureContent.classList.contains('profile-picture-div') && avatarContent.classList.contains('hidden')) {
			avatarContent.classList.remove('hidden');
			profilePictureContent.classList.add('hidden');
			toggleButton.textContent = 'Select from Presets';
		} else {
			avatarContent.classList.add('hidden');
			profilePictureContent.classList.remove('hidden');
			toggleButton.textContent = 'Select from Presets';
		}
	}

	// Handle avatar image selection
	function handleAvatarSelection(event) {
		const avatarCard = event.target.closest('.avatar-card');
		if (avatarCard) {
			const image = avatarCard.querySelector('img');

			if (image) {
				profilePictureImage.src = '';
				const imageUrl = image.src;

				profilePictureImage.src = imageUrl;
				addImageToForm(imageUrl);
				// Optionally update the form to submit the selected avatar
				// You might need to add additional hidden inputs or modify form data
			}
		}
	}

	// Function to convert image URL to Base64
	async function imageUrlToBase64(imageUrl) {
		try {
			const response = await fetch(imageUrl);
			if (!response.ok) throw new Error('Network response was not ok.');

			const blob = await response.blob();
			const reader = new FileReader();

			return new Promise((resolve, reject) => {
				reader.onloadend = () => {
					resolve(reader.result); // This is the Data URL (Base64-encoded)
				};
				reader.onerror = reject;
				reader.readAsDataURL(blob);
			});
		} catch (error) {
			console.error('Error converting image URL to Base64:', error);
		}
	}

	// Function to convert Base64 to File
	function base64ToFile(base64String, filename, mimeType) {
		const byteCharacters = atob(base64String.split(',')[1]); // Remove the Data URL prefix
		const byteNumbers = new Array(byteCharacters.length);
		for (let i = 0; i < byteCharacters.length; i++) {
			byteNumbers[i] = byteCharacters.charCodeAt(i);
		}
		const byteArray = new Uint8Array(byteNumbers);
		return new File([byteArray], filename, { type: mimeType });
	}
	async function addImageToForm(imageUrl) {
		try {
			// Convert the image URL to Base64
			const dataUrl = await imageUrlToBase64(imageUrl);

			// Determine MIME type from Data URL
			const mimeType = dataUrl.split(';')[0].split(':')[1];
			const mimeToExt = {
				'image/jpeg': 'jpg',
				'image/png': 'png',
				'image/gif': 'gif',
				'image/bmp': 'bmp',
				'image/webp': 'webp',
				'image/svg+xml': 'svg',
				'image/tiff': 'tif',
				'image/ico': 'ico',
			};

			const extension = mimeToExt[mimeType];
			if (!extension) {
				throw new Error('Unsupported MIME type');
			}

			const filename = 'f1.' + extension;

			// Create a File object from Base64
			const file = base64ToFile(dataUrl, filename, mimeType);

			// Get the file input element and simulate user interaction
			const fileInput = document.getElementById('file');
			if (!fileInput) {
				throw new Error('File input element not found');
			}

			const dataTransfer = new DataTransfer();
			dataTransfer.items.add(file);
			fileInput.files = dataTransfer.files; // Set the FileList object

			toggleContent();
			validateStep2();
		} catch (error) {
			console.error('Error adding image to form:', error);
		}
	}

	// Helper functions (make sure these are defined in your codebase)





	// Function to simulate file input
	// async function addImageToForm(imageUrl) {
	//     try {
	//         // Convert the image URL to Base64
	//         const dataUrl = await imageUrlToBase64(imageUrl);

	//         // Determine MIME type from Data URL
	//         const mimeType = dataUrl.split(';')[0].split(':')[1];
	//         const mimeToExt = {
	//             'image/jpeg': 'jpg',
	//             'image/png': 'png',
	//             'image/gif': 'gif',
	//             'image/bmp': 'bmp',
	//             'image/webp': 'webp',
	//             'image/svg+xml': 'svg',
	//             'image/tiff': 'tif',
	//             'image/ico': 'ico',
	//         };

	//         var filename = 'f1.'+mimeToExt[mimeType];
	//         // Create a File object from Base64
	//         const file = base64ToFile(dataUrl, filename, mimeType);
	//         console.log(mimeType,mimeToExt[mimeType], filename,'mimeType');
	//         // Get the file input element and simulate user interaction
	//         const fileInput = document.getElementById('file');
	//         const dataTransfer = new DataTransfer();
	//         dataTransfer.items.add(file);
	//         fileInput.files = dataTransfer.files; // Set the FileList object

	//         toggleContent();
	//         validateStep2();
	//     } catch (error) {
	//         console.error('Error adding image to form:', error);
	//     }
	// }








	// Attach event listeners
	if (toggleButton) {
		toggleButton.addEventListener('click', toggleContent);
	}
	if (avatarContent) {
		avatarContent.addEventListener('click', handleAvatarSelection);
	}
	// Function to validate step 1

	function validateStep1() {
		const firstname = document.getElementById('firstname').value.trim();
		const lastname = document.getElementById('lastname').value.trim();
		const step1NextButton = document.getElementById('step1-next');
		if (firstname && lastname) {
			step1NextButton.disabled = false;
		} else {
			step1NextButton.disabled = true;
		}
	}

	// Event listeners for step 1
	const firstname = document.getElementById('firstname');
	const lastname = document.getElementById('lastname')
	if (firstname) {
		firstname.addEventListener('input', validateStep1);
	}
	if (lastname) {
		lastname.addEventListener('input', validateStep1);
	}

	// Similar validation functions and event listeners for other steps
	function validateStep2() {
		const fileInput = document.getElementById('file').files.length > 0;
		const step2NextButton = document.getElementById('step2-next');

		// Check if file is selected
		if (fileInput) {
			if (step2NextButton) {
				step2NextButton.disabled = false;
			}

		} else {
			if (step2NextButton) {
				step2NextButton.disabled = true;
			}

		}
	}

	const file = document.getElementById('file');
	// Event listener for step 2
	if (file) {
		file.addEventListener('change', validateStep2);
	}

	function validateStep3() {
		const checkboxGroup = document.getElementById('subrole-checklist');
		const step3NextButton = document.getElementById('step3-next');
		const checkboxes = checkboxGroup.querySelectorAll('input[type="radio"]');
		let isChecked = false;

		// Check if at least one checkbox is checked
		checkboxes.forEach(checkbox => {
			if (checkbox.checked) {
				isChecked = true;
			}
		});

		// Enable or disable the "Next" button based on validation
		if (step3NextButton) {
			step3NextButton.disabled = !isChecked;
		}
	}
	function subroleother() {
		const subrole = document.getElementById('subrole').value.trim();

		const step3NextButton = document.getElementById('step3-next');
		if (step3NextButton) {
			if (subrole) {
				step3NextButton.disabled = false;
			} else {
				step3NextButton.disabled = true;
			}
		}
	}
	const subrolecheckbox = document.getElementById('subrole-checklist');
	if (subrolecheckbox) {
		subrolecheckbox.querySelectorAll('input[type="radio"]').forEach(checkbox => {
			if (checkbox.value == '8') {
				document.getElementById('subrole').addEventListener('input', subroleother);
			} else {
				checkbox.addEventListener('change', validateStep3);
			}
		});
	}
	function validateStep4() {
		const agency = document.getElementById('agency').value.trim();

		const step4NextButton = document.getElementById('step4-next');
		if (agency) {
			step4NextButton.disabled = false;
		} else {
			step4NextButton.disabled = true;
		}
	}
	const agency = document.getElementById('agency');
	if (agency) {
		document.getElementById('agency').addEventListener('input', validateStep4);
	}
	function validateStep5() {

		const department = document.getElementById('department').value.trim();

		const step5NextButton = document.getElementById('step5-next');
		if (department) {
			step5NextButton.disabled = false;
		} else {
			step5NextButton.disabled = true;
		}
	}
	const department = document.getElementById('department');
	if (department) {
		document.getElementById('department').addEventListener('input', validateStep5);
	}

	const departmentchecklist = document.getElementById('department-checklist');
	if (departmentchecklist) {
		document.getElementById('department-checklist').querySelectorAll('input[type="radio"]').forEach(checkbox => {
			checkbox.addEventListener('change', validateStep5);
		});
	}


});
function messageToggleButton() {
	const menu = document.querySelector('.message-user-tabs');
	menu.classList.toggle('expanded');
}

// Show Hide Collaboration Forum
document.addEventListener('DOMContentLoaded', function() {
	// Select the elements
	const addButton = document.querySelector('.add-collab-forum-button');
	const collabForum = document.querySelector('.add-collab-forum');

	// Add click event listener to the button
	if (addButton) {
		addButton.addEventListener('click', function() {
			if (collabForum) {
				// Toggle the 'show' class
				if (collabForum.classList.contains('add-collab-forum-show')) {
					collabForum.classList.remove('add-collab-forum-show');
				} else {
					collabForum.classList.add('add-collab-forum-show');
				}
			}
		});
	}
});





// document.addEventListener('DOMContentLoaded', function () {
//     const commentAction = document.querySelector('.collab-forum-action.comments');
//     const actionWrapper = document.querySelector('.collab-forum-action-wrapper');
// if(commentAction){
//     commentAction.addEventListener('click', function () {
//         if(actionWrapper) {
//             actionWrapper.classList.toggle('show-comments'); // Change 'show-comments' to your desired class name
//         }
//     });
// }
// });

function activetimeline() {
	const activeItem = document.querySelector('#ongoing-tab .my-courses-list-item.active');
	if (activeItem) {
		const ariaControlsId = activeItem.getAttribute('aria-controls');
		const targetElement = document.getElementById(ariaControlsId);

		if (targetElement) {
			targetElement.classList.add('active', 'show');
		} else {
			console.log('Target element not found.');
		}
	} else {
		console.log('No active item found.');
	}
}

document.addEventListener('DOMContentLoaded', function() {
	activetimeline();
	const courseItems = document.querySelectorAll('.my-courses-list-item');
	// Show Hide the Comments
	const commentButtons = document.querySelectorAll('.collab-forum-action.comments');

	commentButtons.forEach(button => {
		button.addEventListener('click', function() {
			const commentsWrapper = this.closest('.collab-forum-item').querySelector('.comments-wrapper');

			// Toggle visibility of comments
			commentsWrapper.classList.toggle('comments-show');
			const isVisible = commentsWrapper.classList.contains('comments-show');
			const countShow = button.querySelector('.show-comment-item');
			const countHide = button.querySelector('.hide-comment-item');
			// Check visibility and toggle the classes accordingly
			if (isVisible) {

				if (countShow) countShow.classList.add('d-none'); // Hide "Show Comments"
				if (countHide) countHide.classList.remove('d-none'); // Show "Hide Comments"
			} else {
				if (countHide) countHide.classList.add('d-none'); // Hide "Hide Comments"
				if (countShow) countShow.classList.remove('d-none'); // Show "Show Comments"
			}
			if (isVisible) {
				// Smooth scroll down by 100px
				const collabpageid = document.getElementById('page-local-collab_forum-index');
				if (collabpageid) {
					window.scrollBy({
						top: 300, // Scroll down by 100px
						behavior: 'smooth' // Enable smooth scrolling
					});
				} else {
					document.querySelector('.collab-forum-list').scrollBy({
						top: 300, // Scroll down by 300px
						behavior: 'smooth' // Enable smooth scrolling
					});
				}
			}
		});
	});

	courseItems.forEach(item => {
		item.addEventListener('click', function() {
			// Hide all buttons first
			courseItems.forEach(innerItem => {
				const button = innerItem.querySelector('.view-button');
				if (button) {
					button.classList.add('hidden');
				}
			});

			// Show the clicked item's button
			const clickedButton = this.querySelector('.view-button');
			if (clickedButton) {
				clickedButton.classList.remove('hidden');
			}
		});
	});
});

function sendcomment(id) {
	var postcomment = $('.postcomment-' + id).val(); // Get the comment input value
	var domainurl = $('.url').val();
	// Check if the comment is not empty
	if (postcomment.trim() === "") {
		alert("Comment cannot be empty.");
		return; // Exit the function if the comment is empty
	}

	// AJAX request
	$.ajax({
		url: domainurl + '/local/collab_forum/ajax.php', // Replace with your API endpoint
		type: 'POST', // Use POST to send data
		data: {
			comment: postcomment, // The comment content
			postId: id // The post ID
		},
		success: function(response) {
			const responsedata = JSON.parse(response);
			var commentincrease = $('.commentincrease-' + id).html();
			$('.commentincrease-' + id).html(parseInt(commentincrease) + 1);
			// Append the new comment to the comment section
			$('#comment-update-' + id).append(responsedata.data);
			$('.nocomment-' + id).addClass('d-none');
			// Scroll to the last comment
			$('#comment-update-' + id).animate({
				scrollTop: $('#comment-update-' + id)[0].scrollHeight
			}, 500); // Smooth scroll effect

			// Clear the input field
			$('.postcomment-' + id).val('');
		},
		error: function(xhr, status, error) {
			// Handle errors
			console.error("Error sending comment:", error);
			alert("There was an error sending your comment. Please try again.");
		}
	});
}

$(document).on('click', '.like-button', function() {
	var postId = $(this).data('postid');
	var domainurl = $('.url').val();
	var button = $(this);

	// AJAX request to like the post
	$.ajax({
		url: domainurl + '/local/collab_forum/likeajax.php', // Your PHP script
		type: 'POST',
		data: {
			postid: postId,
		},
		success: function(response) {

			if (response.status === '200') {
				// Update the button to show that it has been liked
				button.html(`<span class="icon"><img src="` + domainurl + `/theme/vxg_boost/style/assets/icons/like_bold.svg" alt=""></span>`); // Change the button text/icon
				button.prop('disabled', true);
				const likeCountElement = button.closest('.collab-forum-action').find('.count');

				// Get the current like count and convert it to an integer
				const likecount = parseInt(likeCountElement.html(), 10);

				// Increment the like count
				const newLikeCount = likecount + 1;

				// Update the HTML with the new like count
				likeCountElement.html(newLikeCount);
			} else {
				alert(response.message);
			}
		},
		error: function(xhr, status, error) {
			console.error("Error liking post:", error);
			alert("There was an error liking the post. Please try again.");
		}
	});
});

function formatcheck() {
	const fileInput = document.getElementById('file');
	const filePath = fileInput.value;
	const allowedExtensions = /(\.jpg|\.jpeg|\.png)$/i;
	const errorMsg = document.querySelector('.error-message');
	if (!allowedExtensions.exec(filePath)) {
		errorMsg.textContent = 'Please upload a file with .jpg, .jpeg, or .png extension.';
		errorMsg.style.display = 'block'; // Show the error message
		fileInput.value = ''; // Clear the input

	} else {
		errorMsg.textContent = '';
		errorMsg.style.display = 'none'; // Hide the error message
	}
}
function cancelclick() {
	const addCollabForumElement = document.querySelector('.add-collab-forum');

	// Remove the class 'add-collab-forum-show' if the element exists
	if (addCollabForumElement) {
		addCollabForumElement.classList.remove('add-collab-forum-show');
	}
}
function toggleNavMobileMenu() {
	var navMenu = document.querySelector('.vertical-header');
	navMenu.classList.toggle('active');
}
$(document).ready(function() {
	if ($('#contact-form').length) {
		$('#contact-form').on('submit', function(event) {
			event.preventDefault(); // Prevent the form from submitting the traditional way

			$.ajax({
				type: 'POST',
				url: M.cfg.wwwroot + '/local/customform/submitcustomform.php', // Change this to your PHP file
				data: $(this).serialize(),
				success: function(response) {
					const responsedata = JSON.parse(response);

					$('#toast').toast({ delay: 3000 });
					$('#toast').toast('show');
					if (responsedata.status == 200) {
						// Handle the response here if needed

						$('.toastmessage').html(responsedata.message);
						// Reset the form
						$('#contact-form')[0].reset();
					} else {
						$('.toastmessage').html(responsedata.message);
					}
				},
				error: function() {
					alert('Error submitting form.');
				}
			});
		});
	}
});
document.addEventListener('DOMContentLoaded', function() {
	const ongoingid = document.getElementById('ongoing');
	const completedid = document.getElementById('completed');

	document.querySelectorAll('.my-courses-list-item').forEach(tab => {

		tab.addEventListener('click', function() {
			// Remove active class from all tabs
			document.querySelectorAll('.block-details').forEach(item => {
				item.classList.remove('active', 'active-tab');
			});
			// Add active class to the clicked tab
			const ariaControlsId = this.getAttribute('aria-controls');
			const activeTab = document.getElementById(ariaControlsId);
			activeTab.classList.add('active-tab');

		});
	});
	if (ongoingid) {
		ongoingid.addEventListener('click', function() {

			const activeItem = document.querySelector('#ongoing-tab .my-courses-list-item.active');
			const contents = document.querySelectorAll('.block-details');
			contents.forEach(content => {
				content.classList.remove('active', 'active-tab');
			});
			const ariaControlsId = activeItem.getAttribute('aria-controls');
			const activeTab = document.getElementById(ariaControlsId);
			activeTab.classList.add('active-tab');


		});
	}
	if (completedid) {
		completedid.addEventListener('click', function() {

			const contents = document.querySelectorAll('.block-details');
			contents.forEach(content => {
				content.classList.remove('active', 'active-tab');
			});
			const activeCompletedItem = document.querySelector('#completed-tab .my-courses-list-item.active');
			if (activeCompletedItem) {
				const ariaControlsId = activeCompletedItem.getAttribute('aria-controls');
				const activeTab = document.getElementById(ariaControlsId);
				activeTab.classList.add('active-tab');
			}



		});
	}

});
function nextwatch(url) {
	window.location.replace(url);
}

// Select all elements with the class 'que'
document.addEventListener('DOMContentLoaded', function() {
	const que = document.querySelectorAll('.que');
	if (que) {
		que.forEach((question) => {
			// Get the question number text from the '.qno' element
			const questionNumber = question.querySelector('.qno').textContent.trim();

			// Create a new div element for the hexagon structure
			const hexagonDiv = document.createElement('div');
			hexagonDiv.className = 'hexagon';
			hexagonDiv.innerHTML = `
        <span class="question-number">
            ${questionNumber}
        </span>
    `;

			// Insert the hexagon structure at the beginning of the '.qtext' element
			const qtext = question.querySelector('.qtext');
			qtext.insertBefore(hexagonDiv, qtext.firstChild);
		});

	}

});

document.addEventListener('DOMContentLoaded', function() {
	document.querySelectorAll('.favupdate').forEach(function(element) {
		element.addEventListener('click', function() {
			const itemId = this.getAttribute('data-id');
			const itemType = this.getAttribute('data-type');
			const domainurl = document.getElementById('domainurl').innerHTML;
			const favpart = document.getElementById('fav-item-' + itemType + '-' + itemId);
			var favModal = document.getElementById("favModal");

			// Send an AJAX request to the server
			fetch(domainurl + '/local/favorite_items/insert_fav.php', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded'
				},
				body: `item_id=${itemId}&item_type=${itemType}`
			})
				.then(response => response.json())
				.then(data => {

					if (data.code == '200') {
						favpart.innerHTML = `<img src="` + domainurl + `/theme/vxg_boost/style/assets/icons/like_bold.svg" alt="">`; // Change the button text/icon
					} else if (data.code == '400') {
						favModal.style.display = "block";
						document.getElementById('redirecturl').value = window.location.href;
						document.getElementById('itemid').value = itemId;
						document.getElementById('itemtype').value = itemType;
						//favpart.innerHTML- `<img src="`+domainurl+`/theme/vxg_boost/style/assets/icons//heart-icon-primary.svg" alt="">`; 
					}
				})
				.catch(error => {
					console.error('Error:', error);
				});
		});
	});
	var cancelButton = document.getElementById('cancelButton');
	var modal = document.getElementById('favModal');
	if (cancelButton) {
		cancelButton.addEventListener('click', closeModal);
	}
	function closeModal() {
		modal.style.display = 'none';
	}
	let selectedImageUrl = '';

	// Add click event to each avatar image to select it
	document.querySelectorAll('.avatar-img').forEach((img) => {
		img.addEventListener('click', function() {
			// Highlight the selected image (optional visual feedback)
			document.querySelectorAll('.avatar-img').forEach(i => i.style.opacity = 0.4);
			this.style.opacity = 1;
			selectedImageUrl = this.src;

		});
	});
	async function imageUrlToBase64s(imageUrl) {
		try {
			const response = await fetch(imageUrl);
			if (!response.ok) throw new Error('Network response was not ok.');

			const blob = await response.blob();
			const reader = new FileReader();

			return new Promise((resolve, reject) => {
				reader.onloadend = () => {
					resolve(reader.result); // This is the Data URL (Base64-encoded)
				};
				reader.onerror = reject;
				reader.readAsDataURL(blob);
			});
		} catch (error) {
			console.error('Error converting image URL to Base64:', error);
		}
	}
	async function handleImageAddition(imageUrl) {
		const dataUrl = await imageUrlToBase64s(imageUrl);

		// Determine MIME type from Data URL
		const mimeType = dataUrl.split(';')[0].split(':')[1];
		const mimeToExt = {
			'image/jpeg': 'jpg',
			'image/png': 'png',
			'image/gif': 'gif',
			'image/bmp': 'bmp',
			'image/webp': 'webp',
			'image/svg+xml': 'svg',
			'image/tiff': 'tif',
			'image/ico': 'ico',
		};

		const extension = mimeToExt[mimeType];
		if (!extension) {
			throw new Error('Unsupported MIME type');
		}

		const filename = 'f1.' + extension;

		// Create a File object from Base64
		const file = base64ToFiles(dataUrl, filename, mimeType);

		// Get the file input element and simulate user interaction
		const fileInput = document.getElementById('file');
		if (!fileInput) {
			throw new Error('File input element not found');
		}

		const dataTransfer = new DataTransfer();
		dataTransfer.items.add(file);
		fileInput.files = dataTransfer.files; // Set the FileList object
	}
	function base64ToFiles(base64String, filename, mimeType) {
		const byteCharacters = atob(base64String.split(',')[1]); // Remove the Data URL prefix
		const byteNumbers = new Array(byteCharacters.length);
		for (let i = 0; i < byteCharacters.length; i++) {
			byteNumbers[i] = byteCharacters.charCodeAt(i);
		}
		const byteArray = new Uint8Array(byteNumbers);
		return new File([byteArray], filename, { type: mimeType });
	}
	// Event listener for the "Done" button
	const donebutton = document.getElementById('doneButton');
	if (donebutton) {

		donebutton.addEventListener('click', function() {
			if (selectedImageUrl) {
				// Replace the image in the #pp div with the selected image URL
				document.getElementById('profileImage').src = selectedImageUrl;
				handleImageAddition(selectedImageUrl);
				document.getElementById('chooseAvatar').style.display = 'none';
				document.querySelectorAll('.modal-backdrop').forEach(m => { m.classList.remove('show', 'fade'); m.classList.add('hide'); });

			}
		});
	}

});
function renewCertification(certid, type, courseid = 1) {

	const domainurl = $('#domainurl').text(); // Get the domain URL from the element
	const button = $('#renewcerti' + certid); // Select the button
	button.prop('disabled', true).text('Requesting, please wait...');

	// Perform the AJAX request
	$.ajax({
		url: domainurl + '/mod/customcert/renew.php',
		type: 'POST',
		contentType: 'application/json',
		data: JSON.stringify({ id: certid, type: type, courseid: courseid }), // Send data as JSON
		success: function(response) {
			const responsedata = JSON.parse(response);
			if (responsedata.success) {
				$('#renewModal').show();
			} else {
				alert('Failed to send the subscription renewal request.');
			}
		},
		error: function(xhr, status, error) {
			console.error('Error:', error);
			alert('An error occurred while sending the request.');
		},
		complete: function() {
			// Re-enable the button and reset the text
			button.prop('disabled', false).text('Requested Renewal Email');
		}
	});
}
function renewSubscription(subsid, type, userid = '') {
	const domainurl = $('#domainurl').text(); // Get the domain URL from the element
	const button = $('#renewButton'); // Select the button
	button.prop('disabled', true).text('Requesting, please wait...');
	// Perform the AJAX request
	$.ajax({
		url: domainurl + '/local/stakeholders/renew.php',
		type: 'POST',
		contentType: 'application/json',
		data: JSON.stringify({ id: subsid, type: type, userid: userid }), // Send data as JSON
		success: function(response) {
			const responsedata = JSON.parse(response);
			if (responsedata.success) {
				$('#subscription_management').hide();
				$('#subsModal').show();
			} else {
				alert('Failed to send the subscription renewal request.');
			}
		},
		error: function(xhr, status, error) {
			console.error('Error:', error);
			alert('An error occurred while sending the request.');
		}

	});
}
function showToast(message, type, id) {
	const toast = document.getElementById(id);
	toast.className = `toast ${type} show`;
	toast.textContent = message;
	toast.style.visibility = 'visible';
	toast.style.opacity = 1;

	// Hide the toast after 3 seconds
	setTimeout(() => {
		toast.style.visibility = 'hidden';
		toast.style.opacity = 0;
	}, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
	const renewalok = document.getElementById('renewalok');

	if (renewalok) {
		renewalok.addEventListener('click', function() {
			window.location.reload();
		});
	}
});



document.addEventListener('DOMContentLoaded', function() {
	const roleInput = document.getElementById('role_input');
	const subroleInput = document.getElementById('subrole');
	const submitButton = document.querySelector('#submitButton'); // Adjust selector as needed
	// Function to toggle the disabled state of the submit button
	if (roleInput) {
		const toggleSubmitButton = () => {
			// Check if the role_input is visible and subrole input is empty
			if (!roleInput.classList.contains('hidden') && subroleInput.value.trim() === '') {
				if (submitButton) {
					submitButton.disabled = true; // Disable submit button
				}
			} else {
				if (submitButton) {
					submitButton.disabled = false; // Enable submit button
				}

			}
		};

		// Check the input value and the visibility of the role_input div on page load
		toggleSubmitButton();

		// Add an event listener to the input field to check its value

		subroleInput.addEventListener('input', toggleSubmitButton);

		// Also, listen for any change to the visibility of the role_input div (if dynamically hidden or shown)

		const observer = new MutationObserver(toggleSubmitButton);
		observer.observe(roleInput, { attributes: true, attributeFilter: ['class'] });
	}

	// Select all stakeholder tabs



});
function sendsubscriptionemail() {
	const xhr = new XMLHttpRequest();
	xhr.open('POST', 'subscriptionemail.php', true);
	xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
	xhr.onreadystatechange = function() {
		if (xhr.readyState === 4 && xhr.status === 200) {
			const response = JSON.parse(xhr.responseText);
			if (response.status === 200) {
				// Show the modal on success
				document.getElementById('requestModal').style.display = 'block';
				document.querySelector('.firstusername').textContent = response.firstuserdata;
				if (response.count > 0) {
					document.querySelector('.countofstakeholders').textContent = '&' + response.count + ' Others';

				}

			} else {
				alert(response.message || 'An error occurred');
			}
		}
	};
	xhr.send();
}
function subsmanage(id) {
	const startDate = document.getElementById(`startdate-${id}`).getAttribute('data-value');
	const endDate = document.getElementById(`enddate-${id}`).getAttribute('data-value');
	document.getElementById('startdate').textContent = startDate;
	document.getElementById('enddate').textContent = endDate;
	const endDateText = document.getElementById('enddate').textContent.trim();
	const endDate1 = new Date(endDateText);
	const currentDate = new Date();
	const timeDifference = endDate1 - currentDate;
	const daysDifference = timeDifference / (1000 * 60 * 60 * 24);
	document.getElementById('stakeid').value = id;
	const subscriptionid = document.getElementById('subscriptionid-' + id).value;
	if (daysDifference >= 0 && daysDifference <= 7) {
		document.querySelectorAll('.renew-btn').forEach(button => {
			// Add the onclick attribute to each button
			button.disabled = false;
			button.setAttribute('onclick', 'renewSubscription("' + subscriptionid + '","approve","' + id + '")');
		});

	}
}
function viewdetails(id) {
	document.getElementById('stakeid').value = id;
	const stakeholderdetails = document.getElementById('stakeholderdetails');
	$.ajax({
		url: M.cfg.wwwroot + '/local/stakeholders/ajax.php?id=' + id,
		method: 'GET',
		success: function(response) {
			const data = JSON.parse(response);

			stakeholderdetails.innerHTML = data.data;
			document.querySelectorAll('.nav-item.stakeholders .nav-link').forEach(tab => {
				tab.addEventListener('click', () => {
					// Remove 'active' and 'show' classes from elements with 'stake-details-tab-card'
					document.querySelectorAll('.stake-details-tab-card').forEach(card => {
						card.classList.remove('active', 'show');
					});
					document.querySelectorAll('.ongoing-details-right').forEach(card => {
						card.classList.remove('active', 'show');
					});
					document.querySelectorAll('.ongoing-details-right#showcourse-0').forEach(card => {
						card.classList.add('active', 'show');
					});
				});

			});
			const stakedetails = document.querySelectorAll('.stake-details-tab-card');

			if (stakedetails) {
				stakedetails.forEach(tab => {

					tab.addEventListener('click', () => {
						document.querySelectorAll('.ongoing-details-right#showcourse-0').forEach(card => {
							card.classList.remove('active', 'show');
						});
					});
				});
			}

		},
		error: function(error) {
			console.error('Error fetching data:', error);
		}
	});


}
function toggleNotification() {
	const panel = document.getElementById('notificationPanel');
	panel.classList.toggle('open');
	document.addEventListener('click', function handleOutsideClick(event) {
		// Check if the clicked element is outside the panel and the toggle button
		const isClickInside = panel.contains(event.target) ||
			event.target.closest('.nav-menu-item-link');

		if (!isClickInside) {
			panel.classList.remove('open'); // Close the panel
			document.removeEventListener('click', handleOutsideClick); // Remove listener
		}
	});
	// Fetch notifications via AJAX only if the panel is being opened
	if (panel.classList.contains('open')) {
		fetchNotifications();
	}

}

function fetchNotifications() {
	const panel = document.getElementById('notificationPanel');

	// Create an AJAX request
	const xhr = new XMLHttpRequest();
	xhr.open('GET', M.cfg.wwwroot + '/local/user/fetchnotifications.php', true);

	xhr.onload = function() {
		if (xhr.status === 200) {
			// Parse the JSON response
			const notifications = JSON.parse(xhr.responseText);
			panel.innerHTML = notifications.data;
			let countElement = document.querySelector(".count");
			if (countElement) {
				let countValue = parseInt(notifications.ncount);
				countElement.innerText = countValue;
			}

		} else {
			console.error('Failed to fetch notifications.');
		}
	};

	xhr.onerror = function() {
		console.error('An error occurred while fetching notifications.');
	};

	xhr.send();
}

function openMessageBox(stakeholderid, currentuserid, convid) {

	const items = document.querySelectorAll('.user-details-message-item');
	const emptyscreen = document.getElementById('empty');
	if (emptyscreen) {
		emptyscreen.classList.remove('active', 'show');
	}
	document.getElementById('stakeholderid').value = stakeholderid;
	const chatMessages = document.getElementById('chat-messages');
	if (items) {
		items.forEach(item => item.classList.add('active', 'show'));
	}
	fetchuserdata(stakeholderid);
	if (currentuserid !== 0) {
		fetchmessages(stakeholderid, currentuserid, convid);

	} else {
		const html = 'No supervisior Assign';
		const messageElement = document.createElement('div');
		messageElement.classList.add('message');
		messageElement.innerHTML = html;
		chatMessages.appendChild(messageElement);
	}

}
function renderMessages() {
	chatMessages.innerHTML = ''; // Clear the chat
	messages.forEach(message => {
		const messageElement = document.createElement('div');
		messageElement.classList.add('message');
		messageElement.classList.add(message.useridfrom === userId ? 'sent' : 'received');

		const messageContent = document.createElement('div');
		messageContent.classList.add('message-content');
		messageContent.innerHTML = message.text; // Insert message text as HTML

		messageElement.appendChild(messageContent);
		chatMessages.appendChild(messageElement);
	});
}
function fetchuserdata(userId) {
	$.ajax({
		url: M.cfg.wwwroot + '/local/stakeholders/userprofileimage.php?type=userdata&userid=' + userId,
		method: 'GET',
		contentType: 'application/json',
		success: function(response) {
			const data = JSON.parse(response);
			if (data.status == 200) {
				const user = data.data;
				document.getElementById('selectusername').innerHTML = user.firstname + ' ' + user.lastname;
				document.getElementById('selectedsubrole').innerHTML = user.subrole;
				document.getElementById('selecteddepartment').innerHTML = user.department;
				document.getElementById('selectedemail').innerHTML = user.email;
				document.getElementById('selecteddoj').innerHTML = user.joining_date;
				document.getElementById('userimage').innerHTML = user.userprofile;
			}
		},
		error: function(error) {
			console.error('Error fetching user details:', error);
		}
	});
}
function fetchimageurl(userId, callback) {
	$.ajax({
		url: M.cfg.wwwroot + '/local/stakeholders/userprofileimage.php?type=image&userid=' + userId,
		method: 'GET',
		contentType: 'application/json',
		success: function(response) {
			const data = JSON.parse(response);
			if (data.status == 200) {
				const user = data.data;
				const profileimageurl = user;
				callback(profileimageurl); // Pass the image URL to the callback
			}
		},
		error: function(error) {
			console.error('Error fetching user details:', error);
		}
	});
}
function fetchmessages(stakeholderid, currentuserid, convid) {
	require(['core/ajax'], function(Ajax) {
		Ajax.call([{
			methodname: 'core_message_get_conversation_messages',
			args: {
				currentuserid: currentuserid, // Replace with the user's ID
				convid: convid,

			}
		}])[0].done(function(response) {
			const messages = response.messages;
			const chatMessages = document.getElementById('chat-messages');

			// Clear chat container
			chatMessages.innerHTML = '';

			// Fetch and render messages
			const fetchProfileImages = messages.map(message => {
				return new Promise(resolve => {
					fetchimageurl(message.useridfrom, function(profileimageurl) {
						resolve({ message, profileimageurl });
					});
				});
			});

			// Wait for all profile images to be fetched
			Promise.all(fetchProfileImages).then(results => {
				results.forEach(({ message, profileimageurl }) => {
					const recsentclass = (message.useridfrom === currentuserid) ? 'is-sent' : 'is-received';

					const html = `
                        <div class="chat-message-body ${recsentclass}">
                              <div class="chat-parent">
                                <div class="user-image">
                                   ${profileimageurl}
                                </div>
                                <div class="chat-message">
                                    <div class="message-block">
                                        ${message.text}
                                    </div>
                                </div>
                                </div>
                            <div class="chat-message-info d-flex flex-sm-row flex-column">
                                <p class="time normal-text">${formatTimestamp(message.timecreated)}</p>
                            </div>
                        </div>`;

					// Append to chat
					const messageElement = document.createElement('div');
					messageElement.classList.add('message');
					messageElement.innerHTML = html;
					chatMessages.appendChild(messageElement);
					scrollToBottom('messagescroll');
				});
			});
		}).fail(function(error) {
			console.error('Error fetching conversations:', error);
		});
	});
}



function formatTimestamp(timestamp) {
	const date = new Date(timestamp * 1000); // Convert seconds to milliseconds
	const now = new Date();

	const isToday = date.toDateString() === now.toDateString();

	const hours = date.getHours();
	const minutes = date.getMinutes();
	const ampm = hours >= 12 ? 'PM' : 'AM';
	const formattedHours = hours % 12 || 12;
	const timeString = `${formattedHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;

	if (isToday) {
		return timeString;
	} else {
		const dateString = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
		return `${dateString}, ${timeString}`;
	}
}


function sendMessage() {
	const messageText = document.getElementById('message-text').value;
	if (messageText) {
		const recipientId = document.getElementById('stakeholderid').value
		require(['core/ajax'], function(Ajax) {
			Ajax.call([{
				methodname: 'core_message_send_instant_messages',
				args: {
					messages: [
						{
							touserid: recipientId, // Recipient user ID
							text: messageText,    // Message text
							textformat: 1         // Format: 0 = Plain text, 1 = HTML
						}
					]
				}
			}])[0].done(function(response) {

				fetchmessages('', response[0].useridfrom, response[0].conversationid);
				document.getElementById('message-text').value = '';
				if (response[0].msgid) {
					console.log('Conversation created with message ID:', response[0].msgid);
				}
			}).fail(function(error) {
				console.error('Error sending message:', error);
			});
		});
	} else {
		alert('Please enter a message');
	}
}
document.addEventListener('DOMContentLoaded', () => {
	const closemessagebox = document.getElementById('closemessagebox');
	if (closemessagebox) {
		closemessagebox.addEventListener('click', function() {
			const items = document.querySelectorAll('.user-details-message-item');
			const emptyscreen = document.getElementById('empty');
			const hometab = document.getElementById('v-pills-home-tab');
			hometab.classList.remove('active', 'show');
			emptyscreen.classList.add('active', 'show');
			items.forEach(item => item.classList.remove('active', 'show'));
		});
	}

	const email_input = document.getElementById('email_input1');
	if (email_input) {
		email_input.addEventListener('input', function() {
			checkemail(email_input.value);

		});
	}
});
function checkemail(emailValue) {
	const button = document.getElementById('submitButton');
	button.disabled = true; // Disable the button initially
	const errorElement = document.getElementById('emailError');
	const passwordField = document.getElementById('password');

	// AJAX request to check email
	$.ajax({
		url: M.cfg.wwwroot + '/local/user/checkemail.php', // Replace with the actual URL of your endpoint
		method: 'POST',
		data: { email: emailValue },
		success: function(response) {
			const data = JSON.parse(response);
			if (data.status === 200 && data.exists) {

				if (passwordField) {
					button.disabled = true;
					const password = passwordField.value.trim();
					if (password.length > 2) {
						button.disabled = false;
					}
				} else {
					button.disabled = false;
				}
				// Enable the button if email exists
				errorElement.textContent = '';
				$('#email_input1').css('border', '1px solid #73DFFF');
				$('.mail-icon').css('fill', '');
				$('.mail-icon').css('filter', 'invert(0)');
			} else {
				button.disabled = true;
				$('#email_input1').css('border', '1px solid #f36060');
				$('.mail-icon').css('fill', '#f36060');
				$('.mail-icon').css('filter', 'invert(100)');
				errorElement.innerHTML = '<i class="fa fa-info-circle" aria-hidden="true"></i> There is no account linked to this email address, please create a new account';

			}
		},
		error: function(error) {
			console.error('Error checking email:', error);

		}
	});
}

function scrollToBottom(id) {
	const element = document.getElementById(id);
	element.scrollTo({
		top: element.scrollHeight,
		behavior: 'smooth'
	});
}

// Get the elements
document.addEventListener('DOMContentLoaded', () => {
	const toggleImage = document.querySelector('.chat-toogle-image');
	const chatItemList = document.querySelector('.chat-item-list');
	const chatFeatures = document.querySelector('.chat-features');

	// Add an event listener to the toggle image
	if (toggleImage) {
		toggleImage.addEventListener('click', function(event) {
			// Prevent the event from bubbling up to the document
			event.stopPropagation();

			// Toggle the display of the chat-item-list
			if (chatItemList.style.display === 'none' || chatItemList.style.display === '') {
				chatItemList.style.display = 'block';
			} else {
				chatItemList.style.display = 'none';
			}
		});
	}
	// Add an event listener to the document to detect clicks outside
	document.addEventListener('click', function(event) {
		// Check if the click is outside the chat-features and chat-item-list

		if (chatFeatures && !chatFeatures.contains(event.target)) {
			chatItemList.style.display = 'none';
		}
	});
});


function updateChatCount(loggedinuser, secondUser) {





	const elementCheck = document.querySelector('messagescroll_' + loggedinuser);

	if (elementCheck && elementCheck.offsetHeight > 0) {

	} else {

		const bellElement = document.querySelector("bell_icon_count_" + secondUser);

		const countDivs = document.querySelectorAll('.count');
		const validCounts = Array.from(countDivs).filter(div => {
			const value = parseInt(div.textContent.trim(), 10);
			return !isNaN(value) && value > 0;
		});

			console.log(secondUser, 'countDivs222')

		if (bellElement) {
			bellElement.innerText = validCounts
		}

		const element = document.getElementById("count_update_" + loggedinuser);


		if (element) {

			if (!element.classList.contains("count")) {
				element.classList.add("count");
			}

			let count = parseInt(element.innerText, 10) || 0; // Get current count or default to 0
			count += 1; // Increase count by 1
			element.innerText = count; // Update the count in the UI
			console.log("Updated chat count for user:", loggedinuser, "New count:", count);
		} else {
			console.warn("Element not found for user:", loggedinuser);
		}

	}



}

document.addEventListener('DOMContentLoaded', () => {
	const messageInput = document.getElementById("message-text");

	if (messageInput) {
		messageInput.addEventListener("keypress", function(event) {
			if (event.key === "Enter") {
				event.preventDefault(); // Prevent form submission (if inside a form)
				sendMessages();
			}
		});
	} else {
		console.log("Message input field not found.");
	}
	var loggedinuser = document.getElementById('senderid').value;
	reconnectWebSocket(loggedinuser);

	// Handle incoming messages
	conn.onmessage = function(e) {


		const data = JSON.parse(e.data);


		console.log("I am heree.....", data)
		const messages = data.messages;
		const chatMessages = document.getElementById('chat-messages');
		var loggedinuser = document.getElementById('senderid').value;
		var loggedinuser = document.getElementById('senderid').value;
		updateChatCount(data.sender_id, data.receiver_id);

		if (data && data.action === 'chat_history') {
			// Load chat history
			chatMessages.innerHTML = '';
			for (const key in messages) {
				if (messages.hasOwnProperty(key)) {
					const message = messages[key];
					const messageDiv = document.createElement('div');

					// Add the appropriate classes
					messageDiv.classList.add('chat-message-body');
					const isSent = (loggedinuser == message.sender_id);




					if (isSent) {
						messageDiv.classList.add('is-sent');
						var html = `
                        <div class="chat-message">
                            <div class="message-block">
                            `+ message.message + `
                            </div>
                        </div>
                  
                    <div class="chat-message-info d-flex flex-sm-row flex-column">
                          <p class="time normal-text">`+ formatTimestamp(message.timecreated) + `</p>
                    </div>
                `;
					} else {

						messageDiv.classList.add('is-received');
						var html = `
                             <div class="chat-parent">

                                <div class="user-image">
                                  `+ message.userimage + `
                                </div>
		                        <div class="chat-message">
		                            <div class="message-block">
		                            `+ message.message + `
		                            </div>
		                        </div>
                        
                        </div>
                    <div class="chat-message-info d-flex flex-sm-row flex-column">
                        <p class="time normal-text">`+ formatTimestamp(message.timecreated) + `</p>
                    </div>
                `;
					}



					messageDiv.innerHTML = html;
					chatMessages.append(messageDiv);
				}
			}

		} else if (data && data.action === 'new_message') {
			let stakeholderContainer;
			stakeholderContainer = document.getElementById('v-pills-tab-content-' + data.sender_id);
			console.log("senderId", 'v-pills-tab-content-' + data.sender_id);
			if (!stakeholderContainer) {
				stakeholderContainer = document.getElementById('v-pills-tab-content-' + data.receiver_id);
			}

			console.log("receiver_id", 'v-pills-tab-content-' + data.receiver_id);

			if (!stakeholderContainer) {
				return false;
			}

			let mewChatMessages = stakeholderContainer.querySelector('#chat-messages');
			var myNotificationAudioPath = M.cfg.wwwroot + '/theme/vxg_boost/style/assets/rebound_ios_17 1.mp3';
			let myAudio = new Audio(myNotificationAudioPath);
			myAudio.play(); // myNotificationAudioPath    was defined inside the last if-else statement block
			fetchNotifications();
			const messageDiv = document.createElement('div');

			// Add the appropriate classes
			messageDiv.classList.add('chat-message-body');
			const isSent = (loggedinuser == data.sender_id);
			const isreciever = (loggedinuser == data.receiver_id)
			if (isSent) {
				messageDiv.classList.add('is-sent');
				var html = `
                <div class="chat-message">
                    <div class="message-block">
                     `+ data.message + `
                    </div>
                </div>
       
            <div class="chat-message-info d-flex flex-sm-row flex-column">
                <p class="time normal-text">`+ formatTimestamp(data.timecreated) + `</p>
            </div>
        `;
			} else if (isreciever) {
				messageDiv.classList.add('is-received');
				var html = `
                 <div class="chat-parent">
                 <div class="user-image">
                                  `+ data.userimage + `
                </div>
                <div class="chat-message">
                    <div class="message-block">
                     `+ data.message + `
                    </div>
                </div>
                </div>
            <div class="chat-message-info d-flex flex-sm-row flex-column">
                <p class="time normal-text">`+ formatTimestamp(data.timecreated) + `</p>
            </div>
        `;
			} else {
				var html = '';
			}


			messageDiv.innerHTML = html;
			mewChatMessages.appendChild(messageDiv);
		} else {
			const messageDiv = document.createElement('div');

			// Add the appropriate classes
			messageDiv.classList.add('chat-message-body');
			html = '';
			messageDiv.innerHTML = html;
			chatMessages.appendChild(messageDiv);
		}
		scrollToBottom('messagescroll');
		// You can update the UI with the incoming message here
	};
	// Optional: Handle WebSocket connection errors
	conn.onerror = function(e) {
		console.log('WebSocket Error: ' + e);
	};

	// Optional: Handle WebSocket connection open event
	conn.onopen = function() {
		var senderId = document.getElementById('senderid').value;

		var receiverId = document.getElementById('recieverid').value;  // Assume you have receiver ID
		if (senderId && receiverId) {
			conn.send(JSON.stringify({
				action: 'fetch',
				sender_id: senderId,
				receiver_id: receiverId
			}));
		}
		conn.onclose = function(e) {
			var senderId = document.getElementById('senderid').value;
			console.log("websocket connect closed", e);
			reconnectWebSocket(senderId);
		}


		//  conn.send('Hello, Server!');
	};
});


function closeUserInfo() {
	const chatHeader = document.getElementById('chatHeader');
	chatHeader.style.display = 'none';

}
function selectUser(recieverid, senderid, readvalue = []) {
	const items = document.querySelectorAll('.user-details-message-item');
	const chatHeader = document.getElementById('chatHeader');
	chatHeader.style.display = 'block';
	const emptyscreen = document.getElementById('empty');
	if (emptyscreen) {
		emptyscreen.classList.remove('active', 'show');
	}
	// Fetch chat history for the selected user
	document.getElementById('senderid').value = senderid;
	document.getElementById('recieverid').value = recieverid;
	if (items) {
		items.forEach(item => item.classList.add('active', 'show'));
	}
	const userListContent = document.querySelector('.user-list-content');
	userListContent.id = `v-pills-tab-content-${recieverid}`;

	fetchuserdata(recieverid);
	fetchChatHistory(recieverid, senderid, readvalue);
	const element = document.getElementById("count_update_" + recieverid);
	element.innerText = ""; // Clear content
	element.classList.remove("count"); // Remove 'count' class


}
function readmessage(readvalue) {
	conn.send(JSON.stringify({
		action: 'read',
		readvalue: JSON.stringify(readvalue)
	}));
	fetchNotifications();
	scrollToBottom('messagescroll');

}
function fetchChatHistory(recieverid, senderid, readvalue = []) {
	if (recieverid && senderid) {
		conn.send(JSON.stringify({
			action: 'fetch',
			sender_id: senderid,
			receiver_id: recieverid,
			readvalue: JSON.stringify(readvalue)
		}));
		scrollToBottom('messagescroll');
		console.log('Fetching chat history for:', senderid, recieverid);
	} else {
		alert('Please select a user to chat with.');
	}
}
// Send a message when the user sends it
function sendMessages() {
	var messageText = document.getElementById('message-text').value;
	var senderId = document.getElementById('senderid').value;  // Replace with the actual sender ID (e.g., from Moodle session)
	var receiverId = document.getElementById('recieverid').value;  // Assume you have receiver ID
	if (messageText && receiverId && senderId) {
		// Prepare the message object to send (in JSON format)
		var messageData = {
			action: 'send',
			sender_id: senderId,
			receiver_id: receiverId,
			message: messageText
		};

		// Send the message as JSON
		conn.send(JSON.stringify(messageData));
		scrollToBottom('messagescroll');
		document.getElementById('message-text').value = ''; // Clear input field
	} else {
		alert('Please enter a message and select a recipient.');
	}
}




function reconnectWebSocket(currentUserId) {
	if (!conn || (conn && (conn.readyState === WebSocket.CLOSED || conn.readyState === WebSocket.CLOSING))) {
		let url = window.location.hostname;
		let cleanedUrl = url.replace(/^https?:\/\//, "");
		if (cleanedUrl == 'localhost' || cleanedUrl == 'asi.nafees.local') {
			conn = new WebSocket('ws://localhost:8443?user_id=' + currentUserId);
		} else {
			conn = new WebSocket('wss://' + cleanedUrl + '?user_id=' + currentUserId);
		}
		console.log('WebSocket connection established');
	}
}
