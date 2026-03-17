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

/**
 * Get main scss content.
 *
 * @param object $theme
 * @return string sccs
 */
function theme_vxg_boost_get_main_scss_content($theme) {
    global $CFG;

    $scss     = '';
    $filename = !empty($theme->settings->preset) ? $theme->settings->preset : null;
    $fs       = get_file_storage();

    $context = context_system::instance();
    if ($filename == 'default.scss') {
        $scss .= file_get_contents($CFG->dirroot . '/theme/vxg_boost/scss/preset/default.scss');
    } else if ($filename == 'plain.scss') {
        $scss .= file_get_contents($CFG->dirroot . '/theme/boost/scss/preset/plain.scss');
    } else if ($filename && ($presetfile = $fs->get_file($context->id, 'theme_boost', 'preset', 0, '/', $filename))) {
        $scss .= $presetfile->get_content();
    } else {
        // Safety fallback - maybe new installs etc.
        $scss .= file_get_contents($CFG->dirroot . '/theme/vxg_boost/scss/preset/default.scss');
    }

    // Pre CSS - this is loaded AFTER any prescss from the setting but before the main scss.
    $pre = file_get_contents($CFG->dirroot . '/theme/vxg_boost/scss/pre.scss');
    // Post CSS - this is loaded AFTER the main scss but before the extra scss from the setting.
    $post = file_get_contents($CFG->dirroot . '/theme/vxg_boost/scss/post.scss');

    // Combine them together.
    return $pre . "\n" . $scss . "\n" . $post;

}

/**
 * Update images.
 *
 * @param string $settingname
 * @return void
 */
function theme_vxg_boost_update_settings_images($settingname) {
    global $CFG;

    // The setting name that was updated comes as a string like 's_theme_vxg_boost_loginbackgroundimage'.
    // We split it on '_' characters.
    $parts = explode('_', $settingname);
    // And get the last one to get the setting name..
    $settingname = end($parts);

    // Admin settings are stored in system context.
    $syscontext = context_system::instance();
    // This is the component name the setting is stored in.
    $component = 'theme_vxg_boost';

    // This is the value of the admin setting which is the filename of the uploaded file.
    $filename = get_config($component, $settingname);
    // We extract the file extension because we want to preserve it.
    $extension = substr($filename, strrpos($filename, '.') + 1);

    // This is the path in the moodle internal file system.
    $fullpath = "/{$syscontext->id}/{$component}/{$settingname}/0{$filename}";

    // This location matches the searched for location in theme_config::resolve_image_location.
    $pathname = $CFG->dataroot . '/pix_plugins/theme/vxg_boost/' . $settingname . '.' . $extension;

    // This pattern matches any previous files with maybe different file extensions.
    $pathpattern = $CFG->dataroot . '/pix_plugins/theme/vxg_boost/' . $settingname . '.*';

    // Make sure this dir exists.
    @mkdir($CFG->dataroot . '/pix_plugins/theme/vxg_boost/', $CFG->directorypermissions, true);

    // Delete any existing files for this setting.
    foreach (glob($pathpattern) as $filename) {
        @unlink($filename);
    }

    // Get an instance of the moodle file storage.
    $fs = get_file_storage();
    // This is an efficient way to get a file if we know the exact path.
    if ($file = $fs->get_file_by_hash(sha1($fullpath))) {
        // We got the stored file - copy it to dataroot.
        $file->copy_content_to($pathname);
    }

    // Reset theme caches.
    theme_reset_all_caches();
}

/**
 * Get pre scss content
 *
 * @param object $theme
 * @return string scss
 */
function theme_vxg_boost_get_pre_scss($theme) {
    global $CFG;

    $scss         = '';
    $configurable = [
        // Config key => [variableName, ...].
         'brandcolor'                => ['primary'],
        'brandsuccesscolor'         => ['success'],
        'brandinfocolor'            => ['info'],
        'brandwarningcolor'         => ['warning'],
        'branddangercolor'          => ['danger'],
        'dashboardcolor'            => ['dashboardcolor'],
        'footerhidehelplink'        => ['footerhidehelplink'],
        'footerhidelogininfo'       => ['footerhidelogininfo'],
        'footerhidehomelink'        => ['footerhidehomelink'],
        'footerhideusertourslink'   => ['footerhideusertourslink'],
        'footerhidetooldataprivacy' => ['footerhidetooldataprivacy'],
        'footerhidewhole'           => ['footerhidewhole'],
        'cardsbgcolor'              => ['cardsbgcolor'],
        'foterbgcolor'              => ['foterbgcolor'],
        'drawerbgcolor'             => ['drawerbgcolor'],
        'bodybgcolor'               => ['bodybgcolor'],
        'drawerstyle'               => ['drawerstyle'],

    ];

    // Prepend variables first.
    foreach ($configurable as $configkey => $targets) {
        $value = isset($theme->settings->{$configkey}) ? $theme->settings->{$configkey} : null;
        if (empty($value)) {
            continue;
        }
        array_map(function ($target) use (&$scss, $value) {
            $scss .= '$' . $target . ': ' . $value . ";\n";
        }, (array)$targets);
    }

    // Prepend pre-scss.
    if (!empty($theme->settings->scsspre)) {
        $scss .= $theme->settings->scsspre;
    }

    return $scss;
}

/**
 * Get extra scss content
 *
 * @param object $theme
 * @return string scss
 */
function theme_vxg_boost_get_extra_scss($theme) {
    return !empty($theme->settings->scss) ? $theme->settings->scss : '';
}

function theme_vxg_boost_show_catfrontpage() {
    global $OUTPUT;
    // Loads theme settings.
    $theme = theme_config::load('vxg_boost');

    // Sets the number of rows for the grid layout.
    $templatecontext['catwidgetcolumns'] = $theme->settings->catwidgetcolumns;
    // Sets catwidget confirmation for the widget heading since we are.
    $templatecontext['catwidget'] = 1;
    $counthiddencourses = $theme->settings->counthiddencourses;

    // Widget heading subtitle.
    $templatecontext['catwidgetheadingsubtitle'] = format_string($theme->settings->featuredcategoriescopy);
    // Choosen cats to array from setting.
    $categories = explode(',', $theme->settings->choosencats);
    // If user has choosen categories to show.
    if (!empty($theme->settings->choosencats)) {
        $n = 0;
        foreach ($categories as $choosencat) {
            $category = \core_course_category::get($choosencat);
            $courses = get_courses($category->id);
            // If we should we count courses.
            if ($theme->settings->showcoursescount) {
                // Check to count hidden courses or not.
                if ($counthiddencourses) {
                    $count = $category->coursecount;
                } else {
                    // Counts the number of visible courses on each category.
                    $count = array_reduce($courses, function ($carry, $course) {
                        return $carry + ($course->visible == 1);
                    }, 0);
                    // Skips the category if no course is visible to students.
                    if ($count < 1) {
                        continue;
                    }
                }
                $templatecontext['categories'][$n]['total'] = $count;
                // Deal with plural and single 'course' string.
                if ($count == 1) {
                    $templatecontext['categories'][$n]['coursecountstring'] = get_string('course');
                } else {
                    $templatecontext['categories'][$n]['coursecountstring'] = get_string('courses');
                }
            }
            $templatecontext['categories'][$n]['name'] = $category->name;
            $templatecontext['categories'][$n]['id'] = $category->id;
            if (!empty($courses)) {
                foreach ($courses as $course) {
                    $imgurl = theme_stream_get_course_image($course->id);
                    if (!empty($imgurl)) {
                        $templatecontext['categories'][$n]['imgurl'] = $imgurl;
                        break;
                    }
                }
            }

            // If there isn't any course with an image get a standard one from the settings or from the default pix folder.
            if (!isset($templatecontext['categories'][$n]['imgurl'])) {
                $imgurl = $theme->setting_file_url('catwidgetimage', 'catwidgetimage');
                if (!isset($imgurl)) {
                    $imgurl = $OUTPUT->image_url('default/category', 'theme');
                }
                $templatecontext['categories'][$n]['imgurl'] = $imgurl;
            }
            $n++;

        }
    }
    // If empty setting or no courses on any cat.
    if (!isset($templatecontext['categories'])) {
        $templatecontext['nocategory'] = 1;
    }
    return $templatecontext;
}
function theme_vxg_boost_show_featured_courses() {
    global $DB, $OUTPUT;
    // Loads theme settings.
    $theme = theme_config::load('vxg_boost');
    $count = $theme->settings->featuredcoursesmax;
    $sql = 'SELECT  c.id, c.fullname, c.shortname, c.summary, c.startdate, c.category, c.visible ';
    $sql .= 'FROM {course} c ';
    // Exclude the site itself.
    $sql .= 'WHERE c.id > 1 ';
    // Query all courses or just the visible ones.
    if (!$theme->settings->featuredcourseshidden) {
        $sql .= 'and c.visible = 1';
    }
    $now = time();
    if ($theme->settings->featuredcoursesfuture) {
        $sql .= ' and c.startdate > ' . $now;
    }
    $sql .= ' ORDER BY c.startdate ASC';
    $sql .= ' LIMIT ' . $count;

    $featuredcourses = $DB->get_records_sql($sql);

    // Activate widget.
    $templatecontext['featuredcourseswidget'] = 1;
    // If we get no results from applied filters.
    if (empty($featuredcourses)) {
        $templatecontext['nofeaturedcourses'] = 1;
    }
    $n = 0;
    foreach ($featuredcourses as $featuredcourse) {
        $course = new \core_course_list_element($featuredcourse);
        $templatecontext['featuredcourses'][$n]['id'] = $course->id;
        $templatecontext['featuredcourses'][$n]['fullname'] = $course->fullname;
        if ($theme->settings->featuredcoursesshowcat) {
            // Get category object regarding each course.
            $cat = \core_course_category::get($course->category, IGNORE_MISSING);
            // Show 1st level category if this is not a main category and the setting is on.
            if ($cat->depth > 1 && $theme->settings->featuredcoursesshowcatfirst) {
                $maincat = explode('/', $cat->path);
                // Get first level from the path.
                $coursecategory = \core_course_category::get($maincat[1], IGNORE_MISSING);
                $templatecontext['featuredcourses'][$n]['category'] = $coursecategory->name;
            } else {
                $templatecontext['featuredcourses'][$n]['category'] = $cat->name;
            }
        }
        // If the course is hidden we print a notice.
        if (!$course->visible) {
            $templatecontext['featuredcourses'][$n]['hidden'] = get_string('availablesoon', 'theme_stream');
        }
        $templatecontext['featuredcourses'][$n]['summary'] = format_text($course->summary);
        // Print course tags.
        $tags = \core_tag_tag::get_item_tags('core', 'course', $course->id);
        $templatecontext['featuredcourses'][$n]['tags'] = $OUTPUT->tag_list($tags, '');

        if ($theme->settings->featuredcoursesstartdate) {
            $templatecontext['featuredcourses'][$n]['startdate'] = $course->startdate;
        }
      //  $templatecontext['featuredcourses'][$n]['img'] = theme_stream_get_course_image($course->id);

        // If course rating plugin is installed and setting is on.
        $plugins = core_plugin_manager::instance()->get_present_plugins('tool');
        if (isset($plugins['courserating']) && $theme->settings->featuredcoursesrating) {
            // Send course rating value to template.
            $handler = core_course\customfield\course_handler::create();
            $fieldsvisible = $handler->export_instance_data_object($course->id);
            $templatecontext['featuredcourses'][$n]['rating'] = $fieldsvisible->tool_courserating;

        }
        // If a course is missing an image get a standard one from the settings or from the default pix folder.
        if (empty($templatecontext['featuredcourses'][$n]['img'])) {
            $imgurl = $theme->setting_file_url('coursecardimage', 'coursecardimage');
            if (!isset($imgurl)) {
                $imgurl = $OUTPUT->image_url('default/course', 'theme');
            }
            $templatecontext['featuredcourses'][$n]['img'] = $imgurl;
        }
        $n++;
    }

    return $templatecontext;
}


function theme_vxg_boost_pluginfile($courseid,$cm, $contextid, $filearea,  $arg, $forcedownload,$sendfileoptions) {
    global $DB, $USER, $CFG;

    
    // Check permissions for accessing the file
    $fs = get_file_storage();

    // Check if file exists in the specified file area
    $file = $fs->get_file('1', 'theme_vxg_boost', 'homepagebannerimage', $arg[0], '/', $arg[1]);

    if (!$file) {
        send_file_not_found();
    }

    // Send the file to the browser
    $response = $file->get_content();
  
    send_file($response, $arg[1], null, false, true, false, $file->get_mimetype(), true);
}
function theme_vxg_boost_file_url($filename) {
    global $OUTPUT;
  
    $fileinfo = array(
        'context' => 1,
        'component' => 'theme_vxg_boost',
        'filearea' => 'homepagebannerimage',
        'itemid' => 0, // The specific item ID
        'filepath' => '/',
        'filename' => $filename
    );
    $fs = get_file_storage();
    if(!empty($filename)) {
        $fileurl = moodle_url::make_pluginfile_url( 1,
            'theme_vxg_boost',
            'homepagebannerimage',
            0, // The specific item ID
            '/',
            $filename);
    } else {
       $fileurl =''; 
    }
    return $fileurl;
}
