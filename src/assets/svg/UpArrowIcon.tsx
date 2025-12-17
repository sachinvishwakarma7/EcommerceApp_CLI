import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg';
const UpArrowIcon = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={26}
    height={26}
    viewBox="0 0 26 26"
    fill="none"
    {...props}
  >
    <G clipPath="url(#clip0_257_309)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.1482 8.60166C13.8435 8.29735 13.4305 8.12642 12.9999 8.12642C12.5693 8.12642 12.1562 8.29735 11.8516 8.60166L5.72206 14.729C5.41736 15.0338 5.24624 15.4472 5.24634 15.8783C5.24644 16.3093 5.41776 16.7226 5.7226 17.0273C6.02744 17.332 6.44085 17.5031 6.87186 17.503C7.30287 17.5029 7.71619 17.3316 8.02089 17.0267L12.9999 12.0477L17.9789 17.0267C18.2852 17.3229 18.6956 17.4869 19.1217 17.4834C19.5478 17.4799 19.9554 17.3092 20.2569 17.008C20.5583 16.7069 20.7294 16.2994 20.7333 15.8733C20.7372 15.4473 20.5736 15.0367 20.2777 14.7301L14.1493 8.60058L14.1482 8.60166Z"
        fill="black"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_257_309">
        <Rect
          width={26}
          height={26}
          fill="white"
          transform="matrix(1 0 0 -1 0 26)"
        />
      </ClipPath>
    </Defs>
  </Svg>
);
export default UpArrowIcon;
