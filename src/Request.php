<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Check class for WPConstructor Contact.
 *
 * Handles request validation, reCAPTCHA verification, and rate limiting.
 *
 * @package WPConstructor\Contact
 * @since 1.0.0
 */

namespace WPConstructor\Contact;

/**
 * Class Request
 */
class Request {

	/**
	 * Function to check and get the request.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return array|false Sanitized data or triggers error (returns false).
	 */
	public function get_check_request() {
		// phpcs:disable WordPress.Security.NonceVerification.Missing

		// Sanitize and extract form fields.
		$name      = sanitize_text_field( isset( $_POST['wpcn_name'] ) ? wp_unslash( $_POST['wpcn_name'] ) : '' );
		$email     = sanitize_email( isset( $_POST['wpcn_email'] ) ? wp_unslash( $_POST['wpcn_email'] ) : '' );
		$subject   = sanitize_text_field( isset( $_POST['wpcn_subject'] ) ? wp_unslash( $_POST['wpcn_subject'] ) : '' );
		$message   = sanitize_textarea_field( isset( $_POST['wpcn_message'] ) ? wp_unslash( $_POST['wpcn_message'] ) : '' );
		$recaptcha = sanitize_text_field( isset( $_POST['wpcn_recaptcha'] ) ? wp_unslash( $_POST['wpcn_recaptcha'] ) : '' );

		// phpcs:enable

		if (
			'' === trim( $name ) ||
			'' === trim( $email ) ||
			'' === trim( $subject ) ||
			'' === trim( $message )
		) {
			$this->error( __( 'You must fill out all fields.', 'wpcn-contact' ) );
			return false;
		}

		return compact( 'name', 'email', 'subject', 'message', 'recaptcha' );
	}

	/**
	 * Checks recaptcha (v3).
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param string $recaptcha_token The token from the frontend.
	 * @param string $ip              The IP address.
	 * @return bool
	 */
	public function check_recaptcha( $recaptcha_token, $ip ) {

		$secret_key = defined( 'WPCONSTR_RECAPTCHA_SECRET_KEY' ) ? WPCONSTR_RECAPTCHA_SECRET_KEY : '';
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

	/**
	 * Gets the ip adress.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return string|false The ip address or false if not found.
	 */
	public function get_ip() {
		$ip = false;
		if ( ! empty( $_SERVER['REMOTE_ADDR'] ) && \is_string( $_SERVER['REMOTE_ADDR'] ) ) {
			// Sanitizes the IP address.
			$the_ip = \sanitize_text_field( \wp_unslash( $_SERVER['REMOTE_ADDR'] ) );
			// Validates it’s a proper IP.
			if ( \filter_var( $ip_address, FILTER_VALIDATE_IP ) !== false ) {
				$ip = $the_ip;
			}
		}
		return $ip;
	}
}
