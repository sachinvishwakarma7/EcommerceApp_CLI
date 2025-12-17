import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SearchIcon = (props: SvgProps) => (
  <Svg
    width={12}
    height={12}
    fill="none"
    {...props}
  >
    <Path
      fill="#606161"
      d="M12 11.416 8.833 8.25a4.986 4.986 0 0 0 1.192-3.237A5.019 5.019 0 0 0 5.013 0 5.019 5.019 0 0 0 0 5.013a5.019 5.019 0 0 0 5.013 5.012c1.234 0 2.362-.45 3.237-1.192L11.416 12l.584-.584ZM.826 5.013A4.192 4.192 0 0 1 5.013.826 4.192 4.192 0 0 1 9.2 5.013 4.192 4.192 0 0 1 5.013 9.2 4.192 4.192 0 0 1 .826 5.013Z"
    />
  </Svg>
)
export default SearchIcon
