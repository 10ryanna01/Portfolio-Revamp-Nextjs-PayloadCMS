import React from 'react'

import type { HeaderBlockComponent as HeaderBlockComponentProps } from '@/payload-types'
import { Link } from '@payloadcms/ui'
import Image from 'next/image'

export const HeaderBlockComponent: React.FC<HeaderBlockComponentProps> = (props) => {
  const profilePicture = '/media/profilepicture.png'

  return (
    <div className="UI" data-theme="light">
      {/* {props.headerText && <h1>{props.headerText}</h1>} */}
      <div className="UI__header">
        <div className="UI__header__body">
          <div className="UI__header__body__title">
            <h1 className="UI__header__body__title__copy">frontend dev</h1>
          </div>
          <div className="UI__header__body__links">
            <ul className="UI__header__body__links__list">
              <li className="UI__header__body__links__list__item">
                <Link href="#">bio / theme</Link>
              </li>

              <li className="UI__header__body__links__list__item">
                <Link href="#">Connect - icons </Link>
              </li>

              <li className="UI__header__body__links__list__item">
                <Link href="#">grab my resume - icon</Link>
              </li>
            </ul>
          </div>
          <div className="UI__header__body__description">
            <div className="UI__header__body__description__text">
              <p>Ryann Al-lahiq, experienced</p>
              <p> Frontend Developer</p>
              <p>based in London, UK</p>
            </div>
            <Image
              className="UI__header__body__description__img"
              src={profilePicture}
              alt="Profile Picture Ryann Al-lahiq"
              width={100}
              height={100}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
