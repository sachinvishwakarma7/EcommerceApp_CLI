import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
const ClockOutlineIcon = (props: SvgProps) => (
  <Svg width={17} height={17} viewBox="0 0 17 17" fill="none" {...props}>
    <Path
      d="M8.49967 15.1667C12.1816 15.1667 15.1663 12.1819 15.1663 8.50001C15.1663 4.81811 12.1816 1.83334 8.49967 1.83334C4.81778 1.83334 1.83301 4.81811 1.83301 8.50001C1.83301 12.1819 4.81778 15.1667 8.49967 15.1667Z"
      stroke={props.stroke || '#555555'}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8.5 5.16666V8.49999L11 9.74999"
      stroke={props.stroke || '#555555'}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default ClockOutlineIcon;
