<?php
/**
 * Shortcode handler for WPConstructor Contact.
 *
 * This file contains the logic for rendering the contact form shortcode and enqueuing necessary assets.
 *
 * @package WPConstructor\Contact
 * @author WPConstructor
 * @license GPL-3.0-or-later
 * @version 1.0.0
 * @since 1.0.0
 */

namespace WPConstructor\Contact;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}

$wpcn_contact_using_google_recaptcha = false;
$wpcn_contact_css_done               = false;

/**
 * Adds and handles the `wpcn_contact` shortcode.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array $atts The attributes.
 * @return string The content to be displayed.
 */
function shortcode( $atts ) {

	if ( ! \wp_script_is( 'wpcn-contact', 'enqueued' ) ) {
		\add_action( 'wp_enqueue_scripts', __NAMESPACE__ . '\\enqueue_frontend' );
	}

	$atts = \shortcode_atts(
		array(
			'name'      => 'Your Name',
			'email'     => 'Your Email',
			'subject'   => 'Subject',
			'message'   => 'Your Message',
			'css'       => '',
			'recaptcha' => '',
		),
		$atts,
		'wpcn_contact'
	);

	if ( ! empty( $atts['recaptcha'] ) ) {
		global $wpcn_contact_using_google_recaptcha;
		$wpcn_contact_using_google_recaptcha = true;
	}

	ob_start();

	global $wpcn_contact_css_done;
	if ( ! $wpcn_contact_css_done ) {
		?><style>
			.wpcn-contact-form {
				display: flex;
				flex-wrap: wrap;
				gap: 50px;
			}

			.wpcn-contact-left,
			.wpcn-contact-right {
				flex: 0 0 calc(50% - 50px);
			}
			.wpcn-contact-form input{
				width:100%;
				max-width: 300px;
				padding:4px;
				font-size:15px;
			}
			.wpcn-contact-form textarea{
				width:100%;
				height:200px;
				padding:4px;
				border-radius:5px;
				font-size:15px;
			}
		</style>
		<?php
		$wpcn_contact_css_done = true;
	}

	if ( ! empty( $atts['css'] ) ) :
		?>
	<style><?php echo \wp_strip_all_tags( $atts['css'] ); // phpcs:ignore ?></style>
	<?php endif; ?>
	<form method="post" class="wpcn-contact-form" id="wpcn-contact-form" action="?action=wpcn_contact_send">
		<?php if ( ! empty( $atts['name'] ) || ! empty( $atts['email'] ) || ! empty( $atts['subject'] ) ) : ?>
		<div class="wpcn-contact-left">
		<?php endif; ?>
		<?php if ( ! empty( $atts['name'] ) ) : ?>
			<p>
				<label>
					<?php echo \esc_html( $atts['name'] ); ?>
					<br>
					<input
						type="text"
						name="wpcn_name"
						required
					>
				</label>
			</p>
		<?php endif; ?>

		<?php if ( ! empty( $atts['email'] ) ) : ?>
			<p>
				<label>
					<?php echo \esc_html( $atts['email'] ); ?>
					<br>
					<input
						type="email"
						name="wpcn_email"
						required
					>
				</label>
			</p>
		<?php endif; ?>

		<?php if ( ! empty( $atts['subject'] ) ) : ?>
			<p>
				<label>
					<?php echo \esc_html( $atts['subject'] ); ?>
					<br>
					<input
						type="text"
						name="wpcn_subject"
					>
				</label>
			</p>
		<?php endif; ?>
		
		<?php if ( ! empty( $atts['name'] ) || ! empty( $atts['email'] ) || ! empty( $atts['subject'] ) ) : ?>
		</div>
		<?php endif; ?>

		<div class="wpcn-contact-right">
			<p>
				<label>
					<?php echo \esc_html( $atts['message'] ); ?>
					<br>
					<textarea
						name="wpcn_message"
						rows="6"
						required
					></textarea>
				</label>
			</p>
			<p>
				<button type="submit">
					Send
				</button>
			</p>

		</div>

		<?php if ( ! empty( $atts['recaptcha'] ) ) : ?>
			<div
				class="g-recaptcha"
				data-sitekey="<?php echo \esc_attr( $atts['recaptcha'] ); ?>"
			></div>
		<?php endif; ?>
		<?php \wp_nonce_field( 'wpcn_contact_send', 'wpcn_nonce' ); ?>
	</form>

	<?php

	return ob_get_clean();
}
\add_shortcode( 'wpcn_contact', __NAMESPACE__ . '\\shortcode' );

/**
 * Enqueue the WPConstructor Contact JavaScript on frontend pages with the shortcode active.
 *
 * This function is triggered when the shortcode is rendered to ensure assets are loaded.
 *
 * @since 1.0.0
 *
 * @return void
 */
function enqueue_frontend() {
	// Only load on the frontend, not admin.
	if ( ! \is_admin() ) {
		\wp_enqueue_script(
			'wpcn-contact', // handle.
			get_enqueue_url( 'assets/js/wpcn-contact.js' ),
			array(), // dependencies.
			WPCN_CONTACT_PLUGIN_VERSION,
			true // load in footer.
		);

		\wp_enqueue_style(
			'wpcn-contact', // handle.
			get_enqueue_url( 'assets/wpconstructor/text-rotator/css/text-rotator.css' ),
			array(),
			WPCN_CONTACT_PLUGIN_VERSION
		);
		wp_localize_script(
			'wpcn-contact',
			'wpcnContact',
			array(
				'ajaxurl' => admin_url( 'admin-ajax.php' ),
				'nonce'   => wp_create_nonce( 'wpcn_contact_nonce' ),
			)
		);
		global $wpcn_contact_using_google_recaptcha;
		if ( $wpcn_contact_using_google_recaptcha ) {
			\wp_enqueue_script( 'google-recaptcha', 'https://www.google.com/recaptcha/api.js', array(), '1.0.0', true );
		}
	}
}

/**
 * Returns the correct enqueue URL for a given asset file.
 *
 * Automatically switches between normal and minified versions of
 * JavaScript and CSS files depending on availability and debug mode.
 *
 * Logic:
 * - If SCRIPT_DEBUG is enabled and the non-minified file exists,
 *   the original file is returned.
 * - If a `.min.js` or `.min.css` version exists, it will be used.
 * - Otherwise, the original file is returned as a fallback.
 *
 * Example:
 * - style.css → style.min.css (if available)
 * - script.js → script.min.js (if available)
 *
 * @param string $non_min_file_path Relative path to the asset file inside the plugin directory (non min).
 *
 * @return string Full URL to the selected asset file.
 *
 * @since 1.0.0
 */
function get_enqueue_url( $non_min_file_path ) {

	$min_file_path = $non_min_file_path;

	// Detect file type and build .min version.
	if ( substr( $non_min_file_path, -3 ) === '.js' ) {
		$min_file_path = substr( $non_min_file_path, 0, -3 ) . '.min.js';
	} elseif ( substr( $non_min_file_path, -4 ) === '.css' ) {
		$min_file_path = substr( $non_min_file_path, 0, -4 ) . '.min.css';
	}

	$base_path = WPCN_CONTACT_DIR;
	$base_url  = WPCN_CONTACT_URL;

	$non_min_exists = file_exists( $base_path . $non_min_file_path );
	$min_exists     = file_exists( $base_path . $min_file_path );

	// Use non-min in debug mode if available.
	if ( defined( 'SCRIPT_DEBUG' ) && SCRIPT_DEBUG && $non_min_exists ) {
		return $base_url . $non_min_file_path;
	}

	// Use minified version if available.
	if ( $min_exists ) {
		return $base_url . $min_file_path;
	}

	// fallback.
	return $base_url . $non_min_file_path;
}