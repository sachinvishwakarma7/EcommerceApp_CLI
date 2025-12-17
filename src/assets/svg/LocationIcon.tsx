import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const LocationIcon = (props: SvgProps) => (
  <Svg width={10} height={10} viewBox="0 0 10 10" fill="none" {...props}>
    <Path
      fill={props.fill ? props.fill : '#386AB3'}
      fillRule="evenodd"
      d="M7.465 8.674a15.545 15.545 0 0 1-1.277 1.08c-.447.328-1.18.328-1.626 0l.026.02c-.347-.262-.817-.64-1.303-1.1C2.328 7.768 1.238 6.48.96 5.073.399 2.226 2.673 0 5.375 0s4.975 2.226 4.414 5.073C9.512 6.48 8.422 7.768 7.465 8.674Zm-2.09-2.318c.977 0 1.769-.803 1.769-1.794s-.792-1.794-1.769-1.794c-.977 0-1.769.803-1.769 1.794 0 .99.792 1.794 1.769 1.794Z"
      clipRule="evenodd"
    />
  </Svg>
);
export default LocationIcon;
