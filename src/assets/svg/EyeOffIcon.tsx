import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

const EyeOffIcon = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      fill="#000"
      d="M2.1 3.51a.75.75 0 0 1 1.06 0l17.34 17.34a.75.75 0 1 1-1.06 1.06l-2.23-2.23C15.99 21.12 13.98 22 12 22c-5.25 0-9.61-3.43-11.52-8.24a.996.996 0 0 1 0-.75c1.06-2.61 2.94-4.77 5.28-6.12L2.1 4.57a.75.75 0 0 1 0-1.06ZM12 4c5.25 0 9.61 3.43 11.52 8.24a.996.996 0 0 1 0 .75c-.89 2.2-2.3 4.08-4.06 5.45L6.8 5.39C8.34 4.51 10.14 4 12 4Zm0 5a3 3 0 0 0-3 3c0 .49.13.95.35 1.35l4-4A2.987 2.987 0 0 0 12 9Zm0 6a3 3 0 0 0 3-3c0-.49-.13-.95-.35-1.35l-4 4c.4.22.86.35 1.35.35Z"
    />
  </Svg>
);

export default EyeOffIcon;
