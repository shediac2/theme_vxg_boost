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
 * A two column layout for the boost theme.
 *
 * @package   theme_boost
 * @copyright 2016 Damyon Wiese
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

require_once($CFG->libdir . '/behat/lib.php');
global $COURSE, $USER, $PAGE, $DB;
// Add block button in editing mode.
$addblockbutton = $OUTPUT->addblockbutton();
$PAGE->requires->jquery();
$iscoursepage = false;
if( $PAGE->context->contextlevel === CONTEXT_COURSE) {
    $iscoursepage = true;
} 
$extraclasses = ['expand-header'];
$supervisior = false;
$stakeholder = false;
$userid = $USER->id;
$stakeholderroleid = $DB->get_field('role', 'id', array('shortname' => 'student'));
$resultstakeholder = $DB->get_record('role_assignments', array('userid' => $userid, 'roleid' =>  $stakeholderroleid, 'contextid' => '1' ));
if ($resultstakeholder) {
    $stakeholder = true;
}
$superroleid = $DB->get_field('role', 'id', array('shortname' => 'supervisor'));
$resultsuper = $DB->get_record('role_assignments', array('userid' => $userid, 'roleid' =>  $superroleid, 'contextid' => '1' ));
if ($resultsuper) {
    $supervisior = true;
}

$ssdata = $DB->get_record('supervisor_users', array('userid' => $USER->id));
$supervisiorid = '0';
if($ssdata) {
    $supervisiorid = $ssdata->supervisiorid;
}
if($stakeholder ) {
    $sql = "SELECT id
    FROM mdl_notifications 
    WHERE `useridto` =  $USER->id
      AND `timeread` IS NULL 
      AND 
        (`subject` LIKE '%New Course Available%' 
       OR `subject` LIKE '%new message from%'
       OR `subject` LIKE '%New Resources are available%')
      ";
    } else {
        $sql = "SELECT id  
    FROM mdl_notifications 
    WHERE `useridto` = $USER->id 
      AND `timeread` IS NULL
      AND (
        `subject` LIKE '%New Course Available%' 
        OR `subject` LIKE '%has completed the course%' 
        OR `subject` LIKE '%new message from%'    
      )
";
    }
    
$ndata = $DB->get_records_sql($sql);
$notificationcount = count($ndata);

$isloggedin = isloggedin();
$userprofileimage ='';
if($isloggedin) {
    $userprofileimage = user_profile();
}
if ($supervisior) {
    $extraclasses = ['expand-header','role_supervisior'];
    $supervisior = true;
}
if ($iscoursepage ) {
    $extraclasses = ['expand-header','course_view'];
}
if ($stakeholder ) {
    $extraclasses = ['expand-header','role_stakeholder'];
}
$bodyattributes = $OUTPUT->body_attributes($extraclasses);
$blockshtml = $OUTPUT->blocks('side-pre');
$hasblocks = (strpos($blockshtml, 'data-block=') !== false || !empty($addblockbutton));

$secondarynavigation = false;
$overflow = '';
if ($PAGE->has_secondary_navigation()) {
    $tablistnav = $PAGE->has_tablist_secondary_navigation();
    $moremenu = new \core\navigation\output\more_menu($PAGE->secondarynav, 'nav-tabs', true, $tablistnav);
    $secondarynavigation = $moremenu->export_for_template($OUTPUT);
    $overflowdata = $PAGE->secondarynav->get_overflow_menu_data();
    if (!is_null($overflowdata)) {
        $overflow = $overflowdata->export_for_template($OUTPUT);
    }
}

$primary = new core\navigation\output\primary($PAGE);
$renderer = $PAGE->get_renderer('core');
$primarymenu = $primary->export_for_template($renderer);
$buildregionmainsettings = !$PAGE->include_region_main_settings_in_header_actions()  && !$PAGE->has_secondary_navigation();
// If the settings menu will be included in the header then don't add it here.
$regionmainsettingsmenu = $buildregionmainsettings ? $OUTPUT->region_main_settings_menu() : false;

$header = $PAGE->activityheader;
$headercontent = $header->export_for_template($renderer);
$headeraccess = false;

if(is_siteadmin($USER)) {
    $headeraccess = true;
}
$last_page =$_SERVER['HTTP_REFERER'];
$ispageregister = strpos(strtolower($last_page ), 'register') !== false;

if(!empty($last_page)) {
$_SESSION['ispageregister'] = $ispageregister;
}

$current_page =$_SERVER['PHP_SELF'];
$chatbothtml = get_config('theme_vxg_boost', 'chatbot');
$chatbothtml1 = get_config('theme_vxg_boost', 'chatbot1');
$issubscription= $DB->get_record('stakeholder_subscription',array('userid' => $USER->id));

$navdisabled = false;
if (isset($issubscription->disabled)) {
    if($issubscription->disabled == '1') {
       $navdisabled = true;
    }   
}
$chatboxshow = true;
if($supervisior) {
    $extraclasses = ['expand-header','role_supervisior'];
    $supervisior = true;
    $chatboxshow = false;
}
$is_enrolled = false;
$coursecontext = context_course::instance($COURSE->id);
if (is_enrolled($coursecontext, $USER->id)) {
    $is_enrolled = true;
}

$templatecontext = [
    'sitename' => format_string($SITE->shortname, true, ['context' => context_course::instance(SITEID), "escape" => false]),
    'output' => $OUTPUT,
    'sidepreblocks' => $blockshtml,
    'hasblocks' => $hasblocks,
    'bodyattributes' => $bodyattributes,
    'primarymoremenu' => $primarymenu['moremenu'],
    'secondarymoremenu' => $secondarynavigation ?: false,
    'mobileprimarynav' => $primarymenu['mobileprimarynav'],
    'usermenu' => $primarymenu['user'],
    'langmenu' => $primarymenu['lang'],
    'regionmainsettingsmenu' => $regionmainsettingsmenu,
    'hasregionmainsettingsmenu' => !empty($regionmainsettingsmenu),
    'headercontent' => $headercontent,
    'overflow' => $overflow,
    'addblockbutton' => $addblockbutton,
    'headeraccess' => $headeraccess,
    'iscoursepage' => $iscoursepage,
    'is_enrolled' => $is_enrolled,
    'userProfileImage' => $userprofileimage,
    'stakeholder' => $stakeholder,
    'supervisior' => $supervisior,
    'admin' => is_siteadmin($USER),
    'current_page' => $current_page,
    'is_active_courses' => strpos($current_page, 'local/courses') !== false,
    'is_active_home' => strpos($current_page, 'my/index.php') !== false,
    'is_active_stakeholders' => strpos($current_page, 'local/stakeholders') !== false,
    'is_active_collab' => strpos($current_page, 'local/collab_forum') !== false,
    'is_active_message' => strpos($current_page, 'message/output') !== false,
    'is_active_articles' => strpos($current_page, 'article') !== false,
    'is_active_news' => strpos($current_page, 'news') !== false,
    'is_active_help_support' => strpos($current_page, 'help-support') !== false,
    'is_active_live_session' => strpos($current_page, 'live_sessions') !== false,
    'isloggedin' =>$isloggedin,
    'privacy' => strpos(strtolower($PAGE->title), 'privacy') !== false,
    'terms' => strpos(strtolower($PAGE->title), 'term') !== false,
    'sesskey' => sesskey(),
    'registerpage' => $_SESSION['ispageregister'],
    'chatboxshow' => $chatboxshow,
    'chatbothtml' =>  $chatbothtml,
    'chatbothtml1' => $chatbothtml1,
    'navdisabled' => $navdisabled,
    'notificationcount' =>  $notificationcount,
    'stakeholderid' => $USER->id,
    'supervisiorid' => $supervisiorid
    
];


echo $OUTPUT->render_from_template('theme_vxg_boost/loggedin', $templatecontext);

function user_profile($user = null) {
    global $USER;
    if(empty($user)) {
       $user = $USER;
    }
    $context = context_user::instance($user->id, MUST_EXIST);
    $fs = get_file_storage();
    $existing_files = $fs->get_area_files($context->id, 'user', 'icon','0','sortorder', false);
    if($existing_files) {
       $filtered_files = array_filter($existing_files, function($file) {
           return substr($file->get_filename(), 0, 1) !== '.';
       });
       $file = reset($filtered_files);
       $fileurl = moodle_url::make_pluginfile_url(
           $file->get_contextid(), // Context ID
           $file->get_component(), // Component
           $file->get_filearea(),  // File area
           $file->get_itemid(),    // Item ID
           $file->get_filepath(),  // File path
           $file->get_filename()   // File name
       );
       $fileurl = $fileurl->out(false) . '?t=' . time();
       return '<img src = '.$fileurl.' class="userIcon">';
       } else {
          return '<span class="userbutton">
                        <span class="avatars">
                          <span class="avatar current">
                              <span class="userinitials size-35" title="'.getInitials(fullname($user)).'" aria-label="'.getInitials(fullname($user)).'" role="img">'.getInitials(fullname($user)).'</span>
                          </span>
                       </span>
                    </span>';
       }
      
 }

function getInitials($fullName) {
    // Split the name into parts
    $nameParts = explode(' ', $fullName);
    
    // Get the first letter of each part
    $initials = '';
    foreach ($nameParts as $part) {
        $initials .= strtolower(substr($part, 0, 1));
    }
    
    return $initials;
}
