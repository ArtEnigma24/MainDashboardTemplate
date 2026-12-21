import type { LucideProps } from 'lucide-react'

interface BaseRoute {
  name: string
  page:
    | React.LazyExoticComponent<React.ComponentType<any>>
    | React.ComponentType<any>
  url: string
  privilege?: number[]
  enabled: boolean
  icon?: React.FC<LucideProps>
  display: boolean
}

export interface NavigationDropDownInterface extends BaseRoute {}

export interface RouteInterface extends BaseRoute {
  dropDown?: NavigationDropDownInterface[]
}
