'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) => {
    switch (metric.name) {
      case 'LCP': {
        // Handle Largest Contentful Paint (LCP) results
        console.log('Largest Contentful Paint (LCP):', metric)
        // You could set thresholds for LCP to alert if it exceeds a certain time
        break
      }
      case 'CLS': {
        // Handle Cumulative Layout Shift (CLS) results
        console.log('Cumulative Layout Shift (CLS):', metric)
        // Typically, you want to ensure CLS stays under 0.1 for a good user experience
        break
      }
      case 'INP': {
        // Handle First Input Delay (FID) results
        console.log('First Input Delay (INP):', metric)
        // FID is typically tracked to ensure smooth interactivity with the page
        break
      }
      default: {
        // Optionally handle unrecognized metrics
        // console.log('Unhandled metric:', metric.name)
      }
    }
  })

  return null // No UI needs to be rendered by this component
}
