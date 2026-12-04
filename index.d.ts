// Generated from colors.json by build.mjs — do not edit by hand.
export type Shade = "50" | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900";
export type Scale = Record<Shade, string>;
export type ScaleName = "charcoal" | "metal" | "haiti" | "purple" | "blueBerry" | "blue" | "sky" | "turquoise" | "persianGreen" | "pastelGreen" | "grass" | "carrot" | "orange" | "red" | "raspberry" | "fuchsia" | "charcoalDark" | "metalDark" | "haitiDark" | "purpleDark" | "blueBerryDark" | "blueDark" | "skyDark" | "turquoiseDark" | "persianGreenDark" | "pastelGreenDark" | "grassDark" | "carrotDark" | "orangeDark" | "redDark" | "raspberryDark" | "fuchsiaDark";

export interface Colors {
  white: string;
  black: string;
  charcoal: Scale;
  metal: Scale;
  haiti: Scale;
  purple: Scale;
  blueBerry: Scale;
  blue: Scale;
  sky: Scale;
  turquoise: Scale;
  persianGreen: Scale;
  pastelGreen: Scale;
  grass: Scale;
  carrot: Scale;
  orange: Scale;
  red: Scale;
  raspberry: Scale;
  fuchsia: Scale;
  charcoalDark: Scale;
  metalDark: Scale;
  haitiDark: Scale;
  purpleDark: Scale;
  blueBerryDark: Scale;
  blueDark: Scale;
  skyDark: Scale;
  turquoiseDark: Scale;
  persianGreenDark: Scale;
  pastelGreenDark: Scale;
  grassDark: Scale;
  carrotDark: Scale;
  orangeDark: Scale;
  redDark: Scale;
  raspberryDark: Scale;
  fuchsiaDark: Scale;
}

/** Best text color (white or black) for each shade, by WCAG 2 contrast. */
export type On = Record<ScaleName, Scale>;
/** WCAG 2 contrast ratios of each shade against white and black. */
export type Contrast = Record<ScaleName, Record<Shade, { white: number; black: number }>>;

export const colors: Colors;
export const on: On;
export const contrast: Contrast;
export default colors;
