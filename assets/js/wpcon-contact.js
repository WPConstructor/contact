/* global jQuery, wpconContact, grecaptcha */
jQuery(function ($) {
	$('#wpcon-contact-form').on('submit', function (e) {
		e.preventDefault();

		const form = $(this);
		const result = $('#wpcon-contact-result');
		result.text('Sending...');

		$.ajax({
			type: 'POST',
			url: wpconContact.ajaxurl,
			data:
				form.serialize() + '&action=wpcon_contact_send&nonce=' + wpconContact.nonce,
			success(res) {
				if (res.success) {
					result.text(res.data);
					form[0].reset();
					if (typeof grecaptcha !== 'undefined') grecaptcha.reset();
				} else {
					result.text(res.data);
				}
			},
			error() {
				result.text('An error occurred. Please try again.');
			}
		});
	});
});
