'use client'

import React from 'react'
import { useRowLabel } from '@payloadcms/ui'

export const TimelineCustomRowLabel = () => {
  const { data, rowNumber } = useRowLabel<{ companyNameinfo?: string }>()
  const label = `${data.companyNameinfo || `List item Link ${String(rowNumber! + 1).padStart(2, '0')}`}`

  return <div>{label}</div>
}
