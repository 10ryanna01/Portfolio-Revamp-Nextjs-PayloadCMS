'use client'

import type { TimeLineBlock as TimeLineBlockProps } from '@/payload-types'
import React, {
  Activity,
  addTransitionType,
  useState,
  ViewTransition,
  startTransition,
} from 'react'

import { RichText } from '@payloadcms/richtext-lexical/react'
import { Link } from '@payloadcms/ui'

import TimelineDataFeed from './TimelineData.json'

export const TimeLineBlock: React.FC<TimeLineBlockProps> = (props) => {
  const addJobToTimeline = props.addJobToTimeline || []
  // added user job data from  this components input fields

  let uuid = crypto.randomUUID()
  console.log(uuid, 'generated UUID')

  // const [state, setState] = useState(TimelineDataFeed)
  const [state, setState] = useState(TimelineDataFeed)
  const [jobState, setJobState] = useState(addJobToTimeline)
  const [toggleOrder, setToggleOrder] = useState<any>('')
  const [yearRange, setYearRange] = useState('')
  const [locationRange, setLocationRange] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const handleSortByYear = (type: 'byAsc' | 'byDec') => {
    const direction = type === 'byAsc' ? 1 : -1
    setState((items) =>
      [...items].sort(
        (a, b) => direction * (Number(a.jobyear[0]?.name) - Number(b.jobyear[0]?.name)),
      ),
    )
    setJobState((jobs) => {
      const getYear = (job: (typeof jobs)[number]) => {
        const year = job.jobYearStartDate?.[0]
        return Number(typeof year === 'string' ? year : year?.title)
      }
      return [...jobs].sort((a, b) => direction * (getYear(a) - getYear(b)))
    })
    setToggleOrder('')
  }

  const toggleYearRanges = (value: string) => {
    setYearRange(value)
    setJobState(() => {
      if (value === '' || value === 'Select Year Range') return addJobToTimeline
      const filteredJobs = addJobToTimeline.filter((job) => {
        const year = job.jobYearStartDate?.[0]
        const yearValue = typeof year === 'string' ? year : year?.title

        if (!yearValue || !Number.isFinite(Number(yearValue))) return false
        if (value === 'all') {
          return Number(yearValue)
        }
        if (value === 'late') {
          return Number(yearValue) > 2020
        }
        if (value === 'mid') {
          return Number(yearValue) >= 2015 && Number(yearValue) < 2020
        }

        if (value === 'early') {
          return Number(yearValue) < 2015
        }
        return false
      })
      if (value === 'mid' || value === 'late' || value === 'early' || value === 'all') {
        const getYear = (job: (typeof filteredJobs)[number]) => {
          const year = job.jobYearStartDate?.[0]
          return Number(typeof year === 'string' ? year : year?.title)
        }
        filteredJobs.sort((a, b) => getYear(a) - getYear(b))
      }
      return filteredJobs
    })
  }

  const toggleLocationRanges = (value: string) => {
    setLocationRange(value)
    setJobState(() => {
      if (value === '') return addJobToTimeline
      const filteredJobs = addJobToTimeline.filter((job) => {
        const location = job.locations?.[0]
        const zone: unknown =
          typeof location === 'object' && location !== null ? location.locationZone : undefined
        const locationValue =
          typeof zone === 'string'
            ? zone
            : zone && typeof zone === 'object' && 'title' in zone && typeof zone.title === 'string'
              ? zone.title
              : undefined
        if (!locationValue) return false
        if (value === 'zone1to2') {
          return locationValue === '1' || locationValue === '2'
        }
        if (value === 'zone3to8') {
          return ['3', '4', '5', '6', '7', '8'].includes(locationValue)
        }
        if (value === 'remoteinternational') {
          return locationValue.includes('R') || locationValue.includes('I')
        }

        return locationValue.includes(value)
      })
      if (value === 'remoteinternational' || value === 'zone1to2' || value === 'zone3to8') {
        const getYear = (job: (typeof filteredJobs)[number]) => {
          const year = job.jobYearStartDate?.[0]
          return Number(typeof year === 'string' ? year : year?.title)
        }
        filteredJobs.sort((a, b) => getYear(a) - getYear(b))
      }
      return filteredJobs
    })
  }

  console.log(toggleOrder, 'order is toggled')
  console.log(addJobToTimeline)
  console.log(yearRange, 'yearRange is set')

  const changeTheme = (theme: string) => {
    document.body.classList.remove('light-theme', 'dark-theme', 'system-theme')
    document.body.classList.add(`${theme}-theme`)
  }
  // darktheme example note https://codepen.io/AntonioHG/pen/OJYbjNw

  const handleLinkClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const link =
      event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
    if (!link) return

    event.preventDefault()
    window.open(link.href, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="UI" data-theme="light-theme">
      {/* <div className="bg">experimental bg texture </div> */}
      <div className="flex flex-row gap-2  p-2 mx-auto text-center">
        <label htmlFor="theme-scheme" className="sr-only">
          Choose Theme:
        </label>
        <select id="theme-scheme" onChange={(e) => changeTheme(e.target.value)}>
          <option value="light">Light Theme</option>
          <option value="dark">Dark Theme</option>
          {/* <option value="system">System Theme</option> */}
        </select>
      </div>
      <div className="container UI__timeline">
        <div>
          <div>
            <h2 id="filter-timeline-options" className="text-xl font-bold mb-2">
              Sort and filter Timeline Jobs
            </h2>
            <form aria-labelledby="filter-timeline-options" className="flex flex-row gap-6 w-full ">
              <label htmlFor="yearRange" className="sr-only">
                Year Range:
              </label>

              <select
                id="yearRange"
                value={yearRange}
                onChange={(e) => {
                  toggleYearRanges(e.target.value)
                  // toggleLocationRanges('')
                }}
                className="custom-select"
              >
                <option value="Select Year Range">Select Year Range</option>
                <option value="all">Filter by (All Years)</option>
                <option value="early">Before 2015</option>
                <option value="mid">2015 - 2019</option>
                <option value="late">2020 and later</option>
              </select>

              <label htmlFor="locationRange" className="sr-only">
                Location Range:
              </label>
              <select
                id="locationRange"
                value={locationRange}
                onChange={(e) => toggleLocationRanges(e.target.value)}
              >
                <option defaultValue={'Select & Filter by locations'} value="">
                  Filter by locations
                </option>
                <option value="zone1to2">zone 1 to zone 2</option>
                <option value="zone3to8">zone 3 to zone8</option>
                <option value="remoteinternational">remote / international</option>
              </select>
            </form>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-2">Scroll Timeline</h2>

        {jobState
          .slice()
          .reverse()
          .filter((job) => {
            const year = job.jobYearStartDate?.[0]
            const yearValue = typeof year === 'string' ? year : year?.title
            return yearValue ? String(yearValue).includes(toggleOrder) : true
          })

          .map((job, index) => (
            // start card
            /*  //TODO add tool tip on load "scroll to go back in time" */

            <div key={job.id ?? index} className="UI__job-card-container">
              <div className="UI__job-card">
                <div className="UI__job-card__name">
                  <h1>
                    {job.showExtraField ? (
                      <div>
                        <Link
                          href={job.extraDetails ? job.extraDetails : '#'}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {job.companyNameinfo || 'No extra details provided'}
                        </Link>
                      </div>
                    ) : (
                      <>{job.companyNameinfo}</>
                    )}
                  </h1>

                  <div className="UI__job-card__company-profile">
                    {job.companyProfile && <RichText data={job.companyProfile} />}
                  </div>
                </div>

                <div className="UI__job-card__info">
                  <strong>Role: </strong>{' '}
                  {typeof job.jobTitleRole === 'string'
                    ? job.jobTitleRole
                    : job.jobTitleRole?.title}
                </div>

                <div className="UI__job-card__location">
                  <strong>location: </strong>{' '}
                  {job.locations?.map((location: any) => location.title).join(', ')}
                </div>
                <div className="UI__job-card__type">
                  <form aria-labelledby="form-title">
                    <fieldset className="UI__form__fieldset">
                      <span id="form-title" className="sr-only">
                        Select content view
                      </span>
                      <div className="UI__form__checkbox">
                        <input
                          type="radio"
                          name="content-view"
                          id={'summary' + job.id}
                          value={'summary' + job.id}
                          defaultChecked={'summary' + job.id === 'summary' + job.id}
                          onChange={() =>
                            startTransition(() => {
                              setSelected((items) =>
                                items.filter((item) => item !== 'details' + job.id),
                              )
                            })
                          }
                        />
                        <label htmlFor={'summary' + job.id}>summary</label>
                      </div>
                      <div className="UI__form__checkbox">
                        <input
                          type="radio"
                          name="content-view"
                          id={'details' + job.id}
                          value={'details' + job.id}
                          onChange={(e) =>
                            startTransition(() => {
                              setSelected((items) =>
                                e.target.value === 'details' + job.id
                                  ? [...items, 'details' + job.id]
                                  : items.filter((item) => item !== 'details' + job.id),
                              )
                            })
                          }
                        />
                        <label htmlFor={'details' + job.id}>details</label>
                      </div>
                    </fieldset>
                  </form>
                </div>
                <div className="UI__job-card__date">
                  <span className="UI__job-card__side-title">
                    <strong>end date:</strong>{' '}
                  </span>
                  {job.jobMonthEndDate?.map((jobMonth: any) => jobMonth.title)}
                  {` `}

                  {job.jobYearEndDate?.map((jobYear: any) => jobYear.title)}
                </div>
                <div className="UI__job-card__weight">
                  <span className="UI__job-card__side-title">
                    <strong>start date:</strong>{' '}
                  </span>
                  {job.jobMonthStartDate?.map((jobMonth: any) => jobMonth.title)} {` `}
                  {job.jobYearStartDate?.map((jobYear: any) => jobYear.title)}
                </div>

                <div className="UI__job-card__footnote ">
                  <div className="UI__job-card__footnote__bg"></div>
                </div>
                <div className="UI__job-card__site">
                  <div className="UI__job-card__site__bg-alt"></div>
                </div>
                <div className="UI__job-card__pattern">
                  <div className="UI__job-card__pattern__outline" onClick={handleLinkClick}>
                    <span className="square"></span> <strong>project outline:</strong>{' '}
                    {job.roleOverview ? (
                      <RichText data={job.roleOverview} />
                    ) : (
                      'No role overview provided'
                    )}
                  </div>

                  <Activity mode={selected.includes('details' + job.id) ? 'visible' : 'hidden'}>
                    <ViewTransition default="none">
                      <div
                        className="UI__job-card__pattern__outline__skills"
                        onClick={handleLinkClick}
                      >
                        <span className="square"></span> <strong>skills applied:</strong>{' '}
                        {job.skillsApplied && <RichText data={job.skillsApplied} />}
                      </div>
                    </ViewTransition>
                  </Activity>
                </div>
                <div className="UI__job-card__square UI__job-card__square__one"></div>
                <div className="UI__job-card__square UI__job-card__square__two"></div>
                <div className="UI__job-card__strip"></div>
              </div>
            </div>
            /*    //end card */
          ))}
      </div>
    </div>
  )
}
