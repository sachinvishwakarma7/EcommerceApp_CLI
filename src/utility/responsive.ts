import {Dimensions, PixelRatio} from 'react-native';

// Get device screen width and height
const {width, height} = Dimensions.get('window');

// Base values from a standard device (iPhone 11)
const BASE_WIDTH = 375; // Reference width
const BASE_HEIGHT = 812; // Reference height

// Calculate scaling factors
const scaleWidth = width / BASE_WIDTH;
const scaleHeight = height / BASE_HEIGHT;
const scale = Math.min(scaleWidth, scaleHeight);

/**
 * Responsive Font Size
 * @param {number} size - Base font size
 * @returns {number} - Scaled font size
 */

export const deviceHeight = Dimensions.get('screen').height;
export const deviceWidth = Dimensions.get('screen').width;

export const responsiveFont = (size: any) => {
  return Math.round(PixelRatio.roundToNearestPixel(size * scale));
};

/**
 * Responsive Width
 * @param {number} size - Base width
 * @returns {number} - Scaled width
 */
export const responsiveWidth = (size: any) => {
  return Math.round(width * (size / 100));
};

/**
 * Responsive Height
 * @param {number} size - Base height
 * @returns {number} - Scaled height
 */
export const responsiveHeight = (size: any) => {
  return Math.round(height * (size / 100));
};

/**
 * @param {number} size
 * @returns {number}
 */
export const responsiveSpacing = (size: any) => {
  return Math.round(size * scale);
};
