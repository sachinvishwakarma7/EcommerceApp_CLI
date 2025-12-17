import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const Univercity = (props: SvgProps) => (
  <Svg
    width={22}
    height={25}
    fill="none"
    {...props}
  >
    <Path
      fill="#747474"
      d="M20.754 11.455v-.75h-1.5v.75h1.5Zm-1.5 5a.75.75 0 1 0 1.5 0h-1.5Zm.75-5h-.75v5h1.5v-5h-.75Z"
    />
    <Path
      stroke="#747474"
      strokeWidth={1.5}
      d="M5.004 12.455v7.27a9.132 9.132 0 0 0 12 0v-7.27"
    />
    <Path
      stroke="#747474"
      strokeWidth={1.5}
      d="M13.393 14.563a5.253 5.253 0 0 1-4.778 0l-6.966-3.56 6.967-3.558a5.25 5.25 0 0 1 4.776 0l6.967 3.558-6.966 3.56Z"
    />
  </Svg>
)
export default Univercity
