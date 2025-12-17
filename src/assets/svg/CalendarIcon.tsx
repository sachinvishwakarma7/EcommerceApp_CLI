import * as React from 'react';
import Svg, { SvgProps, G, Mask, Path, Defs, ClipPath } from 'react-native-svg';
const CalendarIcon = (props: SvgProps) => (
  <Svg
    width={props.width ? props.width : 10}
    height={props.height ? props.height : 10}
    fill="none"
    viewBox="0 0 10 10"
    {...props}
  >
    <G clipPath="url(#a)">
      <Mask
        id="b"
        width={props.width ? props.width : 10}
        height={props.height ? props.height : 10}
        x={0}
        y={0}
        maskUnits="userSpaceOnUse"
        style={{
          maskType: 'luminance',
        }}
      >
        <Path fill="#fff" d="M0 0h10v10H0V0Z" />
      </Mask>
      <G fill={props.fill ? props.fill : '#606161'} mask="url(#b)">
        <Path d="M2.917 6.667a.417.417 0 1 0 0-.833.417.417 0 0 0 0 .833ZM5.417 6.25a.417.417 0 1 1-.834 0 .417.417 0 0 1 .834 0ZM7.083 6.667a.417.417 0 1 0 0-.833.417.417 0 0 0 0 .833Z" />
        <Path
          fillRule="evenodd"
          d="M2.917.834a.417.417 0 0 0-.834 0v.416H1.25C.56 1.25 0 1.81 0 2.5v5.834c0 .69.56 1.25 1.25 1.25h7.5c.69 0 1.25-.56 1.25-1.25V4.167a.417.417 0 0 0 0-.833V2.5c0-.69-.56-1.25-1.25-1.25h-.833V.834a.417.417 0 0 0-.834 0v.416H2.917V.834Zm5.833 1.25c.23 0 .417.186.417.416v.834H.833V2.5c0-.23.187-.416.417-.416h7.5ZM.833 8.334V4.167h8.334v4.167c0 .23-.187.416-.417.416h-7.5a.417.417 0 0 1-.417-.416Z"
          clipRule="evenodd"
        />
      </G>
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h10v10H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default CalendarIcon;
