import Image from "next/image";
import Link from "next/link";
import { Zap, Palette, Type, Layout } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-card border-b">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="zap-text-display-large text-foreground mb-6">
              Zapier Design System
            </h1>
            <p className="zap-text-body-large text-muted-foreground">
              A comprehensive design system inspired by Zapier's clean and functional interface. 
              Built with modern web technologies and optimized for developer experience.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* UI Components Card */}
          <div className="bg-card border rounded-lg p-6 hover:shadow-medium transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Layout className="w-5 h-5 text-primary" />
              </div>
              <h2 className="zap-text-heading-medium">UI Components</h2>
            </div>
            <p className="zap-text-body-medium text-muted-foreground mb-6">
              Explore our comprehensive collection of reusable UI components built with the Zapier design system.
            </p>
            <Link 
              href="/ui-components"
              className="inline-flex items-center gap-2 text-primary hover:underline zap-text-body-medium font-medium"
            >
              View Components
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Design Tokens Card */}
          <div className="bg-card border rounded-lg p-6 hover:shadow-medium transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Palette className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="zap-text-heading-medium">Design Tokens</h2>
            </div>
            <p className="zap-text-body-medium text-muted-foreground mb-6">
              Consistent colors, typography, spacing, and other design tokens that ensure visual harmony.
            </p>
            <Link 
              href="/ui-components?tab=colors"
              className="inline-flex items-center gap-2 text-primary hover:underline zap-text-body-medium font-medium"
            >
              View Tokens
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Typography Card */}
          <div className="bg-card border rounded-lg p-6 hover:shadow-medium transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Type className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="zap-text-heading-medium">Typography</h2>
            </div>
            <p className="zap-text-body-medium text-muted-foreground mb-6">
              A complete typography system with consistent sizing, spacing, and hierarchy.
            </p>
            <Link 
              href="/ui-components?tab=typography"
              className="inline-flex items-center gap-2 text-primary hover:underline zap-text-body-medium font-medium"
            >
              View Typography
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h2 className="zap-text-heading-large mb-8 text-center">Why Choose Our Design System?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="zap-text-heading-small mb-2">Fast & Efficient</h3>
              <p className="zap-text-body-small text-muted-foreground">
                Built with performance in mind, ensuring smooth interactions and quick load times.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Palette className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="zap-text-heading-small mb-2">Consistent Design</h3>
              <p className="zap-text-body-small text-muted-foreground">
                Unified design language across all components and interfaces.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Type className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="zap-text-heading-small mb-2">Accessible</h3>
              <p className="zap-text-body-small text-muted-foreground">
                Built with accessibility in mind, following WCAG guidelines.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Layout className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="zap-text-heading-small mb-2">Developer Friendly</h3>
              <p className="zap-text-body-small text-muted-foreground">
                Easy to use, well-documented, and highly customizable components.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <Zap className="w-3 h-3 text-primary-foreground" />
              </div>
              <span className="zap-text-body-medium font-medium">Zapier Design System</span>
            </div>
            <p className="zap-text-body-small text-muted-foreground">
              Built with Next.js, Tailwind CSS, and Radix UI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
