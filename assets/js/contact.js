// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
	e.preventDefault();

	// Get form data
	const formData = {
		name: document.getElementById('name').value,
		email: document.getElementById('email').value,
		subject: document.getElementById('subject').value,
		category: document.getElementById('category').value,
		message: document.getElementById('message').value,
		subscribe: document.getElementById('subscribe').checked
	};

	// Validate form
	if (!formData.name || !formData.email || !formData.subject || !formData.category || !formData.message) {
		showMessage('Please fill in all required fields.', 'error');
		return;
	}

	// Validate email
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(formData.email)) {
		showMessage('Please enter a valid email address.', 'error');
		return;
	}

	// Store form data (in a real scenario, this would be sent to a backend)
	console.log('Form Data:', formData);
	localStorage.setItem('contactForm_' + Date.now(), JSON.stringify(formData));

	// Show success message
	showMessage('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');

	// Reset form
	contactForm.reset();

	// Clear message after 5 seconds
	setTimeout(() => {
		formMessage.style.display = 'none';
	}, 5000);
});

function showMessage(message, type) {
	formMessage.textContent = message;
	formMessage.className = 'form-message ' + type;
	formMessage.style.display = 'block';
}

// FAQ Toggle
function toggleFAQ(element) {
	const answer = element.nextElementSibling;
	const icon = element.querySelector('.faq-icon');

	// Close other FAQs
	document.querySelectorAll('.faq-answer.active').forEach(item => {
		if (item !== answer) {
			item.classList.remove('active');
			item.previousElementSibling.querySelector('.faq-icon').classList.remove('active');
		}
	});

	// Toggle current FAQ
	answer.classList.toggle('active');
	icon.classList.toggle('active');
}
