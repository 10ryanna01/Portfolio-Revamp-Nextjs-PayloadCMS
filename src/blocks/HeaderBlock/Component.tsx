'use client'
import React from 'react'

import type { HeaderBlockComponent as HeaderBlockComponentProps } from '@/payload-types'
import { Link } from '@payloadcms/ui'
import Image from 'next/image'
import { FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa'

export const HeaderBlockComponent: React.FC<HeaderBlockComponentProps> = (props) => {
  const headerImageSrc =
    typeof props.headerImage === 'string' ? props.headerImage : props.headerImage?.url
  const profilePictureUfs = '/media/XawvtLYYfRGiZaZPV4pJm3UrsingvCtB7j9D2kxdHe8GPW4y'
  const profilePictureVercel = 'XawvtLYYfRGiZaZPV4pJm3UrsingvCtB7j9D2kxdHe8GPW4y'

  const profilePicture =
    'https://ktobo25um6.ufs.sh/f/XawvtLYYfRGiZaZPV4pJm3UrsingvCtB7j9D2kxdHe8GPW4y'

  const changeTheme = (theme: string) => {
    document.body.classList.remove('light-theme', 'dark-theme')
    if (theme === 'light') {
      document.body.classList.add('light-theme')
    }
    if (theme === 'dark') {
      document.body.classList.add('dark-theme')
    }
  }

  return (
    <div className="UI" data-theme="light">
      {/* {props.headerText && <h1>{props.headerText}</h1>} */}

      {/* {props.upload && (
        <Image
          className="UI__header__body__description__img"
          src={props.upload}
          alt={props.alt || 'Profile Picture Ryann Al-lahiq'}
          width={100}
          height={100}
        />
      )} */}
      {headerImageSrc && (
        <Image
          className="UI__header__body__description__img"
          src={headerImageSrc}
          alt="Profile Picture Ryann Al-lahiq"
          width={100}
          height={100}
        />
      )}
      <div className="UI__header">
        <div className="UI__header__body">
          <div className="UI__header__body__title">
            <div className="switch-wrapper">
              <label className="switch">
                <span className="switch-label sr-only">change Theme</span>
                <input
                  type="checkbox"
                  defaultChecked={true}
                  value="light"
                  onChange={(e) => changeTheme(e.target.checked ? 'light' : 'dark')}
                />
                <div className="button">
                  <div className="light"></div>
                  <div className="dots"></div>
                  <div className="characters"></div>
                  <div className="shine"></div>
                  <div className="shadow"></div>
                </div>
              </label>
            </div>
            <h1 className="UI__header__body__title__copy">frontend dev</h1>
          </div>
          <div className="UI__header__body__links">
            <ul className="UI__header__body__links__list">
              <li className="UI__header__body__links__list__item">
                <Link href="#">Bio</Link>
              </li>
              <li className="UI__header__body__links__list__item">
                Connect
                <Link href="https://uk.linkedin.com/in/ryannwithtwons" target="_blank">
                  <span className="UI__header__body__links__list__item__icon">
                    <FaLinkedin />
                  </span>
                </Link>
                <Link href="https://github.com/10ryanna01" target="_blank">
                  <span className="UI__header__body__links__list__item__icon">
                    <FaGithub />
                  </span>
                </Link>
              </li>

              <li className="UI__header__body__links__list__item">
                <Link
                  href="https://drive.google.com/file/d/1HLK7wWs4dCCQtbOQHRapSoq81149VDJv/view"
                  target="_blank"
                >
                  grab my resume
                  <span className="UI__header__body__links__list__item__icon">
                    <FaDownload />
                  </span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="UI__header__body__description">
            <div className="UI__header__body__description__text">
              <p>Ryann Al-lahiq, experienced Frontend Developer based in London, UK</p>
            </div>
            {}

            <Image
              className="UI__header__body__description__img"
              src={profilePictureUfs}
              alt="Profile Picture Ryann Al-lahiq"
              width={100}
              height={100}
            />
            {/* <Image
              className="UI__header__body__description__img"
              src={profilePicture}
              alt="Profile Picture Ryann Al-lahiq"
              width={100}
              height={100}
            />*/}
            {/* <Image
              className="UI__header__body__description__img"
              src={profilePictureVercel}
              alt="Profile Picture Ryann Al-lahiq"
              width={100}
              height={100}
            /> */}
          </div>
        </div>
      </div>
    </div>
  )
}
