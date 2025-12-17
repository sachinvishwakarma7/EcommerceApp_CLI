import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
/* SVGR has dropped some elements not supported by react-native-svg: title */
const DownArrow = (props: SvgProps) => (
  <Svg
    fill={props.fill || '#606161'}
    width="12px"
    height="12px"
    viewBox="0 0 32 32"
    {...props}
  >
    <Path d="M11.125 16.313l7.688-7.688 3.594 3.719-11.094 11.063-11.313-11.313 3.5-3.531z" />
  </Svg>
);
export default DownArrow;
