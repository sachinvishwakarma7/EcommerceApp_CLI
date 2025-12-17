import * as React from 'react';
import Svg, {SvgProps, G, Path} from 'react-native-svg';
const ResendIcon = (props: SvgProps) => (
  <Svg width={18} height={17} {...props}>
    <G
      fill="none"
      stroke="#09f"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}>
      <Path d="M16.084 3.206v2.941h-3.308" data-name="Path 11725" />
      <Path
        d="m15.715 5.9-.816-.816A7.271 7.271 0 0 0 8.365 1a7.352 7.352 0 1 0 6.926 9.8"
        data-name="Path 11726"
      />
    </G>
  </Svg>
);
export default ResendIcon;
