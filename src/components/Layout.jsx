import { SiteFooter, SiteHeader } from './SiteChrome'

export function Layout({ children }) {
  return <><SiteHeader /><main>{children}</main><SiteFooter /></>
}
