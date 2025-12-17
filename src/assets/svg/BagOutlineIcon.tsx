import * as React from 'react';
import Svg, { Rect, Path, SvgProps } from 'react-native-svg';
const BagOutlineIcon = (props: SvgProps) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <Rect
      x={2.75}
      y={6.75}
      width={18.5}
      height={14.5}
      rx={3.25}
      stroke="#386AB3"
      strokeWidth={1.5}
    />
    <Rect
      x={2.75}
      y={6.75}
      width={18.5}
      height={7.5}
      rx={3.25}
      stroke="#386AB3"
      strokeWidth={1.5}
    />
    <Path
      d="M9 15V16"
      stroke="#386AB3"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path
      d="M15 15V16"
      stroke="#386AB3"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path
      d="M16 7V7C16 4.79086 14.2091 3 12 3V3C9.79086 3 8 4.79086 8 7V7"
      stroke="#386AB3"
      strokeWidth={1.5}
    />
  </Svg>
);
export default BagOutlineIcon;
