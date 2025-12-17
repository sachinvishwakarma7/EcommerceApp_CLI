import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

interface CloseIconProps {
  width?: number;
  height?: number;
  color?: string;
  style?: any;
}

const CloseIcon: React.FC<CloseIconProps> = ({
  width = 14,
  height = 14,
  color = '#000',
  style,
  ...rest
}) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 14 14"
    style={style}
    {...rest}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.10526 7L14 12.8947L12.8947 14L7 8.10526L1.10526 14L0 12.8947L5.89474 7L0 1.10526L1.10526 0L7 5.89474L12.8947 0L14 1.10526L8.10526 7Z"
      fill={color}
    />
  </Svg>
);

export default CloseIcon;
