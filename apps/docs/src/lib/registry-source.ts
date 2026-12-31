/**
 * Manual-install source for docs pages, read from the built registry items in
 * apps/registry-public/public/r so the code shown can never drift from what
 * `aether-ui add` installs. Rebuild the registry after changing a component.
 */
import alertDialog from "../../../registry-public/public/r/alert-dialog.json"
import animatedNumber from "../../../registry-public/public/r/animated-number.json"
import button from "../../../registry-public/public/r/button.json"
import floatingDock from "../../../registry-public/public/r/floating-dock.json"
import heatmap from "../../../registry-public/public/r/heatmap.json"
import statusDot from "../../../registry-public/public/r/status-dot.json"
import passwordField from "../../../registry-public/public/r/password-field.json"
import passwordStrength from "../../../registry-public/public/r/password-strength.json"
import priorityBars from "../../../registry-public/public/r/priority-bars.json"
import segmentedControl from "../../../registry-public/public/r/segmented-control.json"
import socialButton from "../../../registry-public/public/r/social-button.json"
import tag from "../../../registry-public/public/r/tag.json"
import timeSlots from "../../../registry-public/public/r/time-slots.json"
import timelineScrubber from "../../../registry-public/public/r/timeline-scrubber.json"
import uptimeBar from "../../../registry-public/public/r/uptime-bar.json"
import carousel from "../../../registry-public/public/r/carousel.json"
import chart from "../../../registry-public/public/r/chart.json"
import datePicker from "../../../registry-public/public/r/date-picker.json"
import dialog from "../../../registry-public/public/r/dialog.json"
import dropdownMenu from "../../../registry-public/public/r/dropdown-menu.json"
import inputGroup from "../../../registry-public/public/r/input-group.json"
import inputOtp from "../../../registry-public/public/r/input-otp.json"
import menubar from "../../../registry-public/public/r/menubar.json"
import navigationMenu from "../../../registry-public/public/r/navigation-menu.json"
import resizable from "../../../registry-public/public/r/resizable.json"
import sheet from "../../../registry-public/public/r/sheet.json"
import sidebar from "../../../registry-public/public/r/sidebar.json"
import toast from "../../../registry-public/public/r/toast.json"
import buttonGroup from "../../../registry-public/public/r/button-group.json"
import input from "../../../registry-public/public/r/input.json"
import textarea from "../../../registry-public/public/r/textarea.json"
import label from "../../../registry-public/public/r/label.json"
import checkbox from "../../../registry-public/public/r/checkbox.json"
import radioGroup from "../../../registry-public/public/r/radio-group.json"
import switchItem from "../../../registry-public/public/r/switch.json"
import slider from "../../../registry-public/public/r/slider.json"
import select from "../../../registry-public/public/r/select.json"
import combobox from "../../../registry-public/public/r/combobox.json"
import toggle from "../../../registry-public/public/r/toggle.json"
import toggleGroup from "../../../registry-public/public/r/toggle-group.json"
import calendar from "../../../registry-public/public/r/calendar.json"
import tooltip from "../../../registry-public/public/r/tooltip.json"
import hoverCard from "../../../registry-public/public/r/hover-card.json"
import contextMenu from "../../../registry-public/public/r/context-menu.json"
import sonner from "../../../registry-public/public/r/sonner.json"
import tabs from "../../../registry-public/public/r/tabs.json"
import accordion from "../../../registry-public/public/r/accordion.json"
import collapsible from "../../../registry-public/public/r/collapsible.json"
import alert from "../../../registry-public/public/r/alert.json"
import badge from "../../../registry-public/public/r/badge.json"
import avatar from "../../../registry-public/public/r/avatar.json"
import pagination from "../../../registry-public/public/r/pagination.json"
import progress from "../../../registry-public/public/r/progress.json"
import skeleton from "../../../registry-public/public/r/skeleton.json"
import separator from "../../../registry-public/public/r/separator.json"
import kbd from "../../../registry-public/public/r/kbd.json"
import scrollArea from "../../../registry-public/public/r/scroll-area.json"
import table from "../../../registry-public/public/r/table.json"
import card from "../../../registry-public/public/r/card.json"
import autocomplete from "../../../registry-public/public/r/autocomplete.json"
import descriptionList from "../../../registry-public/public/r/description-list.json"
import numberInput from "../../../registry-public/public/r/number-input.json"
import timePicker from "../../../registry-public/public/r/time-picker.json"
import tree from "../../../registry-public/public/r/tree.json"

interface RegistryItemJson {
  files: { content: string }[]
}

function toManualSource(item: RegistryItemJson): string {
  return item.files
    .map((file) => file.content)
    .join("\n")
    .replaceAll('"@aetherstack/utils"', '"@/lib/utils"')
}

export const ALERT_DIALOG_SOURCE = toManualSource(alertDialog)

export const ANIMATED_NUMBER_SOURCE = toManualSource(animatedNumber)

export const BUTTON_SOURCE = toManualSource(button)

export const FLOATING_DOCK_SOURCE = toManualSource(floatingDock)

export const HEATMAP_SOURCE = toManualSource(heatmap)

export const STATUS_DOT_SOURCE = toManualSource(statusDot)

export const TAG_SOURCE = toManualSource(tag)

export const TIME_SLOTS_SOURCE = toManualSource(timeSlots)

export const TIMELINE_SCRUBBER_SOURCE = toManualSource(timelineScrubber)

export const PASSWORD_FIELD_SOURCE = toManualSource(passwordField)

export const PASSWORD_STRENGTH_SOURCE = toManualSource(passwordStrength)

export const PRIORITY_BARS_SOURCE = toManualSource(priorityBars)

export const SEGMENTED_CONTROL_SOURCE = toManualSource(segmentedControl)

export const SOCIAL_BUTTON_SOURCE = toManualSource(socialButton)

export const UPTIME_BAR_SOURCE = toManualSource(uptimeBar)

export const CAROUSEL_SOURCE = toManualSource(carousel)

export const CHART_SOURCE = toManualSource(chart)

export const DATE_PICKER_SOURCE = toManualSource(datePicker)

export const DIALOG_SOURCE = toManualSource(dialog)

export const DROPDOWN_MENU_SOURCE = toManualSource(dropdownMenu)

export const INPUT_GROUP_SOURCE = toManualSource(inputGroup)

export const INPUT_OTP_SOURCE = toManualSource(inputOtp)

export const MENUBAR_SOURCE = toManualSource(menubar)

export const NAVIGATION_MENU_SOURCE = toManualSource(navigationMenu)

export const RESIZABLE_SOURCE = toManualSource(resizable)

export const SHEET_SOURCE = toManualSource(sheet)

export const SIDEBAR_SOURCE = toManualSource(sidebar)

export const TOAST_SOURCE = toManualSource(toast)

export const BUTTON_GROUP_SOURCE = toManualSource(buttonGroup)

export const INPUT_SOURCE = toManualSource(input)

export const TEXTAREA_SOURCE = toManualSource(textarea)

export const LABEL_SOURCE = toManualSource(label)

export const CHECKBOX_SOURCE = toManualSource(checkbox)

export const RADIO_GROUP_SOURCE = toManualSource(radioGroup)

export const SWITCH_SOURCE = toManualSource(switchItem)

export const SLIDER_SOURCE = toManualSource(slider)

export const SELECT_SOURCE = toManualSource(select)

export const COMBOBOX_SOURCE = toManualSource(combobox)

export const TOGGLE_SOURCE = toManualSource(toggle)

export const TOGGLE_GROUP_SOURCE = toManualSource(toggleGroup)

export const CALENDAR_SOURCE = toManualSource(calendar)

export const TOOLTIP_SOURCE = toManualSource(tooltip)

export const HOVER_CARD_SOURCE = toManualSource(hoverCard)

export const CONTEXT_MENU_SOURCE = toManualSource(contextMenu)

export const SONNER_SOURCE = toManualSource(sonner)

export const TABS_SOURCE = toManualSource(tabs)

export const ACCORDION_SOURCE = toManualSource(accordion)

export const COLLAPSIBLE_SOURCE = toManualSource(collapsible)

export const ALERT_SOURCE = toManualSource(alert)

export const BADGE_SOURCE = toManualSource(badge)

export const AVATAR_SOURCE = toManualSource(avatar)

export const PAGINATION_SOURCE = toManualSource(pagination)

export const PROGRESS_SOURCE = toManualSource(progress)

export const SKELETON_SOURCE = toManualSource(skeleton)

export const SEPARATOR_SOURCE = toManualSource(separator)

export const KBD_SOURCE = toManualSource(kbd)

export const SCROLL_AREA_SOURCE = toManualSource(scrollArea)

export const TABLE_SOURCE = toManualSource(table)

export const CARD_SOURCE = toManualSource(card)
export const AUTOCOMPLETE_SOURCE = toManualSource(autocomplete)
export const DESCRIPTION_LIST_SOURCE = toManualSource(descriptionList)
export const NUMBER_INPUT_SOURCE = toManualSource(numberInput)
export const TIME_PICKER_SOURCE = toManualSource(timePicker)
export const TREE_SOURCE = toManualSource(tree)
