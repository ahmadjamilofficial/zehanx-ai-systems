/* eslint-disable */
// @ts-nocheck
// Generated TanStack file route registry. Keep in sync with src/routes.
import { Route as rootRouteImport } from './routes/__root'
import { Route as IndexRouteImport } from './routes/index'
import { Route as AboutRouteImport } from './routes/about'
import { Route as ContactRouteImport } from './routes/contact'
import { Route as PlatformsRouteImport } from './routes/platforms'
import { Route as IndustriesRouteImport } from './routes/industries'
import { Route as ApproachRouteImport } from './routes/approach'
import { Route as ServiceSlugRouteImport } from './routes/services/$slug'
import { Route as IndustrySlugRouteImport } from './routes/industries/$slug'
import { Route as WorkRouteImport } from './routes/work'
import { Route as PlanProjectRouteImport } from './routes/plan-project'
import { Route as PricingRouteImport } from './routes/pricing'
import { Route as PrivacyRouteImport } from './routes/privacy'
import { Route as SecurityRouteImport } from './routes/security'
import { Route as TermsRouteImport } from './routes/terms'
import { Route as InsightsRouteImport } from './routes/insights'
import { Route as InsightSlugRouteImport } from './routes/insights/$slug'
import { Route as LpSlugRouteImport } from './routes/lp/$slug'
import { Route as ProjectInquiryRouteImport } from './routes/api.project-inquiry'
import { Route as RequestDemoRouteImport } from './routes/request-demo'
import { Route as DemoRequestApiRouteImport } from './routes/api.demo-request'

const IndexRoute = IndexRouteImport.update({ id: '/', path: '/', getParentRoute: () => rootRouteImport } as any)
const AboutRoute = AboutRouteImport.update({ id: '/about', path: '/about', getParentRoute: () => rootRouteImport } as any)
const ContactRoute = ContactRouteImport.update({ id: '/contact', path: '/contact', getParentRoute: () => rootRouteImport } as any)
const PlatformsRoute = PlatformsRouteImport.update({ id: '/platforms', path: '/platforms', getParentRoute: () => rootRouteImport } as any)
const IndustriesRoute = IndustriesRouteImport.update({ id: '/industries', path: '/industries', getParentRoute: () => rootRouteImport } as any)
const ApproachRoute = ApproachRouteImport.update({ id: '/approach', path: '/approach', getParentRoute: () => rootRouteImport } as any)
const ServiceSlugRoute = ServiceSlugRouteImport.update({ id: '/services/$slug', path: '/services/$slug', getParentRoute: () => rootRouteImport } as any)
const IndustrySlugRoute = IndustrySlugRouteImport.update({ id: '/industries/$slug', path: '/industries/$slug', getParentRoute: () => rootRouteImport } as any)
const WorkRoute = WorkRouteImport.update({ id: '/work', path: '/work', getParentRoute: () => rootRouteImport } as any)
const PlanProjectRoute = PlanProjectRouteImport.update({ id: '/plan-project', path: '/plan-project', getParentRoute: () => rootRouteImport } as any)
const PricingRoute = PricingRouteImport.update({ id: '/pricing', path: '/pricing', getParentRoute: () => rootRouteImport } as any)
const PrivacyRoute = PrivacyRouteImport.update({ id: '/privacy', path: '/privacy', getParentRoute: () => rootRouteImport } as any)
const SecurityRoute = SecurityRouteImport.update({ id: '/security', path: '/security', getParentRoute: () => rootRouteImport } as any)
const TermsRoute = TermsRouteImport.update({ id: '/terms', path: '/terms', getParentRoute: () => rootRouteImport } as any)
const InsightsRoute = InsightsRouteImport.update({ id: '/insights', path: '/insights', getParentRoute: () => rootRouteImport } as any)
const InsightSlugRoute = InsightSlugRouteImport.update({ id: '/insights/$slug', path: '/insights/$slug', getParentRoute: () => rootRouteImport } as any)
const LpSlugRoute = LpSlugRouteImport.update({ id: '/lp/$slug', path: '/lp/$slug', getParentRoute: () => rootRouteImport } as any)
const ProjectInquiryRoute = ProjectInquiryRouteImport.update({ id: '/api/project-inquiry', path: '/api/project-inquiry', getParentRoute: () => rootRouteImport } as any)
const RequestDemoRoute = RequestDemoRouteImport.update({ id: '/request-demo', path: '/request-demo', getParentRoute: () => rootRouteImport } as any)
const DemoRequestApiRoute = DemoRequestApiRouteImport.update({ id: '/api/demo-request', path: '/api/demo-request', getParentRoute: () => rootRouteImport } as any)

export interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/about': typeof AboutRoute
  '/contact': typeof ContactRoute
  '/platforms': typeof PlatformsRoute
  '/industries': typeof IndustriesRoute
  '/approach': typeof ApproachRoute
  '/services/$slug': typeof ServiceSlugRoute
  '/industries/$slug': typeof IndustrySlugRoute
  '/work': typeof WorkRoute
  '/plan-project': typeof PlanProjectRoute
  '/pricing': typeof PricingRoute
  '/privacy': typeof PrivacyRoute
  '/security': typeof SecurityRoute
  '/terms': typeof TermsRoute
  '/insights': typeof InsightsRoute
  '/insights/$slug': typeof InsightSlugRoute
  '/lp/$slug': typeof LpSlugRoute
  '/api/project-inquiry': typeof ProjectInquiryRoute
  '/request-demo': typeof RequestDemoRoute
  '/api/demo-request': typeof DemoRequestApiRoute
}
export interface FileRoutesByTo extends FileRoutesByFullPath {}
export interface FileRoutesById extends FileRoutesByFullPath {}
export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath
  fullPaths: keyof FileRoutesByFullPath
  fileRoutesByTo: FileRoutesByTo
  to: keyof FileRoutesByTo
  id: '__root__' | keyof FileRoutesById
  fileRoutesById: FileRoutesById
}
export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute
  AboutRoute: typeof AboutRoute
  ContactRoute: typeof ContactRoute
  PlatformsRoute: typeof PlatformsRoute
  IndustriesRoute: typeof IndustriesRoute
  ApproachRoute: typeof ApproachRoute
  ServiceSlugRoute: typeof ServiceSlugRoute
  IndustrySlugRoute: typeof IndustrySlugRoute
  WorkRoute: typeof WorkRoute
  PlanProjectRoute: typeof PlanProjectRoute
  PricingRoute: typeof PricingRoute
  PrivacyRoute: typeof PrivacyRoute
  SecurityRoute: typeof SecurityRoute
  TermsRoute: typeof TermsRoute
  InsightsRoute: typeof InsightsRoute
  InsightSlugRoute: typeof InsightSlugRoute
  LpSlugRoute: typeof LpSlugRoute
  ProjectInquiryRoute: typeof ProjectInquiryRoute
  RequestDemoRoute: typeof RequestDemoRoute
  DemoRequestApiRoute: typeof DemoRequestApiRoute
}
declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/': { id: '/'; path: '/'; fullPath: '/'; preLoaderRoute: typeof IndexRouteImport; parentRoute: typeof rootRouteImport }
    '/about': { id: '/about'; path: '/about'; fullPath: '/about'; preLoaderRoute: typeof AboutRouteImport; parentRoute: typeof rootRouteImport }
    '/contact': { id: '/contact'; path: '/contact'; fullPath: '/contact'; preLoaderRoute: typeof ContactRouteImport; parentRoute: typeof rootRouteImport }
    '/platforms': { id: '/platforms'; path: '/platforms'; fullPath: '/platforms'; preLoaderRoute: typeof PlatformsRouteImport; parentRoute: typeof rootRouteImport }
    '/industries': { id: '/industries'; path: '/industries'; fullPath: '/industries'; preLoaderRoute: typeof IndustriesRouteImport; parentRoute: typeof rootRouteImport }
    '/approach': { id: '/approach'; path: '/approach'; fullPath: '/approach'; preLoaderRoute: typeof ApproachRouteImport; parentRoute: typeof rootRouteImport }
    '/services/$slug': { id: '/services/$slug'; path: '/services/$slug'; fullPath: '/services/$slug'; preLoaderRoute: typeof ServiceSlugRouteImport; parentRoute: typeof rootRouteImport }
    '/industries/$slug': { id: '/industries/$slug'; path: '/industries/$slug'; fullPath: '/industries/$slug'; preLoaderRoute: typeof IndustrySlugRouteImport; parentRoute: typeof rootRouteImport }
    '/work': { id: '/work'; path: '/work'; fullPath: '/work'; preLoaderRoute: typeof WorkRouteImport; parentRoute: typeof rootRouteImport }
    '/plan-project': { id: '/plan-project'; path: '/plan-project'; fullPath: '/plan-project'; preLoaderRoute: typeof PlanProjectRouteImport; parentRoute: typeof rootRouteImport }
    '/pricing': { id: '/pricing'; path: '/pricing'; fullPath: '/pricing'; preLoaderRoute: typeof PricingRouteImport; parentRoute: typeof rootRouteImport }
    '/privacy': { id: '/privacy'; path: '/privacy'; fullPath: '/privacy'; preLoaderRoute: typeof PrivacyRouteImport; parentRoute: typeof rootRouteImport }
    '/security': { id: '/security'; path: '/security'; fullPath: '/security'; preLoaderRoute: typeof SecurityRouteImport; parentRoute: typeof rootRouteImport }
    '/terms': { id: '/terms'; path: '/terms'; fullPath: '/terms'; preLoaderRoute: typeof TermsRouteImport; parentRoute: typeof rootRouteImport }
    '/insights': { id: '/insights'; path: '/insights'; fullPath: '/insights'; preLoaderRoute: typeof InsightsRouteImport; parentRoute: typeof rootRouteImport }
    '/insights/$slug': { id: '/insights/$slug'; path: '/insights/$slug'; fullPath: '/insights/$slug'; preLoaderRoute: typeof InsightSlugRouteImport; parentRoute: typeof rootRouteImport }
    '/lp/$slug': { id: '/lp/$slug'; path: '/lp/$slug'; fullPath: '/lp/$slug'; preLoaderRoute: typeof LpSlugRouteImport; parentRoute: typeof rootRouteImport }
    '/api/project-inquiry': { id: '/api/project-inquiry'; path: '/api/project-inquiry'; fullPath: '/api/project-inquiry'; preLoaderRoute: typeof ProjectInquiryRouteImport; parentRoute: typeof rootRouteImport }
    '/request-demo': { id: '/request-demo'; path: '/request-demo'; fullPath: '/request-demo'; preLoaderRoute: typeof RequestDemoRouteImport; parentRoute: typeof rootRouteImport }
    '/api/demo-request': { id: '/api/demo-request'; path: '/api/demo-request'; fullPath: '/api/demo-request'; preLoaderRoute: typeof DemoRequestApiRouteImport; parentRoute: typeof rootRouteImport }
  }
}
const rootRouteChildren: RootRouteChildren = {
  IndexRoute, AboutRoute, ContactRoute, PlatformsRoute, IndustriesRoute, ApproachRoute,
  ServiceSlugRoute, IndustrySlugRoute, WorkRoute, PlanProjectRoute, PricingRoute,
  PrivacyRoute, SecurityRoute, TermsRoute, InsightsRoute, InsightSlugRoute, LpSlugRoute,
  ProjectInquiryRoute, RequestDemoRoute, DemoRequestApiRoute
}
export const routeTree = rootRouteImport._addFileChildren(rootRouteChildren)._addFileTypes<FileRouteTypes>()
