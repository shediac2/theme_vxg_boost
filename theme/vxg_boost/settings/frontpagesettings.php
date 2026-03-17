<?php
// This file is part of Moodle - https://moodle.org/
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
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Frontpage settings to be loaded.
 *
 * @package     theme_vxg_boost
 * @category    admin
 * @copyright   2023 Hugo Ribeiro <ribeiro.hugo@gmail.com>
 * @license     https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

// Frontpage tab.
$page = new admin_settingpage ('theme_vxg_boost_frontpage', get_string('frontpagestream', 'theme_vxg_boost'));

$page->add(new admin_setting_heading('theme_vxg_boost/slidersettingheading', get_string('slidersettingheading', 'theme_vxg_boost'), ''));

// Slider slots.
$choices = [
    '1' => '1',
    '2' => '2',
    '3' => '3',
    '4' => '4',
    '5' => '5',
];
$name = 'theme_vxg_boost/slidestotal';
$title = get_string('slidestotal', 'theme_vxg_boost');
$description = get_string('slidestotal_desc', 'theme_vxg_boost');
$setting = new admin_setting_configselect($name, $title, $description , '1', $choices);
$setting->set_updatedcallback('theme_reset_all_caches');
$page->add($setting);


$slidestotal = get_config('theme_vxg_boost', 'slidestotal');

$i = 0;


    // Prints slider title settings per total.
    $name = 'theme_vxg_boost/bannertitle';
    $title = get_string('herotitle', 'theme_vxg_boost');
    $description = get_string('herotitle_desc', 'theme_vxg_boost');
    $setting = new admin_setting_configtextarea($name, $title, $description , '', PARAM_RAW);
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);

    // Prints slider motto settings per total.
    $name = 'theme_vxg_boost/bannerdescription';
    $title = get_string('heromotto', 'theme_vxg_boost');
    $description = get_string('heromotto_desc', 'theme_vxg_boost');
    $setting = new admin_setting_configtextarea($name, $title, $description ,
    '' , PARAM_RAW);
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);

    // Hero link.
    $name = 'theme_vxg_boost/buttonlink';
    $title = get_string('herolink', 'theme_vxg_boost');
    $description = get_string('herolink_desc', 'theme_vxg_boost');
    $setting = new admin_setting_configtext($name, $title, $description , null , PARAM_TEXT);
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);

    // Button text.
    $name = 'theme_vxg_boost/sliderbutton';
    $title = get_string('sliderbutton', 'theme_vxg_boost');
    $description = get_string('sliderbutton_desc', 'theme_vxg_boost');
    $setting = new admin_setting_configtext($name, $title, $description , null , PARAM_TEXT);
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);


  


    // // Hero image setting.
     $name = 'theme_vxg_boost/homepagebannerimage' ;
    $title = get_string('homepageheroimage', 'theme_vxg_boost');
     $description = get_string('homepageheroimage_desc', 'theme_vxg_boost');
     $filearea = 'homepagebannerimage';
     $setting = new admin_setting_configstoredfile($name, $title, $description, $filearea, 0,
     ['maxfiles' => 1, 'accepted_types' => 'web_image']);
     $setting->set_updatedcallback('theme_reset_all_caches');
     $page->add($setting);



$name = 'theme_vxg_boost/videolink';
$title = get_string('videolink', 'theme_vxg_boost');
$description = get_string('videolink', 'theme_vxg_boost');
$setting = new admin_setting_configtext($name, $title, $description , null, PARAM_TEXT);
$setting->set_updatedcallback('theme_reset_all_caches');
$page->add($setting);
// Cat Widget heading.
//$page->add(new admin_setting_heading('theme_vxg_boost/catwidgetheading', get_string('catwidgetheading', 'theme_vxg_boost'), ''));

// Categories Widget.
// $name = 'theme_vxg_boost/catwidget';
// $title = get_string('catwidget', 'theme_vxg_boost');
// $description = get_string('catwidget_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 1);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $page->add($setting);

// // Add category list as autocomplete field.
// $choices = \core_course_category::make_categories_list();
// $name = 'theme_vxg_boost/choosencats';
// $title = get_string('choosencats', 'theme_vxg_boost');
// $description = get_string('choosencats_desc', 'theme_vxg_boost');
// $args = ['multiple' => true, 'manageurl' => false];
// $setting = new \core_admin\local\settings\autocomplete($name, $title, $description, null , $choices, $args);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/choosencats', 'theme_vxg_boost/catwidget', 'notchecked');
// $page->add($setting);

// // Coursecat widget heading copy.
// $name = 'theme_vxg_boost/featuredcategoriescopy';
// $title = get_string('featuredcategoriessubtitle', 'theme_vxg_boost');
// $description = get_string('featuredcategoriessubtitle_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configtext($name, $title, $description , '', PARAM_TEXT);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/featuredcategoriescopy', 'theme_vxg_boost/catwidget', 'notchecked');
// $page->add($setting);

// // Show courses count.
// $name = 'theme_vxg_boost/showcoursescount';
// $title = get_string('showcoursescount', 'theme_vxg_boost');
// $description = get_string('showcoursescount_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 1);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/showcoursescount', 'theme_vxg_boost/catwidget', 'notchecked');
// $page->add($setting);

// $name = 'theme_vxg_boost/counthiddencourses';
// $title = get_string('counthiddencourses', 'theme_vxg_boost');
// $description = get_string('counthiddencourses_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 0);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/counthiddencourses', 'theme_vxg_boost/showcoursescount', 'notchecked');
// $page->add($setting);

// $name = 'theme_vxg_boost/catwidgetcolumns';
// $title = get_string('catwidgetcolumns', 'theme_vxg_boost');
// $description = get_string('catwidgetcolumns_desc', 'theme_vxg_boost');
// $choices = [
//     '12' => '1',
//     '6' => '2',
//     '4' => '3',
//     '3' => '4',
//     '2' => '6',
// ];
// $setting = new admin_setting_configselect($name, $title, $description , '4', $choices);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/catwidgetcolumns', 'theme_vxg_boost/catwidget', 'notchecked');
// $page->add($setting);

// // Category standard image.
// $name = 'theme_vxg_boost/catwidgetimage';
// $title = get_string('catwidgetimage', 'theme_vxg_boost');
// $description = get_string('catwidgetimage_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configstoredfile($name, $title, $description, 'catwidgetimage', 0,
// ['maxfiles' => 1, 'accepted_types' => 'web_image']);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/catwidgetimage', 'theme_vxg_boost/catwidget', 'notchecked');
// $page->add($setting);

// // Promox Widget heading.
// $page->add(new admin_setting_heading('theme_vxg_boost/promoboxwidgetheading',
//     get_string('promoboxwidgetheading', 'theme_vxg_boost'), ''));

// // Promobox Widget.
// $name = 'theme_vxg_boost/homepagepromoboxwidget';
// $title = get_string('homepagepromoboxwidget', 'theme_vxg_boost');
// $description = get_string('homepagepromoboxwidget_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 1);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $page->add($setting);

// // Promobox Title.
// $name = 'theme_vxg_boost/homepagepromoboxtitle';
// $title = get_string('homepagepromoboxtitle', 'theme_vxg_boost');
// $description = get_string('homepagepromoboxtitle_desc', 'theme_vxg_boost');
// $default = 'The best Wizarding School';
// $setting = new admin_setting_configtext($name, $title, $description , $default, PARAM_TEXT);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/homepagepromoboxtitle', 'theme_vxg_boost/homepagepromoboxwidget', 'notchecked');
// $page->add($setting);

// // Promobox Text.
// $name = 'theme_vxg_boost/homepagepromoboxtext';
// $title = get_string('homepagepromoboxtext', 'theme_vxg_boost');
// $description = get_string('homepagepromoboxtext_desc', 'theme_vxg_boost');
// $default = get_string('homepagepromoboxtext_default', 'theme_vxg_boost');
// $setting = new admin_setting_confightmleditor($name, $title, $description, $default, PARAM_RAW);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/homepagepromoboxtext', 'theme_vxg_boost/homepagepromoboxwidget', 'notchecked');
// $page->add($setting);

// // Promobox Button text.
// $name = 'theme_vxg_boost/homepagepromoboxbutton';
// $title = get_string('homepagepromoboxbutton', 'theme_vxg_boost');
// $description = get_string('homepagepromoboxbutton_desc', 'theme_vxg_boost');
// $default = 'Register now!';
// $setting = new admin_setting_configtext($name, $title, $description, $default, PARAM_TEXT);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/homepagepromoboxbutton', 'theme_vxg_boost/homepagepromoboxwidget', 'notchecked');
// $page->add($setting);

// // Promobox Button URL.
// $name = 'theme_vxg_boost/homepagepromoboxurl';
// $title = get_string('homepagepromoboxurl', 'theme_vxg_boost');
// $description = get_string('homepagepromoboxurl_desc', 'theme_vxg_boost');
// $default = $CFG->wwwroot .'/login/signup.php';
// $setting = new admin_setting_configtext($name, $title, $description, $default, PARAM_TEXT);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/homepagepromoboxurl', 'theme_vxg_boost/homepagepromoboxwidget', 'notchecked');
// $page->add($setting);


// // Promobox Image.
// $name = 'theme_vxg_boost/homepagepromoboximage';
// $title = get_string('homepagepromoboximage', 'theme_vxg_boost');
// $description = get_string('homepagepromoboximage_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configstoredfile($name, $title, $description, 'homepagepromoboximage', 0,
// ['maxfiles' => 1, 'accepted_types' => 'web_image']);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/homepagepromoboximage', 'theme_vxg_boost/homepagepromoboxwidget', 'notchecked');
// $page->add($setting);

// // Featured Courses Widget heading.
// $page->add(new admin_setting_heading('theme_vxg_boost/featuredcourseswidgetheading',
//     get_string('featuredcourseswidgetheading', 'theme_vxg_boost'), ''));

// // Featured Courses Widget.
// $name = 'theme_vxg_boost/featuredcourseswidget';
// $title = get_string('featuredcourseswidget', 'theme_vxg_boost');
// $description = get_string('featuredcourseswidget_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 1);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $page->add($setting);

// // Show category.
// $name = 'theme_vxg_boost/featuredcoursesshowcat';
// $title = get_string('featuredcoursesshowcat', 'theme_vxg_boost');
// $description = get_string('featuredcoursesshowcat_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 1);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/featuredcoursesshowcat', 'theme_vxg_boost/featuredcourseswidget', 'notchecked');
// $page->add($setting);

// // Show 1st level category.
// $name = 'theme_vxg_boost/featuredcoursesshowcatfirst';
// $title = get_string('featuredcoursesshowcatfirst', 'theme_vxg_boost');
// $description = get_string('featuredcoursesshowcatfirst_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 0);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/featuredcoursesshowcatfirst', 'theme_vxg_boost/featuredcourseswidget', 'notchecked');
// $page->add($setting);

// // Standard img for courses missing one.
// $name = 'theme_vxg_boost/coursecardimage';
// $title = get_string('coursecardimage', 'theme_vxg_boost');
// $description = get_string('coursecardimage_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configstoredfile($name, $title, $description, 'coursecardimage', 0,
// ['maxfiles' => 1, 'accepted_types' => 'web_image']);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/coursecardimage', 'theme_vxg_boost/featuredcourseswidget', 'notchecked');
// $page->add($setting);

// // Max courses number to show.
// $name = 'theme_vxg_boost/featuredcoursesmax';
// $title = get_string('featuredcoursesshowcatmax', 'theme_vxg_boost');
// $description = get_string('featuredcoursesshowcatmax_desc', 'theme_vxg_boost');
// $choices = [
//     '3' => '3',
//     '6' => '6',
//     '9' => '9',
//     '12' => '12',
//     '15' => '15',
// ];
// $setting = new admin_setting_configselect($name, $title, $description , '6', $choices);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/featuredcoursesmax', 'theme_vxg_boost/featuredcourseswidget', 'notchecked');
// $page->add($setting);

// // Include hidden courses in the widget.
// $name = 'theme_vxg_boost/featuredcourseshidden';
// $title = get_string('featuredcourseshidden', 'theme_vxg_boost');
// $description = get_string('featuredcourseshidden_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 0);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/featuredcourseshidden', 'theme_vxg_boost/featuredcourseswidget', 'notchecked');
// $page->add($setting);

// // Show only future courses.
// $name = 'theme_vxg_boost/featuredcoursesfuture';
// $title = get_string('featuredcoursesfuture', 'theme_vxg_boost');
// $description = get_string('featuredcoursesfuture_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 1);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/featuredcoursesfuture', 'theme_vxg_boost/featuredcourseswidget', 'notchecked');
// $page->add($setting);

// // Show course ratings.
// $name = 'theme_vxg_boost/featuredcoursesrating';
// $title = get_string('featuredcoursesrating', 'theme_vxg_boost');
// $description = get_string('featuredcoursesrating_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 1);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/featuredcoursesrating', 'theme_vxg_boost/featuredcourseswidget', 'notchecked');
// $page->add($setting);

// // Show course startdate.
// $name = 'theme_vxg_boost/featuredcoursesstartdate';
// $title = get_string('featuredcoursesstartdate', 'theme_vxg_boost');
// $description = get_string('featuredcoursesstartdate_desc', 'theme_vxg_boost');
// $setting = new admin_setting_configcheckbox($name, $title, $description , 1);
// $setting->set_updatedcallback('theme_reset_all_caches');
// $settings->hide_if('theme_vxg_boost/featuredcoursesstartdate', 'theme_vxg_boost/featuredcourseswidget', 'notchecked');
// $page->add($setting);

$settings->add($page);
