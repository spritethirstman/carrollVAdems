<?php

if (!defined('ABSPATH')) {
  exit;
}

add_action('rest_api_init', 'ccvadems_history_routes');


function ccvadems_history_routes()
{
  register_rest_route('demsadmin/v1', '/history', [
    'methods' => 'POST',
    'callback' => 'ccvadems_post_history',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ]);
}

function ccvadems_post_history($request)
{
  global $wpdb;
  $data = $request->get_json_params();
  $table_name = $wpdb->prefix . 'demsadmin_a7f3_requesthistory';
  $changedby = wp_get_current_user()->display_name;

  if ($data['filled'] === true) {
    $status = 'Completed';
  } elseif ($data['canceled'] === true) {
    $status = 'Canceled';
  } else {
    return new Wp_error('invalid status', 'request must be completed or canceled', ['status' => 400]);
  }


  $result = $wpdb->insert(
    "$table_name",
    [
      'requestid' => (int) $data['requestid'],
      'status' => sanitize_text_field($status),
      'changedby' => sanitize_text_field($changedby),
      'adminnotes' => sanitize_textarea_field($data['adminnotes'])
    ],
    ['%d', '%s', '%s', '%s']
  );

  if ($wpdb->last_error) {
    return new WP_Error(
      'database_error',
      $wpdb->last_error,
      ['status' => 500]
    );
  }

  return rest_ensure_response($result);
}
