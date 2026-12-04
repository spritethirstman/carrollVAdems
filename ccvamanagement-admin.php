<?php

/**
 * Plugin Name: CCVA Dems Admin
 * Description: Membership, inventory, and request management.
 * Version: 0.1.0
 */

if (!defined('ABSPATH')) {
  exit;
}

add_action('admin_menu', 'ccvadems_register_menu');
add_action('admin_enqueue_scripts', 'ccvadems_load_assets');
add_filter('script_loader_tag', 'ccvadems_script_module', 10, 3);

function ccvadems_register_menu()
{
  add_menu_page(
    'CCVA Dems Administration',
    'CCVA Dems',
    'manage_options',
    'ccvadems-admin',
    'ccvadems_render_page',
    'dashicons-groups',
    25
  );
}

function ccvadems_render_page()
{
  echo '<div class="wrap">';
  echo '<div id="root"></div>';
  echo '</div>';
}

function ccvadems_load_assets($hook)
{

  if ($hook !== 'toplevel_page_ccvadems-admin') {
    return;
  }

  $manifest_path = plugin_dir_path(__FILE__) . 'dist/.vite/manifest.json';
  $dist_url = plugin_dir_url(__FILE__) . 'dist/';

  if (!file_exists($manifest_path)) {
    return;
  }

  $manifest = json_decode(
    file_get_contents($manifest_path),
    true
  );

  $entry = $manifest['index.html'] ?? null;

  if (!$entry) {
    return;
  }

  wp_enqueue_script(
    'ccvadems-react',
    $dist_url . $entry['file'],
    [],
    null,
    true
  );

  foreach ($entry['css'] ?? [] as $index => $css) {
    wp_enqueue_style(
      'ccvadems-css-' . $index,
      $dist_url . $css,
      [],
      null
    );
  }
}

function ccvadems_script_module($tag, $handle, $src)
{

  if ($handle !== 'ccvadems-react') {
    return $tag;
  }

  return '<script type="module" src="' . esc_url($src) . '"></script>';
}
