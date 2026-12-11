import React from 'react'

import type { HeaderBlockComponent as HeaderBlockComponentProps } from '@/payload-types'

export const HeaderBlockComponent: React.FC<HeaderBlockComponentProps> = (props) => {
  return (
    <div>
      Header Block Component
      {props.headerText && <h1>{props.headerText}</h1>}
    </div>
  )
}
