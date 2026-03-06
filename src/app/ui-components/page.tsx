import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Badge,
  Input,
  Label,
  Select,
  Icon,
  Breadcrumb,
  Navigation,
  NavigationLogo,
  NavigationPrimary,
  NavigationSecondary,
  NavigationItem,
} from "@/components/ui"
import {
  HeroSection,
  HeroHeading,
  HeroDescription,
  HeroCtaSection,
  CardGrid,
  FeatureList,
  FeatureListItem,
  TwoColumnLayout,
  TwoColumnLeft,
  TwoColumnRight,
} from "@/components/layout"
import {
  Zap,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ArrowRight,
  Star,
  Mail,
  Phone,
  Globe,
  Settings,
  Users,
  FileText,
  Sparkles,
  Shield,
} from "lucide-react"
import Link from "next/link"

export default function UIComponentsPage() {
  return (
    <div className="min-h-screen bg-[#FBFBF8]">
      <Navigation>
        <NavigationLogo>
          <Zap className="w-8 h-8 text-[#FF4F00] mr-2" />
          <span className="text-xl font-semibold text-[#2D2E2E]">Zapier UI</span>
        </NavigationLogo>
        <NavigationPrimary>
          <NavigationItem href="#buttons">Buttons</NavigationItem>
          <NavigationItem href="#cards">Cards</NavigationItem>
          <NavigationItem href="#badges">Badges</NavigationItem>
          <NavigationItem href="#forms">Forms</NavigationItem>
          <NavigationItem href="#icons">Icons</NavigationItem>
          <NavigationItem href="#breadcrumb">Breadcrumb</NavigationItem>
          <NavigationItem href="#layout-patterns">Layout</NavigationItem>
          <NavigationItem href="#foundations">Foundations</NavigationItem>
        </NavigationPrimary>
        <NavigationSecondary>
          <Button variant="text" asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button variant="primary">Sign Up</Button>
        </NavigationSecondary>
      </Navigation>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "UI Components", href: "/ui-components" },
          ]}
          className="mb-8"
        />

        <HeroSection className="text-center mb-16">
          <HeroHeading>Zapier Design System</HeroHeading>
          <HeroDescription className="mx-auto">
            디자인 시스템 XML 기반의 모든 UI 컴포넌트를 한눈에 확인하세요.
          </HeroDescription>
        </HeroSection>

        <section id="buttons" className="mb-16 scroll-mt-24">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Buttons</h2>
          <Card variant="hero" className="mb-8">
            <CardHeader>
              <CardTitle className="zap-text-heading-large">Button Variants</CardTitle>
              <CardDescription>Primary, Secondary, Text 스타일</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary">Integrate for free</Button>
                <Button variant="secondary">Swap apps</Button>
                <Button variant="text">Try it</Button>
              </div>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="secondary" size="lg">Large</Button>
                <Button variant="primary" disabled>Disabled</Button>
              </div>
            </CardContent>
          </Card>
        </section>

        <section id="cards" className="mb-16 scroll-mt-24">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Cards</h2>
          <CardGrid>
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>표준 카드 변형</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="zap-text-body-small text-[#6B7280]">subtle shadow + border</p>
              </CardContent>
              <CardFooter>
                <Button variant="text" size="sm">Learn More <ArrowRight className="w-4 h-4 ml-1" /></Button>
              </CardFooter>
            </Card>
            <Card variant="interactive">
              <CardHeader>
                <CardTitle>Interactive Card</CardTitle>
                <CardDescription>클릭 가능, hover 효과</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="zap-text-body-small text-[#6B7280]">cursor pointer + hover shadow</p>
              </CardContent>
              <CardFooter>
                <Button variant="text" size="sm">View Details <ArrowRight className="w-4 h-4 ml-1" /></Button>
              </CardFooter>
            </Card>
            <Card variant="hero">
              <CardHeader>
                <CardTitle>Hero Card</CardTitle>
                <CardDescription>Featured content</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="zap-text-body-small text-[#6B7280]">배경 #FBFBF8, medium shadow</p>
              </CardContent>
              <CardFooter>
                <Button variant="primary">Get Started</Button>
              </CardFooter>
            </Card>
          </CardGrid>
        </section>

        <section id="badges" className="mb-16 scroll-mt-24">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Badges</h2>
          <Card variant="default">
            <CardHeader>
              <CardTitle className="zap-text-heading-large">Badge Variants</CardTitle>
              <CardDescription>상태 표시, 라벨</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-4 items-center">
                <Badge variant="default">Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
              </div>
              <div className="flex flex-wrap gap-4 items-center">
                <Badge variant="default"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>
                <Badge variant="warning"><AlertTriangle className="w-3 h-3 mr-1" />Pending</Badge>
                <Badge variant="error"><XCircle className="w-3 h-3 mr-1" />Failed</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        <section id="forms" className="mb-16 scroll-mt-24">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Form Elements & Icons</h2>
          <div id="icons" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card variant="default">
              <CardHeader>
                <CardTitle className="zap-text-heading-large">Input & Select</CardTitle>
                <CardDescription>min-height 44px, focus ring #6366F1</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="Enter your email" className="w-full" />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Select id="country" className="w-full">
                    <option value="">Select a country</option>
                    <option value="us">United States</option>
                    <option value="kr">South Korea</option>
                  </Select>
                </div>
              </CardContent>
            </Card>
            <Card variant="default">
              <CardHeader>
                <CardTitle className="zap-text-heading-large">Icons</CardTitle>
                <CardDescription>Small(16px) ~ Extra Large(32px)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-4 items-center">
                  <Icon size="small"><Star className="w-full h-full text-[#FF4F00]" /></Icon>
                  <Icon size="medium"><Mail className="w-full h-full text-[#6366F1]" /></Icon>
                  <Icon size="large"><Phone className="w-full h-full text-[#10B981]" /></Icon>
                  <Icon size="extra-large"><Globe className="w-full h-full text-[#F59E0B]" /></Icon>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                  <Icon size="small"><Settings className="w-full h-full text-[#6B7280]" /></Icon>
                  <Icon size="medium"><Users className="w-full h-full text-[#6B7280]" /></Icon>
                  <Icon size="large"><FileText className="w-full h-full text-[#6B7280]" /></Icon>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="breadcrumb" className="mb-16 scroll-mt-24">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Breadcrumb</h2>
          <Card variant="default">
            <CardHeader>
              <CardTitle className="zap-text-heading-large">Breadcrumb Navigation</CardTitle>
              <CardDescription>경로 표시, 계층 구조 탐색</CardDescription>
            </CardHeader>
            <CardContent>
              <Breadcrumb
                items={[
                  { label: "Home", href: "#" },
                  { label: "Products", href: "#" },
                  { label: "Integrations" },
                ]}
              />
            </CardContent>
          </Card>
        </section>

        <section id="layout-patterns" className="mb-16 scroll-mt-24">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Layout Patterns</h2>
          <div className="mb-12">
            <h3 className="zap-text-heading-large text-[#2D2E2E] mb-4">Hero Section</h3>
            <Card variant="hero">
              <HeroSection>
                <HeroHeading>Connect Notion and Slack to unlock the power of automation</HeroHeading>
                <HeroDescription className="mx-auto mb-6">Set up your first integration in minutes.</HeroDescription>
                <FeatureList className="my-8">
                  <FeatureListItem icon={<Sparkles className="w-6 h-6" />} title="Automate workflows" description="Save hours every week" />
                  <FeatureListItem icon={<Shield className="w-6 h-6" />} title="Secure & reliable" description="Enterprise-grade security" />
                </FeatureList>
                <HeroCtaSection>
                  <Button variant="primary">Integrate for free</Button>
                  <Button variant="secondary">Learn more</Button>
                </HeroCtaSection>
              </HeroSection>
            </Card>
          </div>
          <div>
            <h3 className="zap-text-heading-large text-[#2D2E2E] mb-4">Two Column Layout</h3>
            <Card variant="default">
              <CardContent className="pt-6">
                <TwoColumnLayout ratio="60-40">
                  <TwoColumnLeft>
                    <h4 className="zap-text-heading-large text-[#2D2E2E] mb-4">Content on the left</h4>
                    <p className="zap-text-body-medium text-[#6B7280] mb-4">60/40 비율 레이아웃</p>
                    <Button variant="primary">Get Started</Button>
                  </TwoColumnLeft>
                  <TwoColumnRight>
                    <div className="bg-[#F8F9FA] rounded-lg p-8 flex items-center justify-center min-h-[200px]">
                      <Globe className="w-24 h-24 text-[#6366F1] opacity-50" />
                    </div>
                  </TwoColumnRight>
                </TwoColumnLayout>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="foundations" className="mb-16 scroll-mt-24">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Foundations</h2>
          <Card variant="default" className="mb-8">
            <CardHeader>
              <CardTitle className="zap-text-heading-large">Typography Scale</CardTitle>
              <CardDescription>Display Large ~ Caption</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <h1 className="zap-text-display-large text-[#2D2E2E]">Display Large (48px)</h1>
              <h2 className="zap-text-display-medium text-[#2D2E2E]">Display Medium (36px)</h2>
              <h3 className="zap-text-heading-large text-[#2D2E2E]">Heading Large (24px)</h3>
              <p className="zap-text-body-medium text-[#2D2E2E]">Body Medium (16px)</p>
              <p className="zap-text-caption text-[#6B7280]">Caption (12px)</p>
            </CardContent>
          </Card>
          <Card variant="default">
            <CardHeader>
              <CardTitle className="zap-text-heading-large">Color Palette</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#FF4F00]" />
                  <span className="zap-text-body-small">Zapier Orange</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#6366F1]" />
                  <span className="zap-text-body-small">Zapier Blue</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#10B981]" />
                  <span className="zap-text-body-small">Success</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#F59E0B]" />
                  <span className="zap-text-body-small">Warning</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#EF4444]" />
                  <span className="zap-text-body-small">Error</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
