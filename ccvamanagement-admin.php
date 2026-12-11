<?php

/**
 * Plugin Name: CCVA Dems Admin
 * Description: Membership, inventory, and request management.
 * Version: 0.1.0
 */

if (!defined('ABSPATH')) {
  exit;
}

require_once __DIR__ . '/includes/members.php';
require_once __DIR__ . '/includes/requests.php';

define('DEMSADMIN_DEV_MODE', true);

add_action('admin_menu', 'ccvadems_register_menu');
add_action('admin_enqueue_scripts', 'ccvadems_load_assets');

function ccvadems_register_menu()
{
  add_menu_page(
    'CCVA Dems Administration',
    'Members',
    'manage_options',
    'ccvadems-admin',
    'ccvadems_render_page',
    'dashicons-groups',
    25
  );
}

function ccvadems_is_dev_mode()
{
  return DEMSADMIN_DEV_MODE &&
    wp_parse_url(home_url(), PHP_URL_HOST) === 'ccvadems.local';
}

function ccvadems_render_page()
{
  $config = [
    'apiUrl' => rest_url('demsadmin/v1/'),
    'nonce' => wp_create_nonce('wp_rest'),
    'currentUser' => wp_get_current_user()->display_name
  ];

  wp_print_inline_script_tag(
    'window.demsAdmin = ' . wp_json_encode($config) . ';'
  );

  echo '<div class="wrap">';
  echo '<div id="root"></div>';
  echo '</div>';

  if (ccvadems_is_dev_mode()) {
?>
    <script type="module">
      import RefreshRuntime from "http://localhost:5173/@react-refresh";

      RefreshRuntime.injectIntoGlobalHook(window);

      window.$RefreshReg$ = () => {};
      window.$RefreshSig$ = () => (type) => type;

      window.__vite_plugin_react_preamble_installed__ = true;
    </script>

    <script type="module"
      src="http://localhost:5173/@vite/client">
    </script>

    <script type="module"
      src="http://localhost:5173/src/main.jsx">
    </script>
<?php
  }
}

function ccvadems_load_assets($hook)
{
  if ($hook !== 'toplevel_page_ccvadems-admin') {
    return;
  }

  if (ccvadems_is_dev_mode()) {
    return;
  }

  $manifest_path = plugin_dir_path(__FILE__) . 'dist/.vite/manifest.json';
  $dist_url = plugin_dir_url(__FILE__) . 'dist/';

  if (!file_exists($manifest_path)) {
    return;
  }

  $manifest = json_decode(file_get_contents($manifest_path), true);
  $entry = $manifest['index.html'] ?? null;

  if (!$entry) {
    return;
  }

  wp_enqueue_script_module(
    'ccvadems-react',
    $dist_url . $entry['file'],
    [],
    null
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
