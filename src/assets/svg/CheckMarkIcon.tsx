import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
const CheckMarkIcon = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill={props.fill || 'none'}
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M20.9556 5.90223L9.05063 19.5079L3.04199 13.4992L4.5004 12.0408L8.95017 16.4906L19.4034 4.54407L20.9556 5.90223Z"
      fill={props.fill || '#1D4ED8'}
    />
  </Svg>
);
export default CheckMarkIcon;
