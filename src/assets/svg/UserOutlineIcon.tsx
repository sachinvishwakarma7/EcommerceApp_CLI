import * as React from 'react';
import Svg, { Circle, Path, SvgProps } from 'react-native-svg';
const UserOutlineIcon = (props: SvgProps) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <Circle cx={12} cy={12} r={9.25} stroke="#386AB3" strokeWidth={1.5} />
    <Circle cx={12} cy={9.38571} r={3.25} stroke="#386AB3" strokeWidth={1.5} />
    <Path
      d="M18.6154 18.5C17.1754 16.3872 14.7498 15 12.0001 15C9.25041 15 6.82474 16.3872 5.38477 18.5"
      stroke="#386AB3"
      strokeWidth={1.5}
    />
  </Svg>
);
export default UserOutlineIcon;
