/**
 * TypeScript interfaces for the landing page components
 */

import { ReactNode } from 'react'

export interface FeatureCard {
  id: string
  icon: ReactNode
  title: string
  description: string
  number: string
  accentColor: 'blue' | 'orange'
}

export interface TechLogo {
  name: string
  src: string
  alt: string
}

export interface Service {
  id: string
  title: string
  description: string
}

export interface MagneticConfig {
  strength: number
  radius: number
}

export interface ScrollTriggerConfig {
  start: string
  end: string
  scrub: boolean
}

export interface CursorPosition {
  x: number
  y: number
}

export interface SocialLink {
  name: string
  href: string
  icon: ReactNode
}
