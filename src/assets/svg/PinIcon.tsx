import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const PinIcon = (props: SvgProps) => (
  <Svg
    width={14}
    height={14}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      d="M13.92 4.69 9.31.08a.273.273 0 0 0-.386.387l.576.576-2.97 2.97a5.898 5.898 0 0 0-3.96 1.732l-.131.132a.273.273 0 0 0 0 .386L4.894 8.72.08 13.533a.273.273 0 1 0 .387.387L5.28 9.106l2.456 2.455a.273.273 0 0 0 .386 0l.132-.132a5.898 5.898 0 0 0 1.732-3.958l2.97-2.97.576.575a.273.273 0 0 0 .387 0 .273.273 0 0 0 0-.386Z"
    />
  </Svg>
)
export default PinIcon
