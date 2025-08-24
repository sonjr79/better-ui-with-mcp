"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  XCircle, 
  Zap, 
  Settings, 
  User, 
  Mail,
  Phone,
  Calendar,
  Clock,
  Star,
  Heart,
  Share,
  Download,
  Upload,
  Search,
  Filter,
  Plus,
  Minus,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowLeft
} from "lucide-react"

export default function UIComponentsPage() {
  const [progress, setProgress] = useState(33)
  const [sliderValue, setSliderValue] = useState([50])

  // Get the default tab from URL search params
  const getDefaultTab = () => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search)
      const tab = urlParams.get('tab')
      if (tab && ['components', 'typography', 'colors', 'spacing'].includes(tab)) {
        return tab
      }
    }
    return 'components'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-card border-b">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-3xl">
            <h1 className="zap-text-display-medium text-foreground mb-4">
              UI Components
            </h1>
            <p className="zap-text-body-large text-muted-foreground">
              A comprehensive collection of UI components built with the Zapier design system. 
              Use these components to create consistent, beautiful interfaces across your application.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <Tabs defaultValue={getDefaultTab()} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="components">Components</TabsTrigger>
            <TabsTrigger value="typography">Typography</TabsTrigger>
            <TabsTrigger value="colors">Colors</TabsTrigger>
            <TabsTrigger value="spacing">Spacing</TabsTrigger>
          </TabsList>

          {/* Components Tab */}
          <TabsContent value="components" className="space-y-12">
            
            {/* Buttons Section */}
            <section>
              <h2 className="zap-text-heading-large mb-6">Buttons</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Button Variants</CardTitle>
                  <CardDescription>
                    Different button styles for various use cases
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <Button>Primary Button</Button>
                    <Button variant="secondary">Secondary Button</Button>
                    <Button variant="outline">Outline Button</Button>
                    <Button variant="ghost">Ghost Button</Button>
                    <Button variant="link">Link Button</Button>
                    <Button variant="destructive">Destructive Button</Button>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h3 className="zap-text-heading-small mb-4">Button Sizes</h3>
                    <div className="flex flex-wrap items-center gap-4">
                      <Button size="sm">Small</Button>
                      <Button size="default">Default</Button>
                      <Button size="lg">Large</Button>
                      <Button size="icon">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="zap-text-heading-small mb-4">Button States</h3>
                    <div className="flex flex-wrap items-center gap-4">
                      <Button>Normal</Button>
                      <Button disabled>Disabled</Button>
                      <Button>
                        <Download className="w-4 h-4 mr-2" />
                        With Icon
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Cards Section */}
            <section>
              <h2 className="zap-text-heading-large mb-6">Cards</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Default Card</CardTitle>
                    <CardDescription>
                      A simple card with header, content, and footer
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="zap-text-body-medium text-muted-foreground">
                      This is the main content area of the card. It can contain any type of content.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-primary" />
                      Featured Card
                    </CardTitle>
                    <CardDescription>
                      A card with custom styling and icons
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="zap-text-body-medium text-muted-foreground">
                      This card has a subtle primary color background and includes an icon.
                    </p>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-medium transition-shadow">
                  <CardHeader>
                    <CardTitle>Interactive Card</CardTitle>
                    <CardDescription>
                      Clickable card with hover effects
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="zap-text-body-medium text-muted-foreground">
                      This card has hover effects and is designed for interaction.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Form Elements Section */}
            <section>
              <h2 className="zap-text-heading-large mb-6">Form Elements</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Input Fields</CardTitle>
                    <CardDescription>
                      Various input field types and states
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" type="password" placeholder="Enter your password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="search">Search</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="search" className="pl-10" placeholder="Search..." />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="textarea">Description</Label>
                      <Textarea id="textarea" placeholder="Enter a description..." />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Select & Controls</CardTitle>
                    <CardDescription>
                      Dropdowns, switches, and other form controls
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Country</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="us">United States</SelectItem>
                          <SelectItem value="ca">Canada</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="au">Australia</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="notifications">Email Notifications</Label>
                        <Switch id="notifications" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="marketing">Marketing Emails</Label>
                        <Switch id="marketing" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Preferences</Label>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="terms" />
                          <Label htmlFor="terms">I agree to the terms and conditions</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="newsletter" />
                          <Label htmlFor="newsletter">Subscribe to newsletter</Label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Theme</Label>
                      <RadioGroup defaultValue="light">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="light" id="light" />
                          <Label htmlFor="light">Light</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="dark" id="dark" />
                          <Label htmlFor="dark">Dark</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="system" id="system" />
                          <Label htmlFor="system">System</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Badges Section */}
            <section>
              <h2 className="zap-text-heading-large mb-6">Badges</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Badge Variants</CardTitle>
                  <CardDescription>
                    Different badge styles for status indicators
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-center gap-4">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      <CheckCircle className="w-3 h-3" />
                      Success
                    </Badge>
                    <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                      <AlertTriangle className="w-3 h-3" />
                      Warning
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                      <Info className="w-3 h-3" />
                      Info
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Progress & Sliders Section */}
            <section>
              <h2 className="zap-text-heading-large mb-6">Progress & Sliders</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Progress Indicators</CardTitle>
                    <CardDescription>
                      Show progress for various operations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Upload Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="w-full" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Processing</span>
                        <span>75%</span>
                      </div>
                      <Progress value={75} className="w-full" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Sliders</CardTitle>
                    <CardDescription>
                      Interactive sliders for value selection
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Volume: {sliderValue[0]}%</Label>
                      <Slider
                        value={sliderValue}
                        onValueChange={setSliderValue}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Brightness: 60%</Label>
                      <Slider defaultValue={[60]} max={100} step={1} className="w-full" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Alerts Section */}
            <section>
              <h2 className="zap-text-heading-large mb-6">Alerts</h2>
              <div className="space-y-4">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    This is an informational alert. Use it to provide helpful context to users.
                  </AlertDescription>
                </Alert>
                <Alert className="border-green-200 bg-green-50 text-green-800">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    This is a success alert. Use it to confirm successful actions.
                  </AlertDescription>
                </Alert>
                <Alert className="border-yellow-200 bg-yellow-50 text-yellow-800">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    This is a warning alert. Use it to warn users about potential issues.
                  </AlertDescription>
                </Alert>
                <Alert className="border-red-200 bg-red-50 text-red-800">
                  <XCircle className="h-4 w-4" />
                  <AlertDescription>
                    This is an error alert. Use it to notify users about errors or failures.
                  </AlertDescription>
                </Alert>
              </div>
            </section>

            {/* Avatars Section */}
            <section>
              <h2 className="zap-text-heading-large mb-6">Avatars</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Avatar Variants</CardTitle>
                  <CardDescription>
                    User avatars in different sizes and states
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-center gap-6">
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>AB</AvatarFallback>
                    </Avatar>
                    <Avatar className="h-16 w-16">
                      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <Avatar className="h-20 w-20">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* Typography Tab */}
          <TabsContent value="typography" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Typography Scale</CardTitle>
                <CardDescription>
                  Complete typography system with consistent sizing and spacing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <h1 className="zap-text-display-large">Display Large (48px)</h1>
                  <p className="zap-text-body-large text-muted-foreground">
                    Used for hero headings and main page titles. This is the largest text in our system.
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h2 className="zap-text-display-medium">Display Medium (36px)</h2>
                  <p className="zap-text-body-large text-muted-foreground">
                    Used for section headings and major content divisions.
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="zap-text-heading-large">Heading Large (24px)</h3>
                  <p className="zap-text-body-large text-muted-foreground">
                    Used for card titles and important content headings.
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="zap-text-heading-medium">Heading Medium (20px)</h4>
                  <p className="zap-text-body-large text-muted-foreground">
                    Used for subsection headings and form labels.
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h5 className="zap-text-heading-small">Heading Small (16px)</h5>
                  <p className="zap-text-body-large text-muted-foreground">
                    Used for small headings and navigation items.
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <p className="zap-text-body-large">Body Large (18px)</p>
                  <p className="zap-text-body-large text-muted-foreground">
                    Used for large body text and descriptions. This paragraph demonstrates the body large style.
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <p className="zap-text-body-medium">Body Medium (16px)</p>
                  <p className="zap-text-body-medium text-muted-foreground">
                    Used for standard body text and navigation. This is the default body text size.
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <p className="zap-text-body-small">Body Small (14px)</p>
                  <p className="zap-text-body-small text-muted-foreground">
                    Used for small text, captions, and metadata. This is smaller body text.
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <p className="zap-text-caption">Caption (12px)</p>
                  <p className="zap-text-caption text-muted-foreground">
                    Used for labels, timestamps, and fine print. This is the smallest text in our system.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Colors Tab */}
          <TabsContent value="colors" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Color Palette</CardTitle>
                <CardDescription>
                  Complete color system with primary, neutral, and semantic colors
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div>
                  <h3 className="zap-text-heading-medium mb-4">Primary Colors</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="w-full h-16 bg-[#FF4F00] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Zapier Orange</p>
                      <p className="zap-text-caption text-muted-foreground">#FF4F00</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-16 bg-[#6366F1] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Zapier Blue</p>
                      <p className="zap-text-caption text-muted-foreground">#6366F1</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-16 bg-[#FFF3E6] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Orange Light</p>
                      <p className="zap-text-caption text-muted-foreground">#FFF3E6</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="zap-text-heading-medium mb-4">Neutral Colors</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <div className="w-full h-12 bg-[#FFFFFF] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">White</p>
                      <p className="zap-text-caption text-muted-foreground">#FFFFFF</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-12 bg-[#FBFBF8] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Warm White</p>
                      <p className="zap-text-caption text-muted-foreground">#FBFBF8</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-12 bg-[#F8F9FA] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Light Gray</p>
                      <p className="zap-text-caption text-muted-foreground">#F8F9FA</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-12 bg-[#6B7280] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Medium Gray</p>
                      <p className="zap-text-caption text-muted-foreground">#6B7280</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-12 bg-[#374151] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Dark Gray</p>
                      <p className="zap-text-caption text-muted-foreground">#374151</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-12 bg-[#2D2E2E] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Charcoal</p>
                      <p className="zap-text-caption text-muted-foreground">#2D2E2E</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-12 bg-[#201515] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Deep Charcoal</p>
                      <p className="zap-text-caption text-muted-foreground">#201515</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="zap-text-heading-medium mb-4">Semantic Colors</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="w-full h-16 bg-[#10B981] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Success Green</p>
                      <p className="zap-text-caption text-muted-foreground">#10B981</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-16 bg-[#F59E0B] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Warning Yellow</p>
                      <p className="zap-text-caption text-muted-foreground">#F59E0B</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-16 bg-[#EF4444] rounded-lg border"></div>
                      <p className="zap-text-body-small font-medium">Error Red</p>
                      <p className="zap-text-caption text-muted-foreground">#EF4444</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Spacing Tab */}
          <TabsContent value="spacing" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Spacing System</CardTitle>
                <CardDescription>
                  Consistent spacing scale based on 4px increments
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <h3 className="zap-text-heading-medium">Spacing Scale</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-4 h-4 bg-primary rounded"></div>
                      <span className="zap-text-body-medium">4px (xs)</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-primary rounded"></div>
                      <span className="zap-text-body-medium">8px (sm)</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-primary rounded"></div>
                      <span className="zap-text-body-medium">16px (md)</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-24 bg-primary rounded"></div>
                      <span className="zap-text-body-medium">24px (lg)</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-32 h-32 bg-primary rounded"></div>
                      <span className="zap-text-body-medium">32px (xl)</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-48 h-48 bg-primary rounded"></div>
                      <span className="zap-text-body-medium">48px (2xl)</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-64 h-64 bg-primary rounded"></div>
                      <span className="zap-text-body-medium">64px (3xl)</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="zap-text-heading-medium">Border Radius</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="space-y-2">
                      <div className="w-16 h-16 bg-primary rounded-none"></div>
                      <p className="zap-text-body-small font-medium">None (0px)</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-16 h-16 bg-primary rounded-small"></div>
                      <p className="zap-text-body-small font-medium">Small (4px)</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-16 h-16 bg-primary rounded-medium"></div>
                      <p className="zap-text-body-small font-medium">Medium (8px)</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-16 h-16 bg-primary rounded-large"></div>
                      <p className="zap-text-body-small font-medium">Large (12px)</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-16 h-16 bg-primary rounded-extra-large"></div>
                      <p className="zap-text-body-small font-medium">Extra Large (16px)</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="zap-text-heading-medium">Shadows</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="w-32 h-32 bg-card border rounded-lg shadow-subtle"></div>
                      <p className="zap-text-body-small font-medium">Subtle</p>
                      <p className="zap-text-caption text-muted-foreground">0 1px 3px rgba(0, 0, 0, 0.1)</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-32 h-32 bg-card border rounded-lg shadow-medium"></div>
                      <p className="zap-text-body-small font-medium">Medium</p>
                      <p className="zap-text-caption text-muted-foreground">0 4px 6px rgba(0, 0, 0, 0.1)</p>
                    </div>
                    <div className="space-y-2">
                      <div className="w-32 h-32 bg-card border rounded-lg shadow-large"></div>
                      <p className="zap-text-body-small font-medium">Large</p>
                      <p className="zap-text-caption text-muted-foreground">0 10px 25px rgba(0, 0, 0, 0.15)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
