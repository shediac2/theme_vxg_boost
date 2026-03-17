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
require_once("$CFG->dirroot/local/courses/lib.php");


global $COURSE, $USER, $PAGE, $DB,  $THEME, $OUTPUT;
// Add block button in editing mode.
$addblockbutton = $OUTPUT->addblockbutton();
$PAGE->requires->jquery();


$iscoursepage = false;
if( $PAGE->context->contextlevel === CONTEXT_COURSE) {
    $iscoursepage = true;
} 

$extraclasses = ['expand-header'];
$stakeholder = false;
$supervisior = false;
$subadmin = false;
$userid = $USER->id;
$stakeholderid = $DB->get_field('role', 'id', ['shortname' => 'student']);
$stakeholderassign = $DB->get_record('role_assignments', ['userid' => $userid, 'roleid' => $stakeholderid, 'contextid' => '1']);
if ($stakeholderassign) {
    $stakeholder = true;
}
$subadminid = $DB->get_field('role', 'id', ['shortname' => 'asiadmin']);
$subadminassign = $DB->get_record('role_assignments', ['userid' => $userid, 'roleid' => $subadminid, 'contextid' => '1']);
if ($subadminassign) {
    $subadmin = true;
}

$superid = $DB->get_field('role', 'id', ['shortname' => 'supervisor']);
$superassign = $DB->get_record('role_assignments', ['userid' => $userid, 'roleid' => $superid, 'contextid' => '1']);
if ($superassign) {
    $supervisior = true;
}


//$stakeholder = user_role($USER,'student');
//$subadmin = user_role($USER,'asiadmin');
if($subadmin) {
    $THEME->name = 'boost';
    $extraclasses = ['role_asiadmin'];
    $subadmin = true;
    $chatboxshow = false;
}
$chatboxshow = true;
if($supervisior) {
    $extraclasses = ['expand-header','role_supervisior'];
    $supervisior = true;
    $chatboxshow = false;
}
if($iscoursepage ) {
    $extraclasses = ['expand-header','course_view'];
}
if($stakeholder ) {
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
$chatbothtml = get_config('theme_vxg_boost', 'chatbot');
$chatbothtml1 = get_config('theme_vxg_boost', 'chatbot1');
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
$ssdata = $DB->get_record('supervisor_users', array('userid' => $USER->id));
$supervisiorid = '0';
$convid ='0';
if($ssdata) {
    $supervisiorid = $ssdata->supervisiorid;
    $sql = 'SELECT conversationid 
    FROM mdl_message_conversation_members 
    WHERE userid IN ('.$USER->id.', '.$supervisiorid.' ) 
    GROUP BY conversationid 
    HAVING COUNT(DISTINCT userid) = 2';
    $conv = $DB->get_record_sql($sql);
    $convid=  $conv->conversationid;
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
      group by useridto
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
    group by useridto
";
    }
    
    $ndata = $DB->get_records_sql($sql);
    $notificationcount = count($ndata);
$current_page =$_SERVER['PHP_SELF'];
$userprofile  = '';
if(isloggedin()) {
    $userprofile = user_profile();
}
$titch = $DB->get_record('local_tich', [
    'day' => date('j'),
    'month' => date('n')
]);
$extensions = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'];
// CORRECT PATH
$path = $CFG->dirroot . '/theme/vxg_boost/assets/tict/' . date('m') . '/';

// Your naming pattern
$image_name = date('md') . '-Newsletter Photo';  // example: "1201-Newsletter Photo"

$found = null;

foreach ($extensions as $ext) {
    $filepath = $path . $image_name . '.' . $ext;

    if (file_exists($filepath)) {
        $found = $image_name . '.' . $ext;
        break;
    }
}
if ($titch) {
    $titch_output = [
        'title' => $titch->title,
        'historytext' =>$titch->historytext,
        'image' => new moodle_url('/theme/vxg_boost/assets/tict/' . date('m') . '/'. $found),
        'date'=> date('F j'),
    ];
} else {
    $titch_output = [
        'title' => "Not available",
        'historytext' =>'',
        'image' => '',
        'date'=> date('F j'),
    ];
}    
$daily_updates = $DB->get_record_sql(
    "SELECT id, title,description, DATE_FORMAT(FROM_UNIXTIME(timecreated), '%M %e, %Y') AS formatted_timecreated, urllink, image
FROM {daily_updates}; "
);
if($daily_updates) {
$fileurl = moodle_url::make_pluginfile_url( 1,
            'local_blog',
            'dailtupdateimage',
            $daily_updates->id, // The specific item ID
            '/',
            $daily_updates->image);
            if($fileurl) {
$daily_updates->image = $fileurl->out();
            }
            }

$currentUrl =  $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
$activityurl = false;
if (strpos($currentUrl, 'mod') !== false) {
    $activityurl = true;
  } 
  if (strpos($currentUrl, 'mod/videotime') !== false || strpos($currentUrl, 'mod/quiz') !== false ) {
    $activityurl = false;
  }   
  $cm = $PAGE->cm;
  $previous_url = '';
  $next_url = '';
  $disable_next = false;
  $show_completed_button = false;
  $show_completed_section_button = false;
  $section_complete = false;
  $current_activity_completed = false;
  $completion = new completion_info($COURSE);
  if ($cm) {
      $modinfo = get_fast_modinfo($COURSE);
      $mods = $modinfo->get_cms(); // Get all activities
      $previous = null;
      $next = null;
      $found = false;
      $completion_data = $completion->get_data($cm, false, $USER->id);
      $current_activity_completed = ($completion_data->completionstate == COMPLETION_COMPLETE);
        // Get the section number of the current activity
        $current_section = $cm->sectionnum;

        // Get all activities in the current section
        $section_activities = [];
        foreach ($mods as $mod) {
            if ($mod->sectionnum == $current_section && $mod->uservisible) {
                $section_activities[] = $mod;
            }
        }

        // Get the last activity in the section
        $last_activity = end($section_activities);
        $completion = new completion_info($COURSE);
        $all_completed = true;
    
        foreach ($section_activities as $activity) {
            $completion_data = $completion->get_data($activity, false, $USER->id);
            if ($completion_data->completionstate == COMPLETION_INCOMPLETE) {
                $all_completed = false;
                break;
            }
        }
    
        if ($all_completed) {
            $section_complete = true;
        }
 
      foreach ($mods as $mod) {
        // Skip hidden or unavailable activities
        if ($mod->deletioninprogress) {
            continue;
        }
          if ($mod->id == $cm->id) {
              $found = true;
              continue;
          }
          if (!$found) {
              $previous = $mod;
          } elseif ($found && !$next) {
            if (!empty($mod->availability)) {
                $availability = json_decode($mod->availability);

                if  (!empty($availability->c)) {
                    foreach ($availability->c as $condition) {
                        if ($condition->type === 'completion' && $condition->cm == $cm->id) {
                            $completion_data = $completion->get_data($cm, false, $USER->id);
                            if ($completion_data->completionstate == COMPLETION_INCOMPLETE) {
                                $disable_next = true; // Skip this activity
                            }
                        }
                    }
                }
            }
              $next = $mod;
              break;
          }
      }

      if ($previous) {
          $previous_url = new moodle_url('/mod/' . $previous->modname . '/view.php', ['id' => $previous->id]);
          if($previous->modname =='quiz') {
            $previous_url = new moodle_url('/mod/' . $previous->modname . '/starttest.php', ['id' => $previous->id]);
          }
      }
      if ($next) {
          $next_url = new moodle_url('/mod/' . $next->modname . '/view.php', ['id' => $next->id]);
          if($next->modname =='quiz') {
            $next_url = new moodle_url('/mod/' . $next->modname . '/starttest.php', ['id' => $next->id]);
          }
      }
      if ($last_activity->id == $cm->id) {
        $show_completed_section_button = true;
    }
  }
  
$issubscription= $DB->get_record('stakeholder_subscription',array('userid' => $USER->id));
$navdisabled = false;
if (isset($issubscription->disabled)) {
    if($issubscription->disabled == '1') {
       $navdisabled = true;
    }   
}
$is_enrolled = false;
$coursecontext = context_course::instance($COURSE->id);
if (is_enrolled($coursecontext, $USER->id)) {
    $is_enrolled = true;
}
$completion = new completion_info($COURSE);
$course_completed = $completion->is_course_complete($USER->id);
     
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
    'userProfileImage' => $userprofile,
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
    'is_active_live_session' => strpos($current_page, 'livesession') !== false,
    'notificationcount' =>  $notificationcount ,
    'chatboxshow' => $chatboxshow,
    'stakeholderid' => $USER->id,
    'tich' => $titch_output,
    'supervisiorid' => $supervisiorid,
    'convid' => $convid,
    'chatbothtml' => $chatbothtml,
    'chatbothtml1' => $chatbothtml1,
    'daily_updates' => $daily_updates,
    'activityurl' => $activityurl,
    'courseid' => $COURSE->id,
    'ratings' => get_course_ratings($COURSE->id,'4'),
    'instructor' => get_instructor_data($COURSE->id),
    'allratings' =>get_course_ratings($COURSE->id),
    'previous_url' => $previous_url,
    'next_url' => $next_url,
    'disable_next' => $disable_next,
    'show_completed_section_button' => $show_completed_section_button,
    'section_complete' => $section_complete,
    'course_completed' =>  $course_completed,
    'current_activity_completed' => $current_activity_completed,
    'navdisabled' => $navdisabled,
    'editing' => $PAGE->user_is_editing()
];

echo $OUTPUT->render_from_template('theme_vxg_boost/columns2', $templatecontext);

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
