import React from 'react'

import type { HeaderBlockComponent as HeaderBlockComponentProps } from '@/payload-types'
import { Link } from '@payloadcms/ui'

export const HeaderBlockComponent: React.FC<HeaderBlockComponentProps> = (props) => {
  return (
    <div className="UI" data-theme="light">
      Header Block Component
      {props.headerText && <h1>{props.headerText}</h1>}
      <div className="UI__header">
        <div className="UI__header__body">
          <div className="UI__header__body__title">
            <h1 className="UI__header__body__title__copy">enter title here</h1>
          </div>
          <div className="UI__header__body__links">
            <ul className="UI__header__body__links__list">
              <li className="UI__header__body__links__list__item">
                <Link href="#">Link Text</Link>
              </li>

              <li className="UI__header__body__links__list__item">
                <Link href="#">Link Text</Link>
              </li>

              <li className="UI__header__body__links__list__item">
                <Link href="#">Link Text</Link>
              </li>
            </ul>
          </div>
          <div className="UI__header__body__description">
            this is the detailed description of the header block content.
          </div>
        </div>
      </div>
    </div>
  )
}
