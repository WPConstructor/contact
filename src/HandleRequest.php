<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Request handling logic for WPConstructor Contact.
 *
 * Orchestrates the validation, security checks, and processing of form submissions.
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * HandleRequest class.
 *
 * Processes incoming contact form requests for both AJAX and standard HTTP submissions.
 */
class HandleRequest {

	/**
	 * Error message if validation fails.
	 *
	 * @var string|false
	 */
	public static string|false $error_message = false;

	/**
	 * Handle request.
	 *
	 * @return array|false Sanitized data on success, false on failure.
	 */
	public function handle(): array|false {

		$request       = new Request();
		$check_request = $request->get_check_request();
		if ( false === $check_request ) {
			AjaxReturn::error( __( 'You must fill out all fields.', 'wpcn-contact' ) );
			return false;
		}

		// Verify AJAX nonce.
		if ( ! check_ajax_referer( 'wpcn_contact_send', 'wpcn_contact_nonce', false ) ) {
			AjaxReturn::error( __( 'Security check failed. Please try again.', 'wpcn-contact' ), true );
			return false;
		}

		// Check if cooldown.
		if ( false === Cooldown::check_cool_down() ) {
			AjaxReturn::error( __( 'Please try again in a few minutes.', 'wpcn-contact' ) );
			return false;
		}

		// Honeypot check.
		if ( ! empty( $_POST['wpcn_contact_website'] ) ) {
			AjaxReturn::error( __( 'Bot detected!', 'wpcn-contact' ) );
			return false;
		}

		// Grecaptcha check.
		if ( Grecaptcha::is_set() ) {
			if ( Grecaptcha::check_recaptcha( $check_request['recaptcha'] ) === false ) {
				AjaxReturn::error( __( 'reCAPTCHA verification failed. Please retry.', 'wpcn_contact' ) );
				return false;
			}
		}

		return $check_request;
	}
}
