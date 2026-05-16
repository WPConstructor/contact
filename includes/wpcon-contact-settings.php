<?php
/** 
 * WPConstructor Contact Settings include file.
 *
 * This file holds the setting settings of the WPConstructor Contact
 * Plugin settings. 
 *
 * @package    WPConComments
 * @version    1.0.0 
 * @since      1.0.0 
 * @copyright  © 2024 by WPConstructor
 * @license    
 *
 * GPL-3.0+ http://www.gnu.org/licenses/gpl-3.0.txt
 *
 * This file is part of WPConstructor Contact.
 *
 * WPConstructor Contact is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * WPConstructor Contact is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with WPConstructor Contact. If not, see <https://www.gnu.org/licenses/>.
 */

$admin_email = get_option( 'admin_email' );

$wpcon_setting_settings = array(
	'prefix'            => 'wpcon_contact',
	// translators: {VERSION} is the version number eg. 1.0.0.
	'title'             => __( 'Settings of <strong>WPConstructor Contact</strong> Version {VERSION}', 'wpcon-contact' ),
	'title_margin_left' => 5,
	'style_config'      => array(
		'indent_0.5_if_input' => true,
	),
	'logo'              => array(
		'src'    => 'assets/images/wpcon-logo.png',
		'alt'    => __( 'WPConstructor Logo: Orange Globe', 'wpcon-contact' ),
		'width'  => 50,
		'height' => 50,
	),
	'page'              => array(
		'type'        => 'submenu',
		'slug'        => 'settings',
		'parent_slug' => 'wpcon_dashboard',
		'title'       => __( 'WPConstructor Contact Settings', 'wpcon-contact' ),
		'menu_title'  => __( 'Contact', 'wpcon-contact' ),
	),
	'theme'             => 'wpcon',
	'include'           => array(
		'modules' => array(
			'colors' => array(
				'config' => array(
					'reset' => __( 'Reset', 'wpcon-contact' ),
				),
			),
			'fonts',
			'reset',
		),
	),
	'tabs'              => array(
		array(
			'id'       => 'settings',
			'label'    => __( 'Settings', 'wpcon-contact' ),
			'sections' => array(
				'settings' => array(
					'title'  => __( 'Settings', 'wpcon-contact' ),
					'fields' => array(
						array(
							'title'    => __( 'Display options:', 'wpcon-contact' ),
							'settings' => array(
								array(
									'type'    => 'checkbox',
									'label'   => __( 'Show name input.', 'wpcon-contact' ),
									'value'   => 'show_name_input',
									'tooltip' => __( 'Enable this option to display the name input field on the contact form.', 'wpcon-contact' ),
									'default' => true,
								),
								array(
									'type'    => 'checkbox',
									'label'   => __( 'Show email input.', 'wpcon-contact' ),
									'value'   => 'show_email_input',
									'tooltip' => __( 'Enable this option to display the email input field on the contact form.', 'wpcon-contact' ),
									'default' => true,
								),
								array(
									'type'    => 'checkbox',
									'label'   => __( 'Show subject input.', 'wpcon-contact' ),
									'value'   => 'show_subject_input',
									'tooltip' => __( 'Enable this option to display the subject input field on the contact form.', 'wpcon-contact' ),
									'default' => true,
								),
							),
						),
						array(
							'title'    => __( 'EMail send to options:', 'wpcon-contact' ),
							'settings' => array(
								array(
									'type'    => 'radio',
									// translators: {ADMINEMAIL} is the email adress of the admin.
									'label'   => str_replace( '{ADMINEMAIL}', esc_html( $admin_email ), __( 'Send to admin email ({ADMINEMAIL})', 'wpcon-contact' ) ),
									'value'   => 'admin-email',
									'default' => true,
									'tooltip' => __( 'Select to send the email to the admin email address.', 'wpcon-contact' ),
								),
								array(
									'type'    => 'text',
									'add'     => array(
										'type'  => 'radio',
										'value' => 'custom-email',
									),
									'label'   => __( 'Send to custom email.', 'wpcon-contact' ),
									'tooltip' => __( 'Enter the email address where contact form submissions will be sent.', 'wpcon-contact' ),
									'key'     => 'the_custom_email',
								),
							),
						),
						array(
							'title'    => __( 'Recaptcha options:', 'wpcon-contact' ),
							'settings' => array(
								array(
									'type'    => 'radio',
									'label'   => __( 'Don\'t use recaptcha.', 'wpcon-contact' ),
									'value'   => 'no_recaptcha',
									'default' => true,
									'key'     => 'use_recaptcha',
								),
								array(
									'add'     => array(
										'type'  => 'radio',
										'value' => 'use_recaptcha',
										'key'   => 'use_recaptcha',
									),
									'type'    => 'text',
									'label'   => __( 'Recaptcha key', 'wpcon-contact' ),
									'tooltip' => __( 'Enter the Google recaptcha key.', 'wpcon-contact' ),
									'key'     => 'recaptcha_key',
								),
							),
						),
					),
				),
			),
		),
		array(
			'id'       => 'cleanup_reset',
			'label'    => __( 'Cleanup and Reset Settings', 'wpcon-contact' ),
			'sections' => array(
				'cleanup' => array(
					'title'  => __( 'Cleanup Settings', 'wpcon-contact' ),
					'fields' => array(
						array(
							'title'    => __( 'Clear all data upon uninstallation:', 'wpcon-contact' ),
							'settings' => array(
								array(
									'type'    => 'checkbox',
									'label'   => __( 'Ensure complete data removal on uninstallation.', 'wp-comments' ),
									'value'   => 'clear',
									'default' => true,
									'tooltip' => __( 'Here you can choose whether all data created by this plugin should be removed upon uninstall. If you choose not to clear all data upon uninstall, the settings will remain in the database. If you reinstall the plugin later, these settings will be retained.', 'wpcon-contact' ),
								),
							),
						),
					),
				),
				'reset'   => array(
					'no_save_settings' => true,
					'title'            => __( 'Reset', 'wpcon-contact' ),
					'section_html'     => array(
						array(
							'type'    => 'button',
							'label'   => __( 'Reset Settings to Default', 'wpcon-contact' ),
							'atts'    => array(
								'class'   => 'button-secondary',
								'onclick' => 'alert(\'yes\')',
							),
							'tooltip' => __( 'You can reset the settings to their default values here.', 'wpcon-contact' ),
						),
					),
				),
			),
		),
	),
);
require __DIR__ . '/../vendor/wpcon/wpcon-settings/includes/bootstrap.php';
