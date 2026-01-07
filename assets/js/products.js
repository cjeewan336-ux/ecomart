function filterProducts(category) {
	const rows = document.querySelectorAll('.row');
	const buttons = document.querySelectorAll('.filter-btn');

	// Update active button
	buttons.forEach(btn => btn.classList.remove('active'));
	event.target.classList.add('active');

	// Filter products
	rows.forEach(row => {
		if (category === 'all') {
			row.style.display = 'flex';
		} else {
			row.style.display = row.dataset.category === category ? 'flex' : 'none';
		}
	});
}
