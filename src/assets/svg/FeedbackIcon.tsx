import * as React from 'react';
import Svg, { Mask, Path, G, SvgProps } from 'react-native-svg';
const FeedbackIcon = (props: SvgProps) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <Mask
      id="mask0_603_501"
      style={{
        maskType: 'luminance',
      }}
      maskUnits="userSpaceOnUse"
      x={0}
      y={0}
      width={24}
      height={24}
    >
      <Path d="M0 5.72205e-06H24V24H0V5.72205e-06Z" fill="white" />
    </Mask>
    <G mask="url(#mask0_603_501)">
      <Path
        d="M18.5156 11.9531V20.0156C18.5156 20.7923 17.886 21.4219 17.1094 21.4219H3.51563L0.703125 23.2969V9.70313C0.703125 8.9265 1.33275 8.29688 2.10938 8.29688H11.1094"
        stroke="#386AB3"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M20.0156 4.45313V2.10938C20.0156 1.33275 19.386 0.703128 18.6094 0.703128C17.8328 0.703128 17.2031 1.33275 17.2031 2.10938V2.68524C17.2031 3.73167 16.5094 4.65136 15.5033 4.9388L13.9219 5.39063V10.3125C14.5016 11.3271 15.5805 11.9531 16.749 11.9531H21.4219C22.4574 11.9531 23.2969 11.1137 23.2969 10.0781V6.32813C23.2969 5.29256 22.4574 4.45313 21.4219 4.45313H20.0156Z"
        stroke="#386AB3"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M11.1094 11.9531H13.9219V4.45313H11.1094V11.9531Z"
        stroke="#386AB3"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3.51562 12.5156H8.20313"
        stroke="#386AB3"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3.51562 15.3281H15.7031"
        stroke="#386AB3"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3.51562 18.1406H15.7031"
        stroke="#386AB3"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  </Svg>
);
export default FeedbackIcon;
