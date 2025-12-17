import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const WorkFilledIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      fill="#386AB3"
      d="M19.907 14.361h-5.798v2.1H9.891v-2.1H4.093c-1.624 0-3.085-.783-4.093-2.026V24h24V12.335c-1.008 1.243-2.47 2.026-4.093 2.026Z"
    />
    <Path
      fill="#386AB3"
      d="M4.093 12.805h5.798v-2.048h4.218v2.048h5.798c2.255 0 4.09-2.028 4.093-4.523V4.258h-6.652v-.545C17.348 1.666 15.843 0 13.993 0h-3.986c-1.85 0-3.355 1.666-3.355 3.713v.545H0v4.026c.004 2.494 1.839 4.521 4.093 4.521Zm3.965-9.092c0-1.19.874-2.157 1.95-2.157h3.985c1.075 0 1.95.967 1.95 2.157v.545H8.057v-.545Z"
    />
    <Path fill="#386AB3" d="M12.703 12.312h-1.406v2.594h1.406v-2.594Z" />
  </Svg>
);
export default WorkFilledIcon;
