<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Google reCAPTCHA v3 verification utility.
 *
 * Handles the server-side validation of reCAPTCHA tokens with Google's API.
 *
 * @package WPConstructor\Contact
 * @since 1.0.0
 */

namespace WPConstructor\Contact;

/**
 * Class Grecaptcha
 *
 * Provides methods to verify Google reCAPTCHA tokens.
 */
class Grecaptcha {

	/**
	 * Check if reCAPTCHA keys are configured.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return bool True if both secret key and site key are defined, false otherwise.
	 */
	public static function is_set(): bool {
		if ( self::get_key( 'secret' ) && self::get_key( 'site' ) ) {
			return true;
		} else {
			return false;
		}
	}

	/**
	 * Retrieve the reCAPTCHA secret or site key.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param string $type The type of key to retrieve ('secret' or 'site'). Defaults to 'secret'.
	 * @return string|false The requested key if defined, or false if not set.
	 */
	public static function get_key( string $type = 'secret' ): string {
		if ( 'secret' === $type ) {
			$secret_key = defined( 'WPCONSTR_RECAPTCHA_SECRET_KEY' ) ? WPCONSTR_RECAPTCHA_SECRET_KEY : false;
			return $secret_key;
		}
		$site_key = defined( 'WPCONSTR_RECAPTCHA_SITE_KEY' ) ? WPCONSTR_RECAPTCHA_SITE_KEY : false;
		return $site_key;
	}

	/**
	 * Verifies the reCAPTCHA token with Google API.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param string $recaptcha_token The token received from the frontend.
	 * @param string $ip              The client's IP address. 'get' (default) to get it from the UserIP Class.
	 * @return bool True if verification is successful and score is above threshold, false otherwise.
	 */
	public static function check_recaptcha( string $recaptcha_token, string $ip = 'get' ): bool {

		if ( 'get' === $ip ) {
			$ip = UserIP::get();
		}

		$secret_key = self::get_key();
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
