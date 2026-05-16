<?php
/**
 * WPConstructor Settings bootstrap file.
 *
 * This file handles the bootstrapping of WPConstructor Settings.
 *
 * @package    WPConSettings
 * @version    1.0.0
 * @since      1.0.0
 * @copyright  © 2024 by WPConstructor
 * @license    GPL-3.0+ http://www.gnu.org/licenses/gpl-3.0.txt
 *
 * This file is part of WPConstructor Settings.
 *
 * WPConstructor Settings is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * WPConstructor Settings is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with WPConstructor Settings. If not, see <https://www.gnu.org/licenses/>.
 */

namespace WPConSettings;

require 'set-defaults.php';

// Only run this code in the WordPress admin area.
if ( is_admin() ) {
	// Hook into the 'current_screen' action to determine if we are on the settings page.
	add_action(
		'current_screen',
		function () use ( $wpcon_setting_settings ) {
			$current_screen = '';
			// Get the current admin screen object and its ID.
			if ( get_current_screen() ) {
				$current_screen = get_current_screen()->id;
			}
			if ( ! $current_screen ) {
				return;
			}
			// Create proper underscore and dash prefixes for settings keys and slugs.
			$prefix            = $wpcon_setting_settings['prefix'];
			$prefix            = trim( $prefix, '_' );
			$prefix            = trim( $prefix, '-' );
			$prefix_underscore = str_replace( '-', '_', $prefix ) . '_';
			$prefix_dash       = str_replace( '_', '-', $prefix ) . '-';

			$is_page   = false;
			$page_type = 'settings';
			// Determine the type of settings page (main or submenu).
			if ( isset( $wpcon_setting_settings['page']['type'] ) && ! empty( $wpcon_setting_settings['page']['type'] ) ) {
				$page_type = $wpcon_setting_settings['page']['type'];
			}
			$menu_slug = 'settings';
			// Get the menu slug if set.
			if ( isset( $wpcon_setting_settings['page']['slug'] ) && ! empty( $wpcon_setting_settings['page']['slug'] ) ) {
				$page_slug = $wpcon_setting_settings['page']['slug'];
			}
			$parent_slug = false;
			// Get the parent slug for submenu pages.
			if ( isset( $wpcon_setting_settings['page']['parent_slug'] ) && ! empty( $wpcon_setting_settings['page']['parent_slug'] ) ) {
				$parent_slug = $wpcon_setting_settings['page']['parent_slug'];
			}
			// If no parent slug is set but type is submenu, fallback to main settings.
			if ( false === $parent_slug && 'submenu' === $page_type ) {
				$page_type = 'settings';
			}
			$menu_slug = $prefix_underscore . $menu_slug;

			if ( 'submenu' === $page_type ) {
				global $menu;
				$title = false;

				// Check top-level menu items to find the parent menu title.
				foreach ( $menu as $menu_item ) {
					if ( isset( $menu_item[2] ) && $menu_item[2] === $parent_slug ) {
						$title = $menu_item[0];
					}
				}
				// Sanitize the title to create a slug.
				$title_slug = sanitize_title( $title );

			}
			// Determine if we are on the correct settings page based on screen ID.
			switch ( $page_type ) {
				case 'submenu':
					if ( $current_screen === $title_slug . '_page_' . $menu_slug ) {
						$is_page = true;
					}
					if ( $current_screen === $parent_slug . '_page_' . $menu_slug ) {
						$is_page = true;
					}
					break;
			}
			// If we are on the correct settings page, load the settings and enqueue scripts.
			if ( $is_page ) {
				require_once __DIR__ . '/wpcon-settings.php';
				add_action( 'admin_enqueue_scripts', 'WPConSettings\\enqueue_settings' );
			}
		}
	);
}

// Register settings, sections, and fields on admin_init.
add_action(
	'admin_init',
	function () use ( $wpcon_setting_settings ) {
		// Create proper underscore and dash prefixes for settings keys and slugs.
		$prefix            = $wpcon_setting_settings['prefix'];
		$prefix            = trim( $prefix, '_' );
		$prefix            = trim( $prefix, '-' );
		$prefix_underscore = str_replace( '-', '_', $prefix ) . '_';
		$prefix_dash       = str_replace( '_', '-', $prefix ) . '-';
		// Loop through all tabs defined in settings.
		foreach ( $wpcon_setting_settings['tabs'] as $tab_data ) {
			if ( ! isset( $tab_data['sections'] ) ) {
				continue;
			}
			// Loop through all sections in each tab.
			foreach ( $tab_data['sections'] as $section_id => $section_data ) {
				// Add a settings section for each section in the tab.
				add_settings_section(
					$prefix_underscore . $section_id,
					'',
					function () use ( $section_id ) {
						section_callback( $section_id );
					},
					$prefix_underscore . $wpcon_setting_settings['page']['slug']
				);
				// Only register settings if 'no_save_settings' is not set or false.
				if ( ! isset( $section_data['no_save_settings'] ) || ( isset( $section_data['no_save_settings'] ) && false === $section_data['no_save_settings'] ) ) {
					register_setting(
						$prefix_underscore . 'settings',
						$prefix_underscore . $section_id,
						array(
							'type'    => 'array',
							'default' => array(),
						)
					);
					$counter = -1;
					if ( ! isset( $section_data['fields'] ) ) {
						continue;
					}
					// Add each field in the section as a settings field.
					foreach ( $section_data['fields'] as $field_data ) {
						++$counter;
						add_settings_field(
							$prefix_underscore . $section_id . '-field-' . $counter,
							$field_data['title'],
							function () use ( $section_id, $counter ) {
								render_field( $section_id, $counter );
							},
							$prefix_underscore . $wpcon_setting_settings['page']['slug'],
							$prefix_underscore . $section_id
						);

					}
				}
			}
		}
	}
);

// Add the settings page or submenu to the admin menu.
add_action(
	'admin_menu',
	function () use ( $wpcon_setting_settings ) {
		// Create proper underscore and dash prefixes for settings keys and slugs.
		$prefix            = $wpcon_setting_settings['prefix'];
		$prefix            = trim( $prefix, '_' );
		$prefix            = trim( $prefix, '-' );
		$prefix_underscore = str_replace( '-', '_', $prefix ) . '_';
		// If the settings page is a submenu, add it as a submenu page.
		if ( 'submenu' === $wpcon_setting_settings['page']['type'] ) {
			add_submenu_page(
				$wpcon_setting_settings['page']['parent_slug'],
				$wpcon_setting_settings['page']['title'],
				$wpcon_setting_settings['page']['menu_title'],
				'manage_options',
				$prefix_underscore . $wpcon_setting_settings['page']['slug'],
				__NAMESPACE__ . '\\render_settings_page'
			);
		} else {
			// Otherwise, add it as a top-level options page.
			add_options_page(
				$wpcon_setting_settings['page']['title'],
				$wpcon_setting_settings['page']['menu_title'],
				'manage_options',
				$prefix_underscore . $wpcon_setting_settings['page']['slug'],
				__NAMESPACE__ . '\\render_settings_page'
			);
		}
	},
	100
);
