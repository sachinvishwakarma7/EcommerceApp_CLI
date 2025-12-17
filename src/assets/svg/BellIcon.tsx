import * as React from 'react';
import Svg, { Circle, Path, SvgProps } from 'react-native-svg';
const BellIcon = (props: SvgProps) => (
  <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" {...props}>
    <Path
      d="M15.8333 6.66667C15.8333 5.34059 15.3065 4.06882 14.3688 3.13113C13.4311 2.19345 12.1593 1.66667 10.8333 1.66667C9.50717 1.66667 8.2354 2.19345 7.29772 3.13113C6.36004 4.06882 5.83325 5.34059 5.83325 6.66667C5.83325 12.5 3.33325 14.1667 3.33325 14.1667H18.3333C18.3333 14.1667 15.8333 12.5 15.8333 6.66667Z"
      stroke={props.color ? props.color : '#fff'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12.2749 17.5C12.1284 17.7526 11.9181 17.9622 11.6651 18.1079C11.4121 18.2537 11.1253 18.3304 10.8333 18.3304C10.5413 18.3304 10.2544 18.2537 10.0014 18.1079C9.7484 17.9622 9.53811 17.7526 9.3916 17.5"
      stroke={props.color ? props.color : '#fff'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Circle cx={15} cy={3} r={2} fill="#386AB3" />
  </Svg>
);
export default BellIcon;
