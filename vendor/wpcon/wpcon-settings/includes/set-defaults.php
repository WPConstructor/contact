<?php
/**
 * WPConstructor Settings set-defaults file.
 *
 * This file sets default options for WPConstructor Settings tabs, sections, and fields.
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

// Prepare prefix variables for settings keys and slugs.
$prefix            = $wpcon_setting_settings['prefix']; // Get the prefix from settings.
$prefix            = trim( $prefix, '_' ); // Remove leading/trailing underscores.
$prefix            = trim( $prefix, '-' ); // Remove leading/trailing dashes.
$prefix_underscore = str_replace( '-', '_', $prefix ) . '_'; // e.g. 'myplugin_'.
$prefix_dash       = str_replace( '_', '-', $prefix ) . '-'; // e.g. 'myplugin-'.
$default_settings  = array(); // Will hold all default settings to be saved.

// Loop through all tabs defined in the settings array.
foreach ( $wpcon_setting_settings['tabs'] as $tab_data ) {
	if ( ! isset( $tab_data['sections'] ) ) {
		// Skip tabs with no sections defined.
		continue;
	}
	// Loop through all sections in each tab.
	foreach ( $tab_data['sections'] as $section_id => $section_data ) {
        delete_option($prefix_underscore . $section_id);
		$option_exists = get_option( $prefix_underscore . $section_id ); // Check if option already exists.
		if ( false !== $option_exists ) {
			// If option already exists, skip setting defaults for this tab.
			continue;
		}
		// Only set defaults if 'no_save_settings' is not set or is false.
		if ( ! isset( $section_data['no_save_settings'] ) || ( isset( $section_data['no_save_settings'] ) && false === $section_data['no_save_settings'] ) ) {
			if ( ! isset( $section_data['fields'] ) || ! is_array( $section_data['fields'] ) ) {
				// Skip sections with no fields.
				continue;
			}
			// Loop through each field in the section.
			foreach ( $section_data['fields'] as $field_data ) {
				if ( ! isset( $field_data['settings'] ) || ! is_array( $field_data['settings'] ) ) {
					// Skip fields with no settings array.
					continue;
				}
				// Loop through each setting for the field.
				foreach ( $field_data['settings'] as $field_settings ) {
					// Handle checkboxes and radio buttons with default values.
					if ( 'checkbox' === $field_settings['type'] || 'radio' === $field_settings['type'] ) {
						if ( isset( $field_settings['default'] ) && true === $field_settings['default'] && isset( $field_settings['value'] ) ) {
							// If no key is set, append value; otherwise, use key.
							if ( ! isset( $field_settings['key'] ) ) {
								$default_settings[ $prefix_underscore . $section_id ][] = $field_settings['value'];
							} else {
								$default_settings[ $prefix_underscore . $section_id ][ $field_settings['key'] ] = $field_settings['value'];
							}
						}
						// Handle string default values for other field types.
					} elseif ( isset( $field_settings['default'] ) && is_string( $field_settings['default'] ) ) {
						if ( ! isset( $field_settings['key'] ) ) {
							$default_settings[ $prefix_underscore . $section_id ][] = $field_settings['default'];
						} else {
							$default_settings[ $prefix_underscore . $section_id ][ $field_settings['key'] ] = $field_settings['default'];
						}
					}
					// Handle additional settings (e.g. for checkbox, option added in front).
					if ( isset( $field_settings['add'] ) && is_array( $field_settings['add'] ) ) {
						if ( isset( $field_settings['add']['default'] ) && true === $field_settings['add']['default'] && isset( $field_settings['add']['value'] ) ) {
							if ( ! isset( $field_settings['add']['key'] ) ) {
								$default_settings[ $prefix_underscore . $section_id ][] = $field_settings['add']['value'];
							} else {
								$default_settings[ $prefix_underscore . $section_id ][ $field_settings['add']['key'] ] = $field_settings['add']['value'];
							}
						}
					}
				}
			}
		}
	}
}
// Save all default settings to the database as options.
foreach ( $default_settings as $default_setting_key => $default_setting ) {
	update_option( $default_setting_key, $default_setting );
}
