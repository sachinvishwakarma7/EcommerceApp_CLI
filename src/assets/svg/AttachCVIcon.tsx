import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
const AttachCVIcon = (props: SvgProps) => (
  <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" {...props}>
    <Path
      d="M1.66797 7.16663C1.66797 5.50977 3.01111 4.16663 4.66797 4.16663H5.33463C6.20012 4.16663 7.04225 4.44734 7.73463 4.96663L8.93463 5.86663C9.62702 6.38591 10.4692 6.66663 11.3346 6.66663H15.3346C16.9915 6.66663 18.3346 8.00977 18.3346 9.66663V15.3333C18.3346 16.9901 16.9915 18.3333 15.3346 18.3333H4.66797C3.01111 18.3333 1.66797 16.9901 1.66797 15.3333V7.16663Z"
      stroke="black"
      strokeWidth={1.5}
    />
    <Path
      d="M5 4.16663H11.7329C12.8246 4.16663 13.8688 4.61283 14.6234 5.40174L15.8333 6.66663"
      stroke="black"
      strokeWidth={1.5}
    />
    <Path
      d="M12.357 12.357L10.3536 10.3536C10.1583 10.1583 9.84171 10.1583 9.64645 10.3536L7.64298 12.357"
      stroke="black"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path
      d="M10 10.8334V15"
      stroke="black"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </Svg>
);
export default AttachCVIcon;
