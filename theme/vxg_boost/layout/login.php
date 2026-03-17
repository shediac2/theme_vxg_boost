<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Vxg Boost.
 *
 * @package    theme_vxg_boost
 * @copyright  Veloxnet
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();
$bodyattributes = $OUTPUT->body_attributes(['dark-mode']);
global $SESSION, $PAGE, $USER;
$PAGE->requires->jquery();
if (isset($USER->id) && !empty($USER->id)) {
    redirect(new moodle_url('/my/index.php'));
}
$languagedata = new \core\output\language_menu($PAGE);
if ($CFG->rememberusername == 0) {
    $cookieshelpicon = new help_icon('cookiesenabledonlysession', 'core');
} else {
    $cookieshelpicon = new help_icon('cookiesenabled', 'core');
}
$instructions = $CFG->auth_instructions;
if (is_enabled_auth('none')) {
    $instructions = get_string('loginstepsnone');
} else if ($CFG->registerauth == 'email' && empty($this->instructions)) {
    $instructions = get_string('loginsteps', 'core', 'signup.php');
}
$recaptcha = false;
if (login_captcha_enabled()) {
    require_once($CFG->libdir . '/recaptchalib_v2.php');
    $recaptcha = recaptcha_get_challenge_html(RECAPTCHA_API_URL, $CFG->recaptchapublickey);
}
$message_output ='';
if(isset($SESSION->notifications)) {
    $lastkey = array_key_last($SESSION->notifications);
    $message_output = $SESSION->notifications[$lastkey]->message;
}

$canloginbyemail = !empty($CFG->authloginviaemail);
$authsequence = get_enabled_auth_plugins();
$templatecontext = [
    'sitename' => format_string($SITE->shortname, true, ['context' => context_course::instance(SITEID), "escape" => false]),
    'output' => $OUTPUT,
    'bodyattributes' => $bodyattributes,
    'languagemenu' => $languagedata->export_for_action_menu($OUTPUT),
    'cansignup' => $CFG->registerauth == 'email' || !empty($CFG->registerauth),
'cookieshelpicon' => $cookieshelpicon,
'autofocusform' => !empty($CFG->loginpageautofocus),
'forgotpasswordurl' => new moodle_url('/login/forgot_password.php'),
'loginurl' => new moodle_url('/login/index.php'),
'signupurl' => new moodle_url('/login/signup.php'),
'instructions' => $instructions,
'logintoken' => \core\session\manager::get_login_token(),
'identityproviders' => \auth_plugin_base::get_identity_providers($authsequence),
'recaptcha' => $recaptcha,
'togglepassword' => get_config('core', 'loginpasswordtoggle') == TOGGLE_SENSITIVE_ENABLED ||
            get_config('core', 'loginpasswordtoggle') == TOGGLE_SENSITIVE_SMALL_SCREENS_ONLY,
            'smallscreensonly' => get_config('core', 'loginpasswordtoggle') == TOGGLE_SENSITIVE_SMALL_SCREENS_ONLY,
            'message_output' => $message_output,
            'canloginbyemail'=>$canloginbyemail

];

echo $OUTPUT->main_content();
echo $OUTPUT->render_from_template('theme_vxg_boost/login', $templatecontext);
