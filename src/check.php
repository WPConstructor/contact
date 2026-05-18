<?php
/**
 * WPConstructor Contact - Check Recaptcha PHP file.
 *
 * @package   WPConstructor\Contact
 * @author    WPConstructor <https://wpconstructor.com/contact>
 * @copyright 2026 WPConstructor
 * @license   GPL-3.0-or-later (http://www.gnu.org/licenses/gpl-3.0.txt)
 * @version   1.0.0
 * @since     1.0.0
 */

namespace WPConstructor\Contact;

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Function to check the request.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array $request The request vars.
 * @return void
 */
function get_request() {
    // phpcs:disable WordPress.Security.NonceVerification.Missing
	
    // Sanitize and extract form fields.
	$name      = sanitize_text_field( isset( $_POST['wpcn_name'] ) ? wp_unslash( $_POST['wpcn_name'] ) : '' );
	$email     = sanitize_email( isset( $_POST['wpcn_email'] ) ? wp_unslash( $_POST['wpcn_email'] ) : '' );
	$subject   = sanitize_text_field( isset( $_POST['subject'] ) ? wp_unslash( $_POST['wpcn_subject'] ) : '' );
	$message   = sanitize_textarea_field( wp_unslash( isset( $_POST['message'] ) ? $_POST['wpcn_message'] : '' ) );
	$recaptcha = sanitize_text_field( isset( $_POST['recaptcha'] ) ? wp_unslash( $_POST['recaptcha'] ) : '' );
    // phpcs:enable
	if (
		'' === trim( $name ) ||
		'' === trim( $email ) ||
		'' === trim( $subject ) ||
		'' === trim( $message )
	) {
		error( __( 'You must fill out all fields.', 'wpcn-contact' ) );
		return;
	}
}

/**
 * Checks recaptcha (v3).
 *
 * @version 1.0.0
 * @since 1.0.0
 */
function check_recaptcha() {

	$secret_key = WPCONSTR_RECAPTCHA_SECRET_KEY;
	$min_score  = 0.5;

	// Verify with Google.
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

	$result = json_decode( $response, true );

	// Validate result.
	if (
		empty( $result['success'] ) ||
		$result['score'] < $min_score ||
		'subscribe' !== $result['action']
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
function get_ip() {
	$ip = false;
	if ( ! empty( $_SERVER['REMOTE_ADDR'] ) && \is_string( $_SERVER['REMOTE_ADDR'] ) ) {

		// Sanitizes the IP address.
		$ip_address = \sanitize_text_field( \wp_unslash( $_SERVER['REMOTE_ADDR'] ) );

		// Validates it’s a proper IP.
		if ( \filter_var( $ip_address, FILTER_VALIDATE_IP ) !== false ) {
			$ip = \wp_json_encode( $ip_address );
		}
	}
	return $ip;
}

/**
 * Check cool down.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $ip_address The ip to check.
 * @return bool False if blocked, true if ok.
 */
function check_cool_down( $ip_address ) {
	$last_sent = get_transient( 'wpcon_contact_last_' . $ip_address );
	if ( $last_sent ) {
		return false;
	}
	return true;
}

/**
 * Check cool down.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $ip_address The ip to set.
 * @return void
 */
function set_cool_down( $ip_address ) {
	set_transient( 'wpcon_contact_last_' . $ip_address, time(), 5 * MINUTE_IN_SECONDS );
}
