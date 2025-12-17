import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const CtcIcon = (props: SvgProps) => (
  <Svg
    width={19}
    height={13}
    fill="none"
    {...props}
  >
    <Path
      fill="#747474"
      d="M0 0h18.333v12.222H0V0Zm9.167 3.056a3.056 3.056 0 1 1 0 6.111 3.056 3.056 0 0 1 0-6.111ZM4.074 2.037a2.037 2.037 0 0 1-2.037 2.037v4.074a2.037 2.037 0 0 1 2.037 2.037H14.26a2.037 2.037 0 0 1 2.037-2.037V4.074a2.037 2.037 0 0 1-2.037-2.037H4.074Z"
    />
  </Svg>
)
export default CtcIcon
