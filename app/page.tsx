/**
 * @file page.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Root page for FreeChatium app with Next.js 16.
 *
 * @since 2025-10-24
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { ThemeToggle } from './components/ui/theme-toggle';
import { Button } from './components/ui/button';
import { Card, CardHeader, CardBody, CardFooter } from './components/ui/card';
import { Input } from './components/ui/input';

// ---------- PAGE
/**
 * Home page component.
 */
export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">FreeChatium</h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button variant="outline" size="sm">
              Sign In
            </Button>
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl font-bold tracking-tight">
          Multi-Model AI Chat Platform
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          Experience the power of multiple AI models in one unified platform.
          Chat, create, and collaborate with cutting-edge AI technology.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Button variant="primary" size="lg">
            Start Chatting
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <h3 className="mb-12 text-center text-3xl font-bold">Features</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card variant="elevated" animation="fade-in">
              <CardHeader>
                <h4 className="text-xl font-semibold">Multi-Model Support</h4>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 dark:text-gray-400">
                  Access multiple AI models from different providers in one
                  place. Switch between models seamlessly.
                </p>
              </CardBody>
            </Card>

            <Card variant="elevated" animation="fade-in">
              <CardHeader>
                <h4 className="text-xl font-semibold">Real-Time Chat</h4>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 dark:text-gray-400">
                  Engage in real-time conversations with AI models. Fast,
                  responsive, and intuitive interface.
                </p>
              </CardBody>
            </Card>

            <Card variant="elevated" animation="fade-in">
              <CardHeader>
                <h4 className="text-xl font-semibold">Conversation History</h4>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 dark:text-gray-400">
                  Save and revisit your conversations anytime. Organize chats
                  with tags and folders.
                </p>
              </CardBody>
            </Card>

            <Card variant="elevated" animation="fade-in">
              <CardHeader>
                <h4 className="text-xl font-semibold">Custom Prompts</h4>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 dark:text-gray-400">
                  Create and save custom prompts for repeated tasks. Share
                  prompts with your team.
                </p>
              </CardBody>
            </Card>

            <Card variant="elevated" animation="fade-in">
              <CardHeader>
                <h4 className="text-xl font-semibold">Dark Mode</h4>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 dark:text-gray-400">
                  Beautiful dark mode for comfortable extended use. Automatic
                  theme switching based on preferences.
                </p>
              </CardBody>
            </Card>

            <Card variant="elevated" animation="fade-in">
              <CardHeader>
                <h4 className="text-xl font-semibold">Secure & Private</h4>
              </CardHeader>
              <CardBody>
                <p className="text-gray-600 dark:text-gray-400">
                  Your conversations are encrypted and secure. Full control over
                  your data and privacy.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <Card variant="elevated" size="lg" className="mx-auto max-w-3xl">
          <CardHeader>
            <h3 className="text-center text-3xl font-bold">
              Ready to Get Started?
            </h3>
          </CardHeader>
          <CardBody>
            <p className="text-center text-gray-600 dark:text-gray-400">
              Join thousands of users already using FreeChatium to enhance their
              productivity with AI.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <Input
                placeholder="Enter your email"
                type="email"
                size="lg"
                className="flex-1"
              />
              <Button variant="primary" size="lg">
                Get Started Free
              </Button>
            </div>
          </CardBody>
          <CardFooter>
            <p className="text-center text-sm text-gray-500">
              No credit card required. Start chatting in seconds.
            </p>
          </CardFooter>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © 2025 FreeChatium. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Button variant="link" size="sm">
                Privacy
              </Button>
              <Button variant="link" size="sm">
                Terms
              </Button>
              <Button variant="link" size="sm">
                Contact
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
