'use client'

import React, { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa6'

export const ScrollToTop: React.FC = () => {
  const [toTop, setToTop] = useState(false)

  const [visible, setVisible] = useState(false)

  const handleVisibility = () => {
    const scrolled: number = document.documentElement.scrollTop

    if (scrolled > 5000) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  }
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setToTop(false)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleVisibility)
    return () => window.removeEventListener('scroll', handleVisibility)
  }, [])

  return (
    visible && (
      <button onClick={scrollToTop} className="scroll-to-top  UI__scroll-to-top">
        <FaArrowUp />
        <span className="sr-only">scroll to top</span>
      </button>
    )
  )
}
