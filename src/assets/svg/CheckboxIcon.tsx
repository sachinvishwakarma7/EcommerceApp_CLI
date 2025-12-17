import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const CheckboxIcon = (props: SvgProps) => (
  <Svg width={13} height={13} fill="none" {...props}>
    <Path
      fill="#6E6E6E"
      d="M11.455 1.425v10.03H1.425V1.425h10.03Zm0-1.425H1.425C1.036 0 .701.14.421.42.14.702 0 1.037 0 1.426v10.03c0 .389.14.724.42 1.004.281.28.616.42 1.005.42h10.03c.389 0 .724-.14 1.004-.42.28-.28.421-.615.421-1.005V1.425c0-.389-.14-.724-.42-1.004C12.178.14 11.843 0 11.454 0Z"
    />
  </Svg>
);
export default CheckboxIcon;
