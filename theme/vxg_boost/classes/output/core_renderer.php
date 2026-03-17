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

namespace theme_vxg_boost\output;

use moodle_url;
use html_writer;
use get_string;
use mod_quiz\quiz_attempt;
defined('MOODLE_INTERNAL') || die;

/**
 * Renderers to align Moodle's HTML with that expected by Bootstrap
 *
 * @package    theme_vxg_boost
 * @copyright  2012 Bas Brands, www.basbrands.nl
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class core_renderer extends \core_renderer {

public function islogin() {

    if(isloggedin()) {
          return true;
    }
    return false;
}
public function full_header() {
    $pagetype = $this->page->pagetype;
    $homepage = get_home_page();
    $homepagetype = null;
    // Add a special case since /my/courses is a part of the /my subsystem.
    if ($homepage == HOMEPAGE_MY || $homepage == HOMEPAGE_MYCOURSES) {
        $homepagetype = 'my-index';
    } else if ($homepage == HOMEPAGE_SITE) {
        $homepagetype = 'site-index';
    }
    if ($this->page->include_region_main_settings_in_header_actions() &&
            !$this->page->blocks->is_block_present('settings')) {
        // Only include the region main settings if the page has requested it and it doesn't already have
        // the settings block on it. The region main settings are included in the settings block and
        // duplicating the content causes behat failures.
        $this->page->add_header_action(html_writer::div(
            $this->region_main_settings_menu(),
            'd-print-none',
            ['id' => 'region-main-settings-menu']
        ));
    }
    if(isloggedin()) {
    $header = new \stdClass();
    
    $header->settingsmenu = $this->context_header_settings_menu();
    $header->contextheader = $this->context_header();
    $header->hasnavbar = empty($this->page->layout_options['nonavbar']);
    $header->navbar = $this->navbar();
    $header->pageheadingbutton = $this->page_heading_button();
    $header->courseheader = $this->course_header();
    $header->headeractions = $this->page->get_header_actions();
    if (!empty($pagetype) && !empty($homepagetype) && $pagetype == $homepagetype) {
        $header->welcomemessage = \core_user::welcome_message();
    }

    return $this->render_from_template('theme_vxg_boost/header', $header);
} else {
    return '';
}
}
public function activity_navigation() {
    // First we should check if we want to add navigation.
    $context = $this->page->context;
    if (($this->page->pagelayout !== 'incourse' && $this->page->pagelayout !== 'frametop')
        || $context->contextlevel != CONTEXT_MODULE) {
        return '';
    }

    // If the activity is in stealth mode, show no links.
    if ($this->page->cm->is_stealth()) {
        return '';
    }

    $course = $this->page->cm->get_course();
    $courseformat = course_get_format($course);

    // If the theme implements course index and the current course format uses course index and the current
    // page layout is not 'frametop' (this layout does not support course index), show no links.
    if ($this->page->theme->usescourseindex && $courseformat->uses_course_index() &&
            $this->page->pagelayout !== 'frametop') {
        return '';
    }

    // Get a list of all the activities in the course.
    $modules = get_fast_modinfo($course->id)->get_cms();

    // Put the modules into an array in order by the position they are shown in the course.
    $mods = [];
    $activitylist = [];
    foreach ($modules as $module) {
        // Only add activities the user can access, aren't in stealth mode and have a url (eg. mod_label does not).
        if (!$module->uservisible || $module->is_stealth() || empty($module->url)) {
            continue;
        }
        $mods[$module->id] = $module;

        // No need to add the current module to the list for the activity dropdown menu.
        if ($module->id == $this->page->cm->id) {
            continue;
        }
        // Module name.
        $modname = $module->get_formatted_name();
        // Display the hidden text if necessary.
        if (!$module->visible) {
            $modname .= ' ' . get_string('hiddenwithbrackets');
        }
        // Module URL.
        $linkurl = new moodle_url($module->url, array('forceview' => 1));
        // Add module URL (as key) and name (as value) to the activity list array.
        $activitylist[$linkurl->out(false)] = $modname;
    }

    $nummods = count($mods);

    // If there is only one mod then do nothing.
    if ($nummods == 1) {
        return '';
    }

    // Get an array of just the course module ids used to get the cmid value based on their position in the course.
    $modids = array_keys($mods);

    // Get the position in the array of the course module we are viewing.
    $position = array_search($this->page->cm->id, $modids);

    $prevmod = null;
    $nextmod = null;

    // Check if we have a previous mod to show.
    if ($position > 0) {
        $prevmod = $mods[$modids[$position - 1]];
    }

    // Check if we have a next mod to show.
    if ($position < ($nummods - 1)) {
        $nextmod = $mods[$modids[$position + 1]];
    }
    if (isloggedin()) {
       $header = new \stdClass();
    
       $header->settingsmenu = $this->context_header_settings_menu();
       $header->contextheader = $this->context_header();
       $header->hasnavbar = empty($this->page->layout_options['nonavbar']);
       $header->navbar = $this->navbar();
       $header->pageheadingbutton = $this->page_heading_button();
       $header->courseheader = $this->course_header();
       $header->headeractions = $this->page->get_header_actions();
       if (!empty($pagetype) && !empty($homepagetype) && $pagetype == $homepagetype) {
           $header->welcomemessage = \core_user::welcome_message();
       }
   }

    $activitynav = new \core_course\output\activity_navigation($prevmod, $nextmod, $activitylist);
    return $this->render_from_template('theme_vxg_boost/core/activity_navigation', $header);
}
   /**
     * Placeholder for firstview_fakeblocks function.
     * Add the functionality for your custom blocks here.
     */
    public function firstview_fakeblocks() {
        // Implement your custom block logic.
        // For now, return an empty string or placeholder content.
        return '';
    }

}
