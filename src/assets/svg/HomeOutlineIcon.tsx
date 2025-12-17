import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const HomeOutlineIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      stroke="#A7AEC1"
      d="M9.096 3.315c1.254-.971 3.239-1.08 4.627-.286l.27.17 5.76 4.03c.47.33.913.868 1.24 1.495.328.627.517 1.3.517 1.876v6.78a4.122 4.122 0 0 1-4.12 4.12H6.61a4.13 4.13 0 0 1-4.12-4.13v-6.9l.008-.205c.036-.489.2-1.044.46-1.574.299-.606.703-1.134 1.13-1.467l5.008-3.91ZM12 13.75c-.686 0-1.25.564-1.25 1.25v3c0 .686.564 1.25 1.25 1.25s1.25-.564 1.25-1.25v-3c0-.686-.564-1.25-1.25-1.25Z"
    />
  </Svg>
);
export default HomeOutlineIcon;
