'use client'

import type { TimeLineBlock as TimeLineBlockProps } from '@/payload-types'
import React, { Activity, useState } from 'react'
import DOMPurify from 'isomorphic-dompurify'
import { RichText } from '@payloadcms/richtext-lexical/react'

import './custom.scss'
import TimelineDataFeed from './TimelineData.json'
import { Link } from '@payloadcms/ui'
interface TimelineItem {
  id: string | number
  jobyear: Array<{ name: string }>
  name?: string
  position?: string
  namecompany?: string
  roleoverview?: string
  skillsapplied?: string
  additionalSkillsContent?: string
  links?: Array<{ url: string; label: string }>
  jobTitleRole?: { title: string }
  startmonth?: Array<{ name: string | undefined }>
  endingmonth?: Array<{ name: string | undefined }>
  joblocation?: Array<{ name: string | undefined }>
}

export const TimeLineBlock: React.FC<TimeLineBlockProps> = (props) => {
  const addJobToTimeline = props.addJobToTimeline || []
  // added user job data from  this components input fields
  const timelineJSON = props.timelineJSON as TimelineItem[]
  // 'timelineJSON' object is loaded form custom json inputfield in payload custom json input field
  // const  {timelineJSON, links} = TimelineDataFeed
  // TODO put this object into state into state to use filltering

  const [isUserGeneratedJson, setIsUserGeneratedJson] = useState(false)
  // const [state, setState] = useState(TimelineDataFeed)
  const [state, setState] = useState(TimelineDataFeed)
  const [jobState, setJobState] = useState(addJobToTimeline)
  const [toggleOrder, setToggleOrder] = useState<any>('')
  const [yearRange, setYearRange] = useState('')
  const [locationRange, setLocationRange] = useState('')

  // purify DOM is used so that HTML/links content in json feed is safe to render with dangerouslySetInnerHTML
  function SafeHTML({ content }: { content: string }) {
    const sanitizedContent = DOMPurify.sanitize(content, {
      USE_PROFILES: { html: true },
      ALLOWED_TAGS: ['p', 'b', 'i', 'em', 'strong', 'a', 'ul', 'ol', 'li', 'br', 'u'],
      ALLOWED_ATTR: ['href', 'target', 'rel'],
    })
    return (
      <>
        <div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
      </>
    )
  }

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

  const listUniqueYears = addJobToTimeline
    .map((job) => {
      const year = job.jobYearStartDate?.[0]
      return typeof year === 'string' ? year : year?.title || 'N/A'
    })
    .filter((year, index, self) => self.indexOf(year) === index)

  console.log(toggleOrder, 'order is toggled')

  console.log(timelineJSON, 'timelineJSON object is loaded from the custom json field in payload')
  console.log(addJobToTimeline)
  console.log(yearRange, 'yearRange is set')

  const changeTheme = (theme: string) => {
    document.body.classList.remove('light-theme', 'dark-theme', 'system-theme')
    document.body.classList.add(`${theme}-theme`)
  }
  // darktheme example note https://codepen.io/AntonioHG/pen/OJYbjNw

  return (
    <div className="UI" data-theme="dark">
      <div className="flex flex-row gap-2  p-2    mx-auto text-center">
        <button className="flex w-full" onClick={() => changeTheme('system')}>
          Sepia Theme
        </button>
        <button className="flex w-full " onClick={() => changeTheme('light')}>
          Light Theme
        </button>
        <button className="flex w-full" onClick={() => changeTheme('dark')}>
          Dark Theme
        </button>
      </div>
      <div className="container UI__timeline">
        <div>
          <h2>Jobs</h2>
          {/* <select value={toggleOrder} onChange={(e) => setToggleOrder(e.target.value)}>
            <option value={`${''}`}>All</option>
            {listUniqueYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select> */}

          <select
            value={yearRange}
            onChange={(e) => {
              toggleYearRanges(e.target.value)
              // toggleLocationRanges('')
            }}
            className="custom-select"
          >
            <option value="Select Year Range">
              <span>Select Year Range</span>
            </option>
            <option value="all">
              <span>Filter by(All Years)</span>
            </option>
            <option value="early">
              <span>Before 2015</span>
            </option>
            <option value="mid">
              <span>2015 - 2019</span>
            </option>
            <option value="late">
              <span>2020 and later</span>
            </option>
          </select>

          <select value={locationRange} onChange={(e) => toggleLocationRanges(e.target.value)}>
            <option defaultValue={'Select & Filter by locations'} value="">
              Select & Filter by locations
            </option>
            <option value="zone1to2">zone 1 to zone 2</option>
            <option value="zone3to8">zone 3 to zone8</option>
            <option value="remoteinternational">remote / international</option>
          </select>
        </div>

        <div className=" ">
          <h2 className="text-xl font-bold mb-2">Add Job to Timeline</h2>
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
              //TODO add tool tip on load "scroll to go back in time"
              <div key={index} className="UI__job-card">
                <div className="UI__job-card__name">
                  <h1>
                    {job.showExtraField ? (
                      <div>
                        <Link
                          href={job.extraDetails ? job.extraDetails : '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {job.companyNameinfo || 'No extra details provided'}
                        </Link>
                      </div>
                    ) : (
                      <>{job.companyNameinfo}</>
                    )}
                  </h1>
                </div>

                <div className="UI__job-card__info">
                  <strong>role:</strong>
                  {typeof job.jobTitleRole === 'string'
                    ? job.jobTitleRole
                    : job.jobTitleRole?.title}
                </div>

                <div className="UI__job-card__location">
                  <strong>location: </strong>
                  {job.locations?.map((location: any) => location.title).join(', ')}
                  <strong>zone: </strong>
                  {job.locations?.map((location: any) => location.locationZone).join(', ')}
                </div>
                <div className="UI__job-card__type"></div>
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
                  {` `}
                </div>

                <div className="UI__job-card__footnote">add footer copy here</div>
                <div className="UI__job-card__site">add more footercopy</div>
                <div className="UI__job-card__pattern  "></div>
                <div className="UI__job-card__square UI__job-card__square__one"></div>
                <div className="UI__job-card__square UI__job-card__square__two"></div>
                <div className="UI__job-card__strip"> {'add copy here'} or leave blank </div>

                {/* <div className="details">
                  <div>
                    <strong>company profile:</strong>
                    {job.companyProfile ? (
                      <RichText data={job.companyProfile} />
                    ) : (
                      'No company profile provided'
                    )}
                  </div>

                  <div>
                    <strong>project outline:</strong>
                    {job.roleOverview ? (
                      <RichText data={job.roleOverview} />
                    ) : (
                      'No role overview provided'
                    )}
                  </div>

                  <div>
                    <strong>skills applied:</strong>
                    {job.skillsApplied && <RichText data={job.skillsApplied} />}
                  </div>
                </div> */}
              </div>

              //end card
            ))}
        </div>

        <button
          onClick={() => setIsUserGeneratedJson(!isUserGeneratedJson)}
          className="border-2 rounded-md  border-neutral-500 hover:border-red-500 p-2 cursor-pointer"
        >
          Toggle user generated data from payload
        </button>

        <Activity mode={isUserGeneratedJson ? 'visible' : 'hidden'}>
          <div className="flex flex-col gap-4 border-2 border-red-500 p-4">
            {timelineJSON?.map((jobitem: TimelineItem) => (
              <div key={jobitem.id}>
                {jobitem.jobyear[0]?.name ? jobitem.jobyear[0]?.name : 'no year provided'}
                <SafeHTML content={jobitem.name || ''} />
                {jobitem.startmonth?.[0]?.name ?? 'no start month provided'} -
                {jobitem.endingmonth?.[0]?.name ?? 'no end month provided'}
                <SafeHTML content={jobitem.namecompany || ''} />
                <SafeHTML content={jobitem.roleoverview || ''} />
                <SafeHTML content={jobitem.skillsapplied || ''} />
                {jobitem.joblocation?.[0]?.name && (
                  <div className="text-sm text-muted-foreground">
                    Location: {jobitem.joblocation[0].name}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Activity>

        <div className="bg-card rounded border-border border-2 py-4 flex flex-col md:flex-row md:justify-between md:items-center">
          <div className="flex flex-col align-center  gap-8">
            <div className="flex md:flex-row flex-col align-center  gap-8 text-center">
              <button
                onClick={() => setToggleOrder('2015')}
                className="border-2 rounded-md  border-neutral-500 hover:border-red-500 p-2 cursor-pointer md:w-fit  w-full "
              >
                sortby2015
              </button>
              <div
                onClick={() => handleSortByYear('byAsc')}
                className="border-2 rounded-md  border-neutral-500 hover:border-red-500 p-2 cursor-pointer md:w-fit  w-full"
              >
                sort by year Asc
              </div>
              <div
                onClick={() => handleSortByYear('byDec')}
                className="border-2 rounded-md  border-neutral-500 hover:border-red-500 p-2 cursor-pointer md:w-fit  w-full"
              >
                sort by year Desc
              </div>
            </div>
            <p>Old Timeline from static json import </p>
            {state
              .filter((job) =>
                job.jobyear[0]?.name ? job.jobyear[0]?.name.includes(toggleOrder) : job,
              )
              .map((job) => {
                return (
                  <div key={job.id}>
                    {job.jobyear[0]?.name}
                    <SafeHTML content={job.name || ''} />
                    <SafeHTML content={job.namecompany || ''} />
                    {job.startmonth[0].name} - {job.endingmonth[0].name}
                    <SafeHTML content={job.roleoverview || ''} />
                    <SafeHTML content={job.skillsapplied || ''} />
                    {job.joblocation?.[0]?.name && (
                      <div className="text-sm text-muted-foreground">
                        Location: {job.joblocation[0].name}
                      </div>
                    )}
                  </div>
                )
              })}
            {/* {(TimelineDataFeed || []).map(
            ({ name, roleoverview, id, jobyear, startmonth, joblocation, endingmonth }, index) => {
              return (
                <div key={id}>
                  {jobyear.map(({ name }, index) => {
                    return <div>{name}</div>
                  })}

                  {startmonth.map(({ name }, index) => {
                    return <div>{name}</div>
                  })}
                  {endingmonth.map(({ name }, index) => {
                    return <div>{name}</div>
                  })}
                  {joblocation.map(({ name }, index) => {
                    return <div>{name}</div>
                  })}
                  <details>
                    <summary></summary>
                    {name}: {roleoverview}
                  </details>
                </div>
              )
            },
          )} */}
          </div>
        </div>
      </div>
    </div>
  )
}
