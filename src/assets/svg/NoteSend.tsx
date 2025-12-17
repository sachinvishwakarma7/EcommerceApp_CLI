import * as React from "react"
import Svg, { SvgProps, G, Path, Defs, ClipPath } from "react-native-svg"
const NoteSend = (props: SvgProps) => (
  <Svg
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#4C4C4C"
        d="M14.867 9.024a1.145 1.145 0 0 0 0-2.048L2.16.624C1.255.172.25 1.03.556 1.994L2.3 7.5H8a.5.5 0 0 1 0 1H2.3L.556 14.006c-.306.965.699 1.822 1.604 1.37l12.707-6.352Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h16v16H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default NoteSend
