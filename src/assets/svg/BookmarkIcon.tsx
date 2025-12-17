import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const BookmarkIcon = (props: SvgProps) => (
  <Svg width={13} height={15} fill="none" viewBox="0 0 13 15" {...props}>
    <Path
      stroke="#606161"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      d="M10.658.438a.933.933 0 0 1 .935.939V13.88a.64.64 0 0 1-.638.641h-.003a.706.706 0 0 1-.502-.21c-.62-.62-2.448-2.456-3.203-3.213a1.122 1.122 0 0 0-1.594 0c-.758.759-2.595 2.603-3.208 3.22a.693.693 0 0 1-.49.204.649.649 0 0 1-.649-.65V1.377a.94.94 0 0 1 .936-.939h8.416Z"
    />
  </Svg>
);
export default BookmarkIcon;
