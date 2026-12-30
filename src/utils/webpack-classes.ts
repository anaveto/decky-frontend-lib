import { findClassModule } from '../class-mapper';

// Webpack builds of Steam still have the class modules, so their names are read from there
export const findWebpackClasses = (): any => {
  const achievementListClasses = findClassModule((m) => m.AchievementListItemBase && !m.Page);
  const quickAccessMenuClasses = findClassModule((m) => m.Title && m.QuickAccessMenu);
  const scrollPanelClasses = findClassModule((m) => m.ScrollPanel);
  return {
    achievementClasses: achievementListClasses,
    achievementListClasses,
    achievementPageClasses: findClassModule((m) => m.AchievementListItemBase && m.Page),
    appActionButtonClasses: findClassModule((m) => m.PlayButtonContainer),
    appDetailsClasses: findClassModule((m) => m.HeaderLoaded),
    basicAppDetailsSectionStylerClasses: findClassModule((m) => m.AppDetailsRoot),
    focusRingClasses: findClassModule((m) => m.FocusRingRoot),
    footerClasses: findClassModule((m) => m.QuickAccessFooter),
    gamepadDialogClasses: findClassModule((m) => m.GamepadDialogContent && !m.BindingButtons),
    gamepadLibraryClasses: findClassModule((m) => m.GamepadLibrary),
    gamepadSliderClasses: findClassModule((m) => m.SliderControlPanelGroup),
    libraryAssetImageClasses: findClassModule((m) => m.LongTitles && m.GreyBackground),
    mainBrowserClasses: findClassModule((m) => m.MainBrowserContainer),
    mainMenuAppRunningClasses: findClassModule((m) => m.AppRunningControls && m.OverlayAchievements),
    playSectionClasses: findClassModule((m) => m.PlayBarDetailLabel),
    quickAccessControlsClasses: findClassModule(
      (m) =>
        m.BatteryPercentageLabel &&
        m.PanelSection &&
        !m['vr-dashboard-bar-height'] &&
        !m.QuickAccessMenu &&
        !m.QuickAccess &&
        !m.PerfProfileInfo,
    ),
    quickAccessMenuClasses,
    scrollClasses: scrollPanelClasses,
    scrollPanelClasses,
    searchBarClasses: findClassModule((m) => m.SearchAndTitleContainer),
    staticClasses: quickAccessMenuClasses,
    steamSpinnerClasses: findClassModule((m) => m.SpinnerLoaderContainer),
    updaterFieldClasses: findClassModule((m) => m.OOBEUpdateStatusContainer),
    vrDashboardClasses: findClassModule((m) => m.DashboardBarPopupContents && m.DashboardBar),
    toastClasses: findClassModule((m) => m.ShortTemplate),
    tabsClasses: findClassModule((m) => m.GamepadTabbedPage),
  };
};
