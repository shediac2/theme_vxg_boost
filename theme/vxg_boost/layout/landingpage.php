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
 * Theme frontpage based on Boost drawers.
 *
 * @package   theme_vxg_boost
 * @copyright 2022 Hugo Ribeiro ribeiro.hugo@gmail.com
 * @copyright based on 2021 Bas Brands
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

require_once($CFG->libdir . '/behat/lib.php');
require_once($CFG->dirroot . '/course/lib.php');
require_once($CFG->dirroot . '/local/blog/lib.php');
require_once($CFG->dirroot . '/local/faq/lib.php');
global $DB, $OUTPUT;
$PAGE->requires->jquery();
// Add block button in editing mode.
$addblockbutton = $OUTPUT->addblockbutton();

$notify='';
if(isset($_SESSION['successmessage'])) { 
$notify = $_SESSION['successmessage'];
}
$frm = new stdClass();
$frm->username = get_moodle_cookie();

if(!empty($frm->username )) {
    $user = $DB->get_record('user', array('email' =>$frm->username ));
    if($user && !isloggedin()) {
        complete_user_login($user);
        redirect(new moodle_url('/my/'));
    }
}

if (isloggedin()) {
    $courseindexopen = (get_user_preferences('drawer-open-index', true) == true);
    $blockdraweropen = (get_user_preferences('drawer-open-block') == true);
} else {
    $courseindexopen = false;
    $blockdraweropen = false;
}

if (defined('BEHAT_SITE_RUNNING') && get_user_preferences('behat_keep_drawer_closed') != 1) {
    $blockdraweropen = true;
}

$extraclasses = ['dark-mode landing-page'];
$topblockshtml = $OUTPUT->blocks('topblock');
$hastopblocks = (strpos($topblockshtml, 'data-block=') !== false || !empty($addblockbutton));

// Methods to print top block region.
$addtopblock = $OUTPUT->addblockbutton('topblock');
$topblock = $OUTPUT->custom_block_region('topblock');

$blockshtml = $OUTPUT->blocks('side-pre');
$hasblocks = (strpos($blockshtml, 'data-block=') !== false || !empty($addblockbutton));
if (!$hasblocks) {
    $blockdraweropen = false;
}

$bodyattributes = $OUTPUT->body_attributes($extraclasses);
// /$forceblockdraweropen = $OUTPUT->firstview_fakeblocks();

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
$buildregionmainsettings = !$PAGE->include_region_main_settings_in_header_actions() && !$PAGE->has_secondary_navigation();
// If the settings menu will be included in the header then don't add it here.
$regionmainsettingsmenu = $buildregionmainsettings ? $OUTPUT->region_main_settings_menu() : false;

$header = $PAGE->activityheader;
$headercontent = $header->export_for_template($renderer);

// Loads theme settings.
$theme = theme_config::load('vxg_boost');

$templatecontext = [
    'sitename' => format_string($SITE->shortname, true, ['context' => context_course::instance(SITEID), "escape" => false]),
    'output' => $OUTPUT,
    'sidepreblocks' => $blockshtml,
    'hasblocks' => $hasblocks,
    'bodyattributes' => $bodyattributes,
    'primarymoremenu' => $primarymenu['moremenu'],
    'mobileprimarynav' => $primarymenu['mobileprimarynav'],
    'usermenu' => $primarymenu['user'],
    'langmenu' => $primarymenu['lang'],
    'regionmainsettingsmenu' => $regionmainsettingsmenu,
    'hasregionmainsettingsmenu' => !empty($regionmainsettingsmenu),
    'overflow' => $overflow,
    'addblockbutton' => $addblockbutton,
    'addtopblock' => $addtopblock,
    'topblock' => $topblock,
    'slidertitle' => format_string($theme->settings->herotitle0),
    'description' => $theme->settings->heromotto0,
    'sliderbutton' => $theme->settings->sliderbutton0,
    'buttonlink' => $theme->settings->herolink0,
    'videolink' => $theme->settings->videolink,
    'notifications' => $notify,
];

// Include the content for the footer.
//require_once(__DIR__ . '/includes/footer.php');

// Carousel content.
// Sets a default hero image if none exists on the theme settings.
$defaultimage = $OUTPUT->image_url('default/homepagehero', 'theme');

// Get nº of selected slides.
$slidestotal = $theme->settings->slidestotal;
$i = 0;
// Check for single carousel item to avoid uneeded html elements.
$slidestotal <= 1 ? $data['slides'][$i]['single'] = 1 : $data['slides'][$i]['single'] = 0;
// Cycle through the slider elements.

    // Dynamic name fields.
    $title = "bannertitle";
    $motto = "bannerdescription";
    $link = "buttonlink";
    $sliderimage = "homepagebannerimage";
    $sliderbutton = "sliderbutton";
    // Matching mustache data and info.
    $data['bannertitle'] = $theme->settings->$title;
    $data['bannerdescription'] = $theme->settings->$motto;
    $data['buttonlink'] = $theme->settings->$link;
    $data['sliderbutton'] = $theme->settings->$sliderbutton;

    // If no image was uploaded use theme's default hero image.
    if (empty($theme->settings->$sliderimage)) {
        $data['sliderimage'] = $defaultimage;
    } else {
        $data['sliderimage'] =theme_vxg_boost_file_url($theme->settings->$sliderimage )->out();
    }

// Add carousel data to template context.
$templatecontext = array_merge($templatecontext, $data);

echo $OUTPUT->render_from_template('theme_vxg_boost/landingpage', $templatecontext);
