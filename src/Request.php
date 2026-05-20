<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Check class for WPConstructor Contact.
 *
 * Handles request validation, reCAPTCHA verification, and rate limiting.
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * Class Request
 *
 * Handles the extraction, sanitization, and validation of contact form request data.
 */
class Request {

	/**
	 * Function to check and get the request.
	 *
	 * @return array|false Sanitized data or triggers error (returns false).
	 */
	public function get_check_request() {
		// The nonce has already been checked.
		// phpcs:disable WordPress.Security.NonceVerification.Missing

		// Sanitize and extract form fields.
		$name        = \sanitize_text_field( isset( $_POST['wpcn_contact_name'] ) ? \wp_unslash( $_POST['wpcn_contact_name'] ) : '' );
		$email       = \sanitize_text_field( isset( $_POST['wpcn_contact_email'] ) ? \wp_unslash( $_POST['wpcn_contact_email'] ) : '' );
		$email_valid = \sanitize_email( $email );
		$subject     = \sanitize_text_field( isset( $_POST['wpcn_contact_subject'] ) ? \wp_unslash( $_POST['wpcn_contact_subject'] ) : '' );
		$message     = \sanitize_textarea_field( isset( $_POST['wpcn_contact_message'] ) ? \wp_unslash( $_POST['wpcn_contact_message'] ) : '' );
		$recaptcha   = \sanitize_text_field( isset( $_POST['wpcn_contact_recaptcha'] ) ? \wp_unslash( $_POST['wpcn_contact_recaptcha'] ) : '' );

		// phpcs:enable

		if (
			'' === trim( $name ) ||
			'' === trim( $email ) ||
			'' === trim( $subject ) ||
			'' === trim( $message )
		) {
			return false;
		}

		if ( '' === $email_valid ) {
			AjaxReturn::error( __( 'Invalid email address.', 'wpcn-contact' ) );
		}

		return compact( 'name', 'email', 'subject', 'message', 'recaptcha' );
	}

	/**
	 * Checks recaptcha (v3).
	 *
	 * @param string $recaptcha_token The token from the frontend.
	 * @param string $ip              The IP address.
	 * @return bool
	 */
	public function check_recaptcha( $recaptcha_token, $ip ) {

		$secret_key = Grecaptcha::get_key();
		$min_score  = 0.5;

		$response = \wp_remote_post(
			'https://www.google.com/recaptcha/api/siteverify',
			array(
				'timeout' => 10,
				'body'    => array(
					'secret'   => $secret_key,
					'response' => $recaptcha_token,
					'remoteip' => $ip,
				),
			)
		);

		if ( is_wp_error( $response ) ) {
			return false;
		}

		$result = json_decode( wp_remote_retrieve_body( $response ), true );

		if (
			empty( $result['success'] ) ||
			( isset( $result['score'] ) && $result['score'] < $min_score )
		) {
			return false;
		}

		return true;
	}
}
