import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const BackIcon = (props: SvgProps) => (
  <Svg width={20} height={20} fill="none" {...props}>
    <Path
      stroke="#B8B6B6"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12.813 4.375 7.186 10l5.625 5.625"
    />
  </Svg>
);
export default BackIcon;
