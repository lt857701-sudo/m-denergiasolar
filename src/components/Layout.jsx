import { SiteFooter, SiteHeader } from './SiteChrome'

export function Layout({ children, mainRef }) {
  return <><SiteHeader /><main ref={mainRef}>{children}</main><SiteFooter /></>
}
