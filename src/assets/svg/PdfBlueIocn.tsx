import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const PdfBlueIocn = (props: SvgProps) => (
  <Svg
    width={14}
    height={17}
    fill="none"
    {...props}
  >
    <Path
      stroke="#386AB3"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.3}
      d="M8.714 1v3.333c0 .221.09.433.251.59a.87.87 0 0 0 .607.244H13"
    />
    <Path
      stroke="#386AB3"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.3}
      d="M7 12.667v-5M11.286 16H2.714a1.74 1.74 0 0 1-1.212-.488A1.643 1.643 0 0 1 1 14.333V2.667c0-.442.18-.866.502-1.179A1.74 1.74 0 0 1 2.714 1h6L13 5.167v9.166c0 .442-.18.866-.502 1.179a1.74 1.74 0 0 1-1.212.488Z"
    />
    <Path
      stroke="#386AB3"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.3}
      d="M4.857 10.584 7 12.667l2.143-2.083"
    />
  </Svg>
)
export default PdfBlueIocn
