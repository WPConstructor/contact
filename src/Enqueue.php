<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Frontend asset loader for WPConstructor Contact.
 *
 * Handles enqueuing of frontend scripts and styles, including
 * AJAX localization and optional Google reCAPTCHA loading.
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * Enqueue class.
 *
 * Handles the registration and enqueuing of frontend assets.
 */
class Enqueue {

	/**
	 * Whether Google reCAPTCHA is required.
	 *
	 * @var bool
	 */
	private bool $using_google_recaptcha = false;

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->init();
	}

	/**
	 * Register enqueue hook.
	 *
	 * @return void
	 */
	public function init(): void {

		add_action(
			'wp_enqueue_scripts',
			array( $this, 'enqueue_frontend' )
		);
	}

	/**
	 * Frontend enqueue callback.
	 *
	 * @return void
	 */
	public function enqueue_frontend(): void {

		if ( is_admin() ) {
			return;
		}

		wp_enqueue_script(
			'wpcn-contact',
			$this->get_enqueue_url( 'assets/js/wpcn-contact.js' ),
			array(),
			WPCN_CONTACT_PLUGIN_VERSION,
			true
		);

		wp_localize_script(
			'wpcn-contact',
			'wpcnContact',
			array(
				'ajaxurl'              => admin_url( 'admin-ajax.php' ),
				'nonce'                => wp_create_nonce( 'wpcn_contact_send' ),
				'siteKey'              => Grecaptcha::get_key( 'site' ),
				'pleaseFillOutTheForm' => __( 'Please fill out the form (all fields are required).', 'wpcn-contact' ),
				'clickTheSendButton'   => __( 'Ready to submit? Click the send button.', 'wpcn-contact' ),
				'anErrorOccured'       => __( 'An error occurred.', 'wpcn-contact' ),
				'sendingMessage'       => __( 'Sending message...', 'wpcn-contact' ),
			)
		);

		if ( Grecaptcha::is_set() ) {
			wp_enqueue_script(
				'google-recaptcha',
				'https://www.google.com/recaptcha/api.js?render=' . Grecaptcha::get_key( 'site' ),
				array(),
				'1.0.0',
				true
			);
		}
	}

	/**
	 * Get enqueue URL with automatic minified fallback.
	 *
	 * @param string $non_min_file_path File path.
	 * @return string
	 */
	private function get_enqueue_url( string $non_min_file_path ): string {

		$min_file_path = $non_min_file_path;

		if ( substr( $non_min_file_path, -3 ) === '.js' ) {
			$min_file_path = substr( $non_min_file_path, 0, -3 ) . '.min.js';
		} elseif ( substr( $non_min_file_path, -4 ) === '.css' ) {
			$min_file_path = substr( $non_min_file_path, 0, -4 ) . '.min.css';
		}

		$non_min_exists = file_exists( WPCN_CONTACT_DIR . $non_min_file_path );
		$min_exists     = file_exists( WPCN_CONTACT_DIR . $min_file_path );

		if ( defined( 'SCRIPT_DEBUG' ) && SCRIPT_DEBUG && $non_min_exists ) {
			return WPCN_CONTACT_URL . $non_min_file_path;
		}

		if ( $min_exists ) {
			return WPCN_CONTACT_URL . $min_file_path;
		}

		return WPCN_CONTACT_URL . $non_min_file_path;
	}
}
