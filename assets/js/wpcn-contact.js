/* global wpcnContact, grecaptcha */

document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('wpcn-contact-form');

	if (!form) return;

	form.addEventListener('submit', async (e) => {
		e.preventDefault();

		const result = document.getElementById('wpcon-contact-result');
		result.textContent = 'Sending...';

		try {
			const formData = new FormData(form);
			formData.append('action', 'wpcon_contact_send');
			formData.append('wpcn_contact_nonce', wpcnContact.nonce);

			const response = await fetch(wpcnContact.ajaxurl, {
				method: 'POST',
				body: formData,
				credentials: 'same-origin'
			});

			const res = await response.json();

			if (res.success) {
				result.textContent = res.data;

				form.reset();

				if (typeof grecaptcha !== 'undefined') {
					grecaptcha.reset();
				}
			} else {
				result.textContent = res.data || 'Something went wrong.';
			}
		} catch (error) {
			console.log(error);
			result.textContent = 'An error occurred. Please try again.';
		}
	});
});
