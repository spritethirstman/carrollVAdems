<?php

if (!defined('ABSPATH')) {
  exit;
}

add_action('rest_api_init', 'ccvadems_request_routes');


function ccvadems_request_routes()
{
  register_rest_route('demsadmin/v1', '/requests', [[
    'methods' => 'GET',
    'callback' => 'ccvadems_get_requests',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ], [
    'methods' => 'POST',
    'callback' => 'ccvadems_add_request',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ], [
    'methods' => 'PUT',
    'callback' => 'ccvadems_edit_request',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ], [
    'methods' => 'DELETE',
    'callback' => 'ccvadems_delete_request',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ]]);
}

function ccvadems_get_requests()
{
  global $wpdb;

  $table_name = $wpdb->prefix . 'demsadmin_a7f3_requests';

  $requests = $wpdb->get_results(
    "SELECT * FROM $table_name order by createdon desc",
    ARRAY_A
  );

  if ($wpdb->last_error) {
    return new WP_Error(
      'database_error',
      $wpdb->last_error,
      ['status' => 500]
    );
  }

  foreach ($requests as &$request) {
    $request['queued'] = (bool) $request['queued'];
    $request['filled'] = (bool) $request['filled'];
    $request['canceled'] = (bool) $request['canceled'];
    $request['mailinglist'] = (bool) $request['mailinglist'];
  }

  unset($request);

  return rest_ensure_response($requests);
}
function ccvadems_add_request($request)
{
  global $wpdb;
  $data = $request->get_json_params();
  $table_name = $wpdb->prefix . 'demsadmin_a7f3_requests';

  $requests = $wpdb->insert(
    "$table_name",
    [
      'fname' => sanitize_text_field($data['fname']),
      'lname' => sanitize_text_field($data['lname']),
      'street' => sanitize_text_field($data['street']),
      'city' => sanitize_text_field($data['city']),
      'zip' => sanitize_text_field($data['zip']),
      'phone' => sanitize_text_field($data['phone']),
      'email' => sanitize_email($data['email']),
      'mailinglist' => rest_sanitize_boolean($data['mailinglist']),
      'requested' => sanitize_text_field($data['requested']),
      'hood' => sanitize_text_field($data['hood']),
      'usernotes' => sanitize_textarea_field($data['usernotes'])
    ]
  );

  if ($wpdb->last_error) {
    return new WP_Error(
      'database_error',
      $wpdb->last_error,
      ['status' => 500]
    );
  }

  return rest_ensure_response($requests);
}
function ccvadems_edit_request($request)
{
  global $wpdb;
  $data = $request->get_json_params();
  $table_name = $wpdb->prefix . 'demsadmin_a7f3_requests';
  $member =     [
    'queued' => rest_sanitize_boolean($data['queued']),
    'queuedby' => sanitize_text_field($data['queuedby']),
    'filled' => rest_sanitize_boolean($data['filled']),
    'filledby' => sanitize_text_field($data['filledby']),
    'canceled' => rest_sanitize_boolean($data['canceled']),
    'canceledby' => sanitize_text_field($data['canceledby']),
    'adminnotes' => sanitize_text_field($data['adminnotes']),
  ];
  $where = ['requestid' => sanitize_text_field($data['requestid'])];

  $requests = $wpdb->update(
    "$table_name",
    $member,
    $where
  );

  if ($wpdb->last_error) {
    return new WP_Error(
      'database_error',
      $wpdb->last_error,
      ['status' => 500]
    );
  }

  return rest_ensure_response($requests);
}
function ccvadems_delete_request($request)
{
  global $wpdb;

  $data = $request->get_json_params();
  $table_name = $wpdb->prefix . 'demsadmin_a7f3_requests';

  $requestid = filter_var(
    $data['requestid'] ?? null,
    FILTER_VALIDATE_INT,
    ['options' => ['min_range' => 1]]
  );

  if ($requestid === false) {
    return new WP_Error(
      'invalid_requestid',
      'Invalid request ID.',
      ['status' => 400]
    );
  }

  $where = ['requestid' => $requestid];

  $deletedRow = $wpdb->delete(
    $table_name,
    $where,
    ['%d']
  );
  // return rest_ensure_response([
  //   'query' => $wpdb->last_query,
  //   'result' => $deletedRow,
  //   'error' => $wpdb->last_error
  // ]);

  if ($deletedRow === false) {
    return new WP_Error(
      'database_error',
      $wpdb->last_error,
      ['status' => 500]
    );
  }

  if ($deletedRow === 0) {
    return new WP_Error(
      'request_not_found',
      'No matching request found.',
      ['status' => 404]
    );
  }

  return rest_ensure_response($deletedRow);
}
