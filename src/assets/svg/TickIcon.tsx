import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
const TickIcon = (props: SvgProps) => (
  <Svg
    width="11px"
    height="11px"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M4.89163 13.2687L9.16582 17.5427L18.7085 8"
      stroke="#ffffff"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default TickIcon;
