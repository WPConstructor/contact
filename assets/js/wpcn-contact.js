/**
 * Frontend AJAX handler for WPConstructor Contact.
 *
 * Handles form submission, reCAPTCHA token generation, and AJAX communication
 * with the WordPress backend.
 */

/* global wpcnContact, grecaptcha */

document.addEventListener('DOMContentLoaded', () => {
	/**
	 * The contact form element.
	 * @type {HTMLFormElement|null}
	 */
	const form = document.getElementById('wpcn-contact-form');

	/**
	 * The container for displaying submission results.
	 * @type {HTMLElement|null}
	 */
	const result = document.getElementById('wpcn-contact-result');

	if (!form || !result) return;

	const allFieldsFilled = () => {
		const fields = form.querySelectorAll(
			'input:not([type="hidden"]):not([disabled]), textarea:not([disabled])'
		);

		for (const field of fields) {
			// ignore fields that are not visible
			if (field.offsetParent === null) {
				continue;
			}

			if (!field.value.trim()) {
				return false;
			}
		}

		return true;
	};

	/**
	 * Displays an info message in the result container.
	 */
	const doInfo = () => {
		if (!allFieldsFilled()) {
			result.classList.remove('wpcn-contact-error');
			result.classList.remove('wpcn-contact-success');
			result.classList.add('wpcn-contact-info');
			result.textContent = wpcnContact.pleaseFillOutTheForm;
		} else {
			result.classList.remove('wpcn-contact-error');
			result.classList.remove('wpcn-contact-success');
			result.classList.add('wpcn-contact-info');
			result.textContent = wpcnContact.clickTheSendButton;
		}
	};

	const initOnChange = () => {
		const fields = form.querySelectorAll(
			'input:not([type="hidden"]):not([disabled]), textarea:not([disabled])'
		);

		fields.forEach((field) => {
			// fires immediately when typing
			field.addEventListener('input', handleFieldChange);

			// fires on blur / select change (backup)
			field.addEventListener('change', handleFieldChange);
		});

		function handleFieldChange() {
			doInfo();
		}
	};

	initOnChange();

	const scrollToContactResultIfNeeded = () => {
		const el = document.getElementById('wpcn-contact-result');

		if (!el) {
			return;
		}

		const rect = el.getBoundingClientRect();

		const isInViewport =
			rect.top >= 0 &&
			rect.left >= 0 &&
			rect.bottom <=
				(window.innerHeight || document.documentElement.clientHeight) &&
			rect.right <= (window.innerWidth || document.documentElement.clientWidth);

		if (!isInViewport) {
			el.scrollIntoView({
				behavior: 'smooth',
				block: 'center'
			});
		}
	};

	/**
	 * Displays an error message in the result container.
	 *
	 * @param {string} message - The error message to display.
	 */
	const doError = (message) => {
		result.classList.remove('wpcn-contact-info');
		result.classList.remove('wpcn-contact-success');
		result.classList.add('wpcn-contact-error');
		result.textContent = message;
		scrollToContactResultIfNeeded();
		setTimeout(() => {
			result.classList.remove('wpcn-contact-error');
			result.classList.remove('wpcn-contact-success');
			sessionStorage.removeItem('wpcn_contact_error_message');
			doInfo();
		}, 11000);
	};

	/**
	 * Restores the form data from session storage.
	 */
	const restoreForm = () => {
		form.querySelectorAll('input, textarea, select').forEach(function (field) {
			if (!field.name) {
				return;
			}

			const value = sessionStorage.getItem('wpcn_contact_' + field.name);

			if (field.name === 'wpcn_contact_nonce' || field.name === 'wpcn_contact_recaptcha' || field.name === '_wp_http_referer'){
				return;
			}

			if (value !== null) {
				field.value = value;
			}
		});

		const errorMessage = sessionStorage.getItem('wpcn_contact_error_message');
		if (errorMessage !== null) {
			doError(errorMessage);
		} else {
			doInfo();
		}
	};

	restoreForm();

	/**
	 * Saves the form data to session storage and reloads the page.
	 */
	const saveForm = () => {
		const formData = new FormData(form);

		for (const [key, value] of formData.entries()) {
			sessionStorage.setItem('wpcn_contact_' + key, value);
		}
	};

	setInterval(() => {
		saveForm();
	}, 1000);

	/**
	 * Sends the form data via AJAX.
	 * @return {Promise<void>}
	 */
	const doAjax = async () => {
		try {
			const formData = new FormData(form);
			formData.append('action', 'wpcn_contact_send');

			const response = await fetch(wpcnContact.ajaxurl, {
				method: 'POST',
				body: formData
			});

			const res = await response.json();

			if (res.success) {
				result.classList.remove('wpcn-contact-info');
				result.classList.remove('wpcn-contact-error');
				result.classList.add('wpcn-contact-success');
				result.textContent = res.data.message;
				scrollToContactResultIfNeeded();
				form.style.display = 'none';
				form.reset();
				sessionStorage.clear();
			} else {
				const message = res.data.message || wpcnContact.anErrorOccured;
				if (res.data.reload) {
					sessionStorage.setItem('wpcn_contact_error_message', message);
					saveForm();
					location.reload();
				}
				doError(message);
			}
		} catch (error) {
			saveForm();
			doError(wpcnContact.anErrorOccured);
		}
	};

	/**
	 * Form submission event listener.
	 *
	 * Intercepts the submit event, handles reCAPTCHA execution if enabled,
	 * and triggers the AJAX submission.
	 */
	form.addEventListener('submit', (e) => {
		e.preventDefault();
		scrollToContactResultIfNeeded();
		result.textContent = wpcnContact.sendingMessage;

		if (typeof grecaptcha !== 'undefined' && wpcnContact.siteKey) {
			// Handle Google reCAPTCHA v3 execution.
			grecaptcha.ready(() => {
				grecaptcha
					.execute(wpcnContact.siteKey, { action: 'contact' })
					.then((token) => {
						const recaptchaInput = document.getElementById('wpcn_contact_recaptcha');
						if (recaptchaInput) {
							recaptchaInput.value = token;
						}
						doAjax();
					});
			});
		} else {
			// Fallback for when reCAPTCHA is not used or loaded.
			doAjax();
		}
	});
});
