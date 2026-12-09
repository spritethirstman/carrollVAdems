<?php

if (!defined('ABSPATH')) {
  exit;
}

add_action('rest_api_init', 'ccvadems_register_member_routes');


function ccvadems_register_member_routes()
{
  register_rest_route('demsadmin/v1', '/members', [[
    'methods' => 'GET',
    'callback' => 'ccvadems_get_members',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ], [
    'methods' => 'POST',
    'callback' => 'ccvadems_add_member',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ], [
    'methods' => 'PUT',
    'callback' => 'ccvadems_edit_member',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ], [
    'methods' => 'DELETE',
    'callback' => 'ccvadems_delete_member',
    'permission_callback' => function () {
      return current_user_can('manage_options');
    }
  ]]);
}

function ccvadems_get_members()
{
  global $wpdb;

  $table_name = $wpdb->prefix . 'demsadmin_a7f3_members';

  $members = $wpdb->get_results(
    "SELECT * FROM $table_name ORDER BY lname, fname",
    ARRAY_A
  );

  if ($wpdb->last_error) {
    return new WP_Error(
      'database_error',
      $wpdb->last_error,
      ['status' => 500]
    );
  }

  foreach ($members as &$member) {
    $member['officer'] = (int) $member['officer'];
  }

  unset($member);

  return rest_ensure_response($members);
}
function ccvadems_add_member($request)
{
  global $wpdb;
  $data = $request->get_json_params();
  $table_name = $wpdb->prefix . 'demsadmin_a7f3_members';

  $members = $wpdb->insert(
    "$table_name",
    [
      'fname' => sanitize_text_field($data['fname']),
      'lname' => sanitize_text_field($data['lname']),
      'street' => sanitize_text_field($data['street']),
      'city' => sanitize_text_field($data['city']),
      'zip' => sanitize_text_field($data['zip']),
      'phone' => sanitize_text_field($data['phone']),
      'email' => sanitize_email($data['email']),
    ]
  );

  if ($wpdb->last_error) {
    return new WP_Error(
      'database_error',
      $wpdb->last_error,
      ['status' => 500]
    );
  }

  return rest_ensure_response($members);
}
function ccvadems_edit_member($request)
{
  global $wpdb;
  $data = $request->get_json_params();
  $table_name = $wpdb->prefix . 'demsadmin_a7f3_members';
  $member =     [
    'fname' => sanitize_text_field($data['fname']),
    'lname' => sanitize_text_field($data['lname']),
    'street' => sanitize_text_field($data['street']),
    'city' => sanitize_text_field($data['city']),
    'zip' => sanitize_text_field($data['zip']),
    'phone' => sanitize_text_field($data['phone']),
    'email' => sanitize_email($data['email']),
    'officer' => rest_sanitize_boolean($data['officer']),
    'otitle' => sanitize_text_field($data['otitle']),

  ];
  $where = ['memberid' => sanitize_text_field($data['memberid'])];

  $members = $wpdb->update(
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

  return rest_ensure_response($members);
}
function ccvadems_delete_member($request)
{
  global $wpdb;
  $data = $request->get_json_params();
  $table_name = $wpdb->prefix . 'demsadmin_a7f3_members';
  $memberid =     ['memberid' => $data['memberid']];

  $members = $wpdb->delete(
    "$table_name",
    $memberid
  );

  if ($wpdb->last_error) {
    return new WP_Error(
      'database_error',
      $wpdb->last_error,
      ['status' => 500]
    );
  }

  return rest_ensure_response($members);
}
