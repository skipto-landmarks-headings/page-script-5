/* skiptoContent.js */

import renderStyleElement from './style.js';
import SkiptoMenuButton from './skiptoMenuButton.js';

import DebugLogging  from './debug.js';

import {
  ATTR_SKIP_TO_DATA,
  VERSION
} from './constants.js';

import {
  getLandmarksAndHeadings
} from './landmarksHeadings.js';

import {
  monitorKeyboardFocus
} from './shortcuts.js';

import {
  getTranslation
} from './translations.js';

/* constants */
const debug = new DebugLogging('skiptoContent', false);
debug.flag = false;

/* @class SkipToContent5113
 *
 */

export default class SkipToContent5113 extends HTMLElement {

  constructor() {
    // Always call super first in constructor
    super();
    this.attachShadow({ mode: 'open' });
    this.version = `${VERSION}`;
    this.buttonSkipTo = false;
    this.initialized = false;

    // Default configuration values
    this.config = {
      // Feature switches
      enableHeadingLevelShortcuts: true,
      lightDarkSupported: 'false',

      // Content options

      showLandmarksWithoutNames: 'false',

      focusOption: 'none',  // used by extensions only

      // Customization of button and menu
      altShortcut: '0', // default shortcut key is the number zero
      optionShortcut: 'º', // default shortcut key character associated with option+0 on mac
      displayOption: 'static', // options: static, popup, fixed (default)
      // container element, use containerClass for custom styling
      containerElement: 'nav',
      containerRole: '',
      customClass: '',

      // Button labels and messages
      buttonLabel: 'Skip To Content',
      smallButtonLabel: 'SkipTo',
      altLabel: 'Alt',
      optionLabel: 'Option',
      shortcutLabel: 'shortcut',
      buttonShortcut: ' ($modifier+$key)',
      buttonAriaLabel: '$buttonLabel, $shortcutLabel $modifierLabel + $key',
      osShortcut: '',  // Computed based on OS
      hideButtonLabel: 'Hide Skip To Content',

      // Page navigation flag and keys
      shortcutsSupported: 'true', // options: true or false
      shortcuts: 'enabled',  // options: disabled and enabled
      shortcutHeadingNext: 'h',
      shortcutHeadingPrevious: 'H',
      shortcutHeadingH1: '1',
      shortcutHeadingH2: '2',
      shortcutHeadingH3: '3',
      shortcutHeadingH4: '4',
      shortcutHeadingH5: '5',
      shortcutHeadingH6: '6',

      shortcutRegionNext: 'r',
      shortcutRegionPrevious: 'R',
      shortcutRegionMain: 'm',
      shortcutRegionNavigation: 'n',
      shortcutRegionComplementary: 'c',

      shortcutsInfoLabel:          'Keyboard Shortcuts',
      shortcutsGroupEnabledLabel:  'Shortcuts: Enabled',
      shortcutsGroupDisabledLabel: 'Shortcuts: Disabled',
      shortcutsToggleEnableLabel:  'Enable shortcuts',
      shortcutsToggleDisableLabel: 'Disable shortcuts',

      aboutSupported: 'true',
      aboutInfoLabel: `About SkipTo.js`,
      aboutHappy: `Happy Skipping!`,
      aboutVersion: 'Version %v', // %v is replaced by the version number
      aboutCopyright: 'BSD License, Copyright 2021-2026',
      aboutDescLabel: 'Purpose',
      aboutDesc: 'SkipTo.js is a free and open source utility to support the WCAG 2.4.1 Bypass Block requirement.  ',
      aboutPrivacyLabel: 'Privacy',
      aboutPrivacy: 'SkipTo.js does not collect or store any information about users or work with any other parties to collect or share user browsing information.',
      aboutShortcutLabel : 'Keyboard Shortcut',
      aboutShortcut :'Opens the SkipTo.js menu and focuses the first menu item.',


      closeLabel: 'Close',
      moreInfoLabel: 'More Information',
      msgKey: 'Key',
      msgDescription: 'Description',

      msgNextRegion:           'Next region',
      msgPreviousRegion:       'Previous region',
      msgRegionIsHidden:       'Region is hidden',
      msgMainRegions:          'Main regions',
      msgNavigationRegions:    'Navigation regions',
      msgComplementaryRegions: 'Complementary regions',

      msgNextHeading:     'Next heading',
      msgPreviousHeading: 'Previous heading',
      msgHeadingIsHidden: 'Heading is hidden',

      msgHeadingLevel: 'Level #',
      msgH1Headings: 'Level 1 headings',
      msgH2Headings: 'Level 2 headings',
      msgH3Headings: 'Level 3 headings',
      msgH4Headings: 'Level 4 headings',
      msgH5Headings: 'Level 5 headings',
      msgH6Headings: 'Level 6 headings',

      // Messages for navigation

      msgElementIsHidden: 'Element is hidden',
      msgMessageLabel: 'SkipTo.js Message',

      msgNoMoreRegions: 'No more regions',
      msgNoRegionsFound: 'No %r regions found',
      msgNoMoreHeadings: 'No more headings',
      msgNoHeadingsLevelFound: 'No level %h headings found',

      // Menu labels and messages
      menuButtonLabel: 'Menu Button',
      menuLabel: 'Landmarks and Headings',
      landmarkGroupLabel: 'Landmark Regions',
      headingGroupLabel: 'Headings',
      headingMainGroupLabel: 'Headings in Main Region',
      headingLevelLabel: 'Heading level',
      mainLabel: 'main',
      searchLabel: 'search',
      navLabel: 'navigation',
      regionLabel: 'region',
      asideLabel: 'complementary',
      footerLabel: 'contentinfo',
      headerLabel: 'banner',
      formLabel: 'form',
      msgNoLandmarksFound: 'No landmarks found',
      msgNoHeadingsFound: 'No headings found',

      // Selectors for landmark and headings sections
      landmarks: 'main search navigation complementary',
      headings: 'h1 h2',

      // Highlight options
      highlightTarget:      'instant', // options: 'instant' (default), 'smooth' and 'auto'
      highlightBorderSize:  'small', // options: 'small' (default), 'medium', 'large', 'x-large'
      highlightBorderStyle: 'solid', // options: 'solid' (default), 'dotted', 'dashed'

      // Hidden heading when highlighting
      hiddenTextColor: '#000000',
      hiddenTextDarkColor: '#000000',
      hiddenBackgroundColor: '#ffcc00',
      hiddenBackgroundDarkColor: '#ffcc00',

      //Dialog styling
      dialogTextColor: '#000000',
      dialogTextDarkColor: '#ffffff',
      dialogBackgroundColor: '#ffffff',
      dialogBackgroundDarkColor: '#000000',
      dialogBackgroundTitleColor: '#eeeeee',
      dialogBackgroundTitleDarkColor: '#013c93',

      // Place holders for configuration
      colorTheme: '',
      fontFamily: '',
      fontSize: '',
      positionLeft: '',
      menuTextColor: '',
      menuBackgroundColor: '',
      menuitemFocusTextColor: '',
      menuitemFocusBackgroundColor: '',
      focusBorderColor: '',
      buttonTextColor: '',
      buttonBackgroundColor: '',
      menuTextDarkColor: '',
      menuBackgroundDarkColor: '',
      menuitemFocusTextDarkColor: '',
      menuitemFocusBackgroundDarkColor: '',
      focusBorderDarkColor: '',
      buttonTextDarkColor: '',
      buttonBackgroundDarkColor: '',
      zIndex: '',
      zHighlight: ''
    };

    // Labels and messages in the language of the page, if translated
    Object.assign(this.config, getTranslation(document.documentElement.lang));
  }

  static get observedAttributes() {
    return [
      ATTR_SKIP_TO_DATA,
      "setfocus",
      "type",
      "shortcuts",
      "about"
      ];
  }

  attributeChangedCallback(name, oldValue, newValue) {

    if (name === ATTR_SKIP_TO_DATA && newValue) {
      this.config = this.setupConfigFromDataAttribute(this.config, newValue);
      if (newValue.length > 48) {
        this.removeAttribute(ATTR_SKIP_TO_DATA);
      }
    }

    if (name === 'type') {
      if (newValue === 'extension') {
        this.config.shortcuts = 'enabled';
      }
    }

    if (name === 'shortcuts') {
      if (newValue.trim().toLowerCase() === 'enable') {
        this.config.shortcuts = 'enabled';
      }
      else {
        this.config.shortcuts = 'disabled';
      }
    }

    if (name === 'about') {
      if (newValue.trim().toLowerCase() === 'true') {
        this.config.aboutSupported = 'true';
      }
      else {
        this.config.aboutSupported = 'false';
      }
    }

    if (name === 'setfocus') {
      switch (newValue.trim().toLowerCase()) {

        case 'button':
          this.buttonSkipTo.closePopup();
          this.buttonSkipTo.buttonNode.focus();
          break;

        case 'menu':
          this.buttonSkipTo.openPopup();
          this.buttonSkipTo.setFocusToFirstMenuitem();
          break;

        default:
          this.buttonSkipTo.closePopup();
          document.body.focus();
          break;
      }
    }


  }

  /*
   * @method init
   *
   * @desc Initializes the skipto button and menu with default and user
   *       defined options
   *
   * @param  {object} globalConfig - Reference to configuration object
   *                                 can be undefined
   */
  init(globalConfig=false) {
    if (!this.initialized) {
      this.initialized = true;

      if (globalConfig) {
        this.config = this.setupConfigFromGlobal(this.config, globalConfig);
      }

      // Check for data-skipto attribute values for configuration
      const configElem = document.querySelector(`[${ATTR_SKIP_TO_DATA}]`);
      if (configElem) {
        const params = configElem.getAttribute(ATTR_SKIP_TO_DATA);
        this.config  = this.setupConfigFromDataAttribute(this.config, params);
      }

      // Add skipto style sheet to document
      this.buttonSkipTo = new SkiptoMenuButton(this);
      renderStyleElement(this.shadowRoot, this.config, globalConfig);

      // Add landmark and heading info to DOM elements for keyboard navigation
      // if using bookmarklet or extension
      if (!globalConfig) {
        getLandmarksAndHeadings(this.config, this.skipToId);
        monitorKeyboardFocus();
      }

      // Position hide button after all styling updates
      this.buttonSkipTo.positionHideButton();
    }
  }

 /*
   * @method setupConfigFromGlobal
   *
   * @desc Get configuration information from author configuration to change
   *       default settings
   *
   * @param  {object}  config       - Javascript object with default configuration information
   * @param  {object}  globalConfig - Javascript object with configuration information oin a global variable
   */
  setupConfigFromGlobal(config, globalConfig) {
    let authorConfig = {};
    // Support version 4.1 configuration object structure
    // If found use it
    if ((typeof globalConfig.settings === 'object') &&
        (typeof globalConfig.settings.skipTo === 'object')) {
      authorConfig = globalConfig.settings.skipTo;
    }
    else {
      // Version 5.0 removes the requirement for the "settings" and "skipto" properties
      // to reduce the complexity of configuring skipto
      if (typeof globalConfig === 'object') {
        authorConfig = globalConfig;
      }
    }

    for (const name in authorConfig) {
      //overwrite values of our local config, based on the external config
      if ((typeof config[name] !== 'undefined') &&
         ((typeof authorConfig[name] === 'string') &&
          (authorConfig[name].length > 0 ) ||
         typeof authorConfig[name] === 'boolean')
        ) {
        config[name] = authorConfig[name];
      } else {
        console.warn('[SkipTo]: Unsupported or deprecated configuration option in global configuration object: ' + name);
      }
    }

    return config;
  }

  /*
   * @method setupConfigFromDataAttribute
   *
   * @desc Update configuration information from author configuration to change
   *       default settings
   *
   * @param  {Object}  config - Object with SkipTo.js configuration information
   * @param  {String}  params - String with configuration information
   */
  setupConfigFromDataAttribute(config, params) {
    let dataConfig = {};

    if (params) {
      const values = params.split(';');
      values.forEach( v => {
        const index = v.indexOf(':');
        let prop  = v.substring(0,index);
        let value = v.substring(index+1);
        if (prop) {
          prop = prop.trim();
        }
        if (value) {
          value = value.trim();
        }
        if (prop && value) {
          dataConfig[prop] = value;
        }
      });
    }

    for (const name in dataConfig) {
      //overwrite values of our local config, based on the external config
      if ((typeof config[name] !== 'undefined') &&
         ((typeof dataConfig[name] === 'string') &&
          (dataConfig[name].length > 0 ) ||
         typeof dataConfig[name] === 'boolean')
        ) {
        config[name] = dataConfig[name];
      } else {
        console.warn('[SkipTo]: Unsupported or deprecated configuration option in data-skipto attribute: ' + name);
      }
    }


    if (this.buttonSkipTo) {
      renderStyleElement(this.shadowRoot, config);
      this.buttonSkipTo.updateLabels(config);
      this.buttonSkipTo.setDisplayOption(config['displayOption']);
    }

    return config;
  }

  /*
   * @method supportShortcuts
   *
   * @desc  Set suuportShortcuts configuration property
   *
   * @param  {Boolean}  value - If true support keyboard shortcuts, otherwise disable
   */
  supportShortcuts(value) {
    if (value) {
      this.config.shortcutsSupported = 'true';
      this.config.shortcuts = 'enabled';
    }
    else {
      this.config.shortcutsSupported = 'false';
      this.config.shortcuts = 'disabled';
    }
  }

 /*
   *   @method highlight
   *
   *   @desc  Highlights the element on the page when highlighting
   *          is enabled (NOTE: Highlight is enabled by default)
   *
   *   @param {Object}  elem            : DOM node of element to highlight
   *   @param {String}  info            : Information about target
   *   @param {Boolean} force           : If true override isRduced
   */

  highlight(elem, info='', force=false) {
    this.buttonSkipto.highlight(elem, info, force);
  }

  /*
   *   @method removeHighlight
   *
   *   @desc  Hides the highlight element on the page
   */
  removeHighlight() {
    this.buttonSkipto.removeHighlight();
  }

}
