<?php
/** 
 * WPConstructor Get Lastest PHP file.
 *
 * This file gets the lastest files.  
 *
 * @package    WPConLatestFiles
 *
 * @copyright  (c) 2024 by WPConstructor
 * @license    GPL-3.0-or-later
 * @version    1.0.0 
 * @since      1.0.0 
 */

/**
 * This is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This file is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this file. If not, see <https://www.gnu.org/licenses/>.
 */
if ( ! ( php_sapi_name() === 'cli' || defined( 'STDIN' ) ) ) {
	echo "This script must run from the command line.\n";
	exit();
}

$version = '0.2.0';

// Get the command-line arguments.
$args = $argv;

// Remove the script name from the arguments.
array_shift( $args );

// Check if there are arguments.
if ( count( $args ) > 0 ) {
	$include = str_replace( '\\', '/', $args[0] );

	$exclude = false;
	$update  = false;
	if ( isset( $args[1] ) && '--update' === $args[1] ) {
		$update = true;
	} elseif ( isset( $args[1] ) ) {
		$exclude = $args[1];
	}
	if ( isset( $args[2] ) && '--update' === $args[2] ) {
		$update = true;
	}

	$full_path = __DIR__;
	$full_path = str_replace( '\\', '/', $full_path );

	$plugin_root_directory = 'wp-content/plugins/';

	// Find the position of the plugins directory in the path.
	$plugins_pos = strpos( $full_path, $plugin_root_directory );

	if ( false !== $plugins_pos ) {
		// Extract and return the base path.
		$plugin_path = substr( $full_path, 0, $plugins_pos + strlen( $plugin_root_directory ) );
	} else {
		echo "This script must be run in the plugins directory.\n";
		exit();
	}
} else {
	echo "The directory argument is missing. Please provide the directory to search for newest file version.\n";
	exit();
}
// Created with https://textkool.com/.
// phpcs:disable
?>
 __      __ __________ _________                            __                           __                  
/  \    /  \\______   \\_   ___ \   ____    ____    _______/  |_ _______  __ __   ____ _/  |_  ____ _______  
\   \/\/   / |     ___//    \  \/  /  _ \  /    \  /  ___/\   __\\_  __ \|  |  \_/ ___\\   __\/  _ \\_  __ \ 
 \        /  |    |    \     \____(  <_> )|   |  \ \___ \  |  |   |  | \/|  |  /\  \___ |  | (  <_> )|  | \/ 
  \__/\  /   |____|     \______  / \____/ |___|  //____  > |__|   |__|   |____/  \___  >|__|  \____/ |__|    
       \/                      \/              \/      \/                            \/                      
          .____              __                     __       ___________.__ .__                    
          |    |    _____  _/  |_   ____    _______/  |_     \_   _____/|__||  |    ____    ______ 
          |    |    \__  \ \   __\_/ __ \  /  ___/\   __\     |    __)  |  ||  |  _/ __ \  /  ___/ 
          |    |___  / __ \_|  |  \  ___/  \___ \  |  |       |     \   |  ||  |__\  ___/  \___ \  
          |_______ \(____  /|__|   \___  >/____  > |__|       \___  /   |__||____/ \___  >/____  > 
                  \/     \/            \/      \/                 \/                   \/      \/  
                                                                                         
Version <?php echo $version; ?>                                                                                                      
<?php
// phpcs:enable

// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped, WordPress.DateTime.RestrictedFunctions.date_date, WordPress.WP.AlternativeFunctions.file_system_operations_mkdir, WordPress.PHP.NoSilencedErrors.Discouraged, WordPress.PHP.DiscouragedPHPFunctions.system_calls_system, WordPress.WP.AlternativeFunctions.unlink_unlink
/**
 * Gets all files (including sub directories).
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $path The path to get all files.
 * @return array An array of all files in the desired path.
 */
function get_all_files( $path ) {
	$files    = array();
	$iterator = new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $path ) );

	foreach ( $iterator as $file_info ) {
		if ( $file_info->isFile() ) {
			$files[] = $file_info->getPathname();
		}
	}

	return $files;
}

$files_in_plugins_dir = get_all_files( $plugin_path );
if ( $update ) {
	$update_files = array();
	foreach ( $files_in_plugins_dir as $file ) {
		$file = str_replace( '\\', '/', $file );
		if ( false !== $exclude ) {
			if ( strpos( $file, $exclude ) !== false ) {
				continue;
			}
		}
		if ( strpos( $file, '/wpcon-latest-files-backups/' ) !== false ) {
			continue;
		}
		if ( strpos( $file, $include ) !== false ) {
			$include_pos  = strpos( $file, $include );
			$include_path = substr( $file, $include_pos );
			$base_path    = substr( $file, 0, $include_pos );
			if ( ! isset( $update_files[ $base_path ] ) ) {
				$update_files[ $base_path ] = array();
			}
		}
	}
}
$file_datas  = array();
$out_of_date = array();
foreach ( $files_in_plugins_dir as $file ) {
	$file = str_replace( '\\', '/', $file );
	if ( false !== $exclude ) {
		if ( strpos( $file, $exclude ) !== false ) {
			continue;
		}
	}
	if ( strpos( $file, '/wpcon-latest-files-backups/' ) !== false ) {
		continue;
	}
	if ( strpos( $file, $include ) !== false ) {
		$include_pos        = strpos( $file, $include );
		$include_path       = substr( $file, $include_pos );
		$base_path          = substr( $file, 0, $include_pos );
		$file_modified_time = filemtime( $file );
		$relative_path      = str_replace( $plugin_path, '', $file );
		if ( ! isset( $file_datas[ $include_path ] ) ) {
			$file_datas[ $include_path ] = array(
				$relative_path,
				$file_modified_time,
				array(),
				$include_path,
				$base_path,
			);
		} elseif ( $file_datas[ $include_path ][1] < $file_modified_time ) {
				$file_datas[ $include_path ][0] = $relative_path;
				$file_datas[ $include_path ][1] = $file_modified_time;
				$file_datas[ $include_path ][2] = array();
				$file_datas[ $include_path ][3] = $include_path;
				$file_datas[ $include_path ][4] = $base_path;
		} elseif ( $file_datas[ $include_path ][1] === $file_modified_time ) {
			$file_datas[ $include_path ][2][] = $relative_path;
		} else {
			$out_of_date[ $include_path ][] = $relative_path;
		}
	}
}
if ( $update ) {
	$missing_files_conflicts = array();
	foreach ( $update_files as $base => $update_file ) {
		foreach ( $file_datas as $file_data ) {
			$input = false;
			if ( ! isset( $update_files[ $base ][ $file_data[3] ] ) ) {
				if ( $file_data[4] === $base ) {
					continue;
				}
				$tmp      = str_replace( $file_data[3], '', $file_data[0] );
				$new_file = str_replace( $tmp, '', $base . $file_data[0] );

				if ( file_exists( $new_file ) && filemtime( $plugin_path . $file_data[0] ) === filemtime( $new_file ) ) {
					continue;
				}
				if ( ! file_exists( $new_file ) && ! isset( $missing_files_conflicts[ $plugin_path . $file_data[0] ] ) ) {
					$total_missing_locations = 0;
					$missing_files           = array();
					foreach ( $update_files as $base2 => $c ) {
						if ( strpos( $base2, $tmp ) !== false ) {
							continue;
						}
						$n_f = str_replace( $tmp, '', $base2 . $file_data[0] );
						if ( ! file_exists( $n_f ) ) {
							++$total_missing_locations;
							$missing_files[] = $n_f;
						}
					}
					$total_locations = count( $update_files );
					$missing_text    = 'is missing in ' . $total_missing_locations . ' of ' . $total_locations . ' locations.';
					if ( $total_missing_locations === $total_locations - 1 ) {
						$missing_text = 'is missing in all other locations.';
					}
					echo "\n" . 'The file "' . $plugin_path . $file_data[0] . '" ' . $missing_text . "\n\n";
					if ( $total_missing_locations < $total_locations - 1 ) {
						echo 'The missing files are:' . "\n";
						echo implode( "\n", $missing_files ) . "\n\n";
					}
					echo 'Choose an action: Copy to all locations (c), Skip these files (s), Delete in all locations (d), or exit (x):' . "\n";
					$done = false;
					while ( false === $done ) {
						$input = fgets( STDIN );
						$input = trim( strtolower( $input ) );
						if ( 'c' !== $input && 's' !== $input && 'd' !== $input && 'x' !== $input ) {
							echo 'Please give a valid input. ' . "\n";
						} else {
							$done = true;
						}
					}
					if ( 'x' === $input ) {
						echo 'Canceld: No files where updated.' . "\n";
						exit();
					}
					$missing_files_conflicts[ $plugin_path . $file_data[0] ] = $input;
					if ( 'd' === $input ) {
						foreach ( $update_files as $base2 => $update_file2 ) {
							if ( ! isset( $missing_files_conflicts[ $base2 . $file_data[3] ] ) ) {
								$missing_files_conflicts[ $base2 . $file_data[3] ] = 'd';
							}
						}
					}
				}
				foreach ( $update_files as $base2 => $update_file2 ) {
					if ( $plugin_path . $file_data[0] === $base2 . $file_data[3] ) {
						continue;
					}
					$do = false;
					if ( false === $input && ! file_exists( $base2 . $file_data[3] ) ) {
						$do = true;
					} elseif ( 'd' === $input && file_exists( $plugin_path . $file_data[0] ) ) {
						$do = true;
					}
					if ( ! isset( $update_files[ $base2 ][ $file_data[3] ] ) && true === $do ) {
						$update_files[ $base2 ][ $file_data[3] ] = $plugin_path . $file_data[0];
					}
				}
				if ( false === $input && ! isset( $update_files[ $base ][ $file_data[3] ] ) ) {
					$update_files[ $base ][ $file_data[3] ] = $plugin_path . $file_data[0];
				}
			}
		}
	}
}

if ( ! $update ) {
	$has_same   = array();
	$has_newest = array();
	foreach ( $file_datas as $file_data ) {
		$out_of_date_str = '';
		if ( isset( $out_of_date[ $file_data[3] ] ) ) {
			$out_of_date_str .= "\n" . 'Following files are out of date.' . "\n\n";
			foreach ( $out_of_date[ $file_data[3] ] as $file_out_of_date ) {
				$file_modified_time = filemtime( $plugin_path . $file_out_of_date );
				$date_file_time     = date( 'jS F Y H:i:s', $file_modified_time );
				$out_of_date_str   .= ' - ' . $file_out_of_date . " ($date_file_time)\n";
			}
		}
		if ( count( $file_data[2] ) > 0 ) {
			if ( '' === $out_of_date_str ) {
				$output = "\n\n" . 'All of the following ' . count( $file_data[2] ) + 1 . ' files share the latest modification date (' . date( 'jS F Y H:i:s', $file_data[1] ) . ' ):' . "\n\n";
			} else {
				$output = "\n\n" . 'The following ' . count( $file_data[2] ) + 1 . ' file share the latest modification date (' . date( 'jS F Y H:i:s', $file_data[1] ) . '):' . "\n\n";
			}
			$output .= ' - ' . $file_data[0] . "\n";
			foreach ( $file_data[2] as $file_out_of_date ) {
				$output .= ' - ' . $file_out_of_date . "\n";
			}
			$output .= $out_of_date_str;
		} elseif ( '' === $out_of_date_str ) {
				$output = "\n\n" . 'The following file is unique:' . "\n\n" . $file_data[0] . ' (' . date( 'jS F Y H:i:s', $file_data[1] ) . ")\n";
		} else {
			$output = "\n\n" . 'The following file has the most recent modification date:' . "\n\n - " . $file_data[0] . ' (' . date( 'jS F Y H:i:s', $file_data[1] ) . ")\n" . $out_of_date_str;
		}
		echo $output;
	}
} else {
	$do_deletes = array();
	$do_copy    = array();
	$do_skips   = array();
	foreach ( $update_files as $base => $update_file_paths ) {
		foreach ( $update_file_paths as $include_path => $source_file ) {
			$target_file = $base . $include_path;
			if ( isset( $missing_files_conflicts[ $source_file ] ) ) {
				if ( 's' === $missing_files_conflicts[ $source_file ] ) {
					if ( file_exists( $target_file ) ) {
						$do_skips[] = $target_file;
					}
					continue;
				}
				if ( 'd' === $missing_files_conflicts[ $source_file ] ) {
					if ( file_exists( $target_file ) ) {
						$do_deletes[] = $target_file;
					}
					if ( file_exists( $source_file ) ) {
						if ( ! in_array( $source_file, $do_deletes, true ) ) {
							$do_deletes[] = $source_file;
						}
					}
					continue;
				}
			}
			if ( ! isset( $do_copy[ $source_file ] ) ) {
				$do_copy[ $source_file ] = array();
			}
			if ( file_exists( $source_file ) ) {
				$do_copy[ $source_file ][] = $target_file;
			}
		}
	}
	usort(
		$do_skips,
		function ( $a, $b ) {
			return strcmp( basename( $a ), basename( $b ) );
		}
	);
	echo "\n" . 'The base path is : "' . $plugin_path . '"' . "\n\n";
	if ( count( $do_skips ) === 0 ) {
		echo 'No files will be skipped.' . "\n\n";
	} else {
		echo 'Following files will be skipped:' . "\n\n";
		foreach ( $do_skips as $do_skip ) {
			echo '"' . str_replace( $plugin_path, '', $do_skip ) . '".' . "\n";
		}
	}
	usort(
		$do_deletes,
		function ( $a, $b ) {
			return strcmp( basename( $a ), basename( $b ) );
		}
	);
	$total_deleted = 0;
	if ( count( $do_deletes ) === 0 ) {
		echo 'No files will be deleted.' . "\n\n";
	} else {
		echo 'Following files will be deleted:' . "\n\n";
		foreach ( $do_deletes as $do_delete ) {
			++$total_deleted;
			echo '"' . str_replace( $plugin_path, '', $do_delete ) . '".' . "\n";
		}
	}
	uksort(
		$do_copy,
		function ( $a, $b ) {
			return strcmp( basename( $a ), basename( $b ) );
		}
	);
	$total_overwrite = 0;
	if ( count( $do_copy ) === 0 ) {
		echo "\n" . 'No files will be updated.' . "\n\n";
	} else {
		echo "\n" . 'Following files will be copied:' . "\n";
		foreach ( $do_copy as $source_file => $target_files ) {
			$file_mod_date_1 = date( 'jS F Y H:i:s', filemtime( $source_file ) );
			echo "\n" . 'Source: "' . str_replace( $plugin_path, '', $source_file ) . '" (' . $file_mod_date_1 . ')' . "\n\n";
			foreach ( $target_files as $target_file ) {
				if ( ! file_exists( $target_file ) ) {
					$file_mod_date_2 = 'New';
				} else {
					$file_mod_date_2 = date( 'jS F Y H:i:s', filemtime( $target_file ) );
					++$total_overwrite;
				}
				echo '"' . str_replace( $plugin_path, '', $target_file ) . '" (' . $file_mod_date_2 . ')' . "\n";
			}
		}
	}
	$promt_backup = false;
	if ( $total_overwrite > 0 && $total_deleted > 0 ) {
		echo "\n" . 'Do you want to create backups for deleted (' . $total_deleted . ') and overwritten (' . $total_overwrite . ') files? Yes (y), No (n) or exit (x):' . "\n";
		$promt_backup = true;
	} elseif ( $total_overwrite > 0 && 0 === $total_deleted ) {
		echo "\n" . 'Do you want to create backups for overwritten (' . $total_overwrite . ') files? Yes (y), No (n) or exit (x):' . "\n";
		$promt_backup = true;
	} elseif ( 0 === $total_overwrite && $total_deleted > 0 ) {
		echo "\n" . 'Do you want to create backups for deleted (' . $total_deleted . ') files? Yes (y), No (n) or exit (x):' . "\n";
		$promt_backup = true;
	}
	if ( $promt_backup ) {
		$done = false;
		while ( false === $done ) {
			$input = fgets( STDIN );
			$input = trim( strtolower( $input ) );
			if ( 'n' !== $input && 'y' !== $input && 'x' !== $input ) {
				echo 'Please give a valid input. ' . "\n";
			} else {
				$done = true;
			}
		}
		if ( 'x' === $input ) {
			echo 'Canceld: No files where updated.' . "\n";
			exit();
		}
		// Make backups.
		if ( 'y' === $input ) {
			$current_timestamp = time();
			foreach ( $do_deletes as $do_delete ) {
				$src           = $do_delete;
				$relative_path = str_replace( $plugin_path, '', $do_delete );
				$dst           = $plugin_path . 'wpcon-latest-files-backups/' . date( 'Y-m-d-H-i-s', $current_timestamp ) . '/' . $relative_path;
				if ( ! copy_file_with_dirs( $src, $dst ) ) {
					echo 'Canceld update: There was an error while creating backup!' . "\n";
					exit();
				}
			}
		}
	}
	// Do update: Copy files.
	$success_copied = 0;
	foreach ( $do_copy as $source_file => $target_files ) {
		foreach ( $target_files as $target_file ) {
			if ( copy_file_with_dirs( $source_file, $target_file ) ) {
				++$success_copied;
			}
		}
	}
	// Do update: Delete files.
	// @todo remove empty directories.
	$success_deleted = 0;
	foreach ( $do_deletes as $do_delete ) {
		if ( ! unlink( $do_delete ) ) {
			echo "Failed to delete $do_delete\n";
		} else {
			++$success_deleted;
		}
	}
	echo 'Copied ' . $success_copied . ' files.' . "\n";
	echo 'Deleted ' . $success_deleted . ' files.' . "\n";
}

/**
 * Copies files and creates sub dirs if not exist.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $src The src folder.
 * @param string $dst The dst folder.
 */
function copy_file_with_dirs( $src, $dst ) {
	@mkdir( dirname( $dst ), 0755, true );
	if ( ! copy( $src, $dst ) ) {
		echo "Failed to copy $src to $dst\n";
		return false;
	}
	return true;
}
