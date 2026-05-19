<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Plugin bootstrap loader.
 *
 * Registers plugin hooks and initializes functionality.
 *
 * Minimum PHP Version: 7.4 (due to typed properties)
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * Bootstrap class (Normal).
 *
 * Initializes the plugin by registering hooks and shortcodes.
 */
class Bootstrap {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->hooks();
	}

	/**
	 * Register WordPress hooks.
	 *
	 * @return void
	 */
	private function hooks(): void {

		// AJAX handler.
		add_action(
			'wp_ajax_wpcn_contact_send',
			array( $this, 'handle_ajax' )
		);

		add_action(
			'wp_ajax_nopriv_wpcn_contact_send',
			array( $this, 'handle_ajax' )
		);

		add_action(
			'init',
			array( $this, 'init_shortcode' )
		);
	}

	/**
	 * Registers the shortcode.
	 *
	 * @return void
	 */
	public function init_shortcode(): void {
		Shortcode::instance();
	}

	/**
	 * Handle AJAX contact form submission.
	 *
	 * @return void
	 */
	public function handle_ajax(): void {
		// Add init ajax.
	}
}
