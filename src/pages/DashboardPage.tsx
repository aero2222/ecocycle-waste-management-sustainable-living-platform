import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ImpactCharts } from '@/components/dashboard/ImpactCharts';
import { BinReminderScheduler } from '@/components/dashboard/BinReminderScheduler';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Recycle, TrendingUp, History } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
export function DashboardPage() {
  const user = useAppStore(s => s.user);
  const [activeTab, setActiveTab] = useState('overview');
  if (!user) {
    return (
      <AppLayout container>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary animate-pulse">
            <Leaf className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold">Your Eco Journey Starts Here</h1>
          <p className="text-muted-foreground max-w-md text-lg">
            Sign in to track your recycling impact, set bin reminders, and earn sustainability badges.
          </p>
          <Button size="lg" className="rounded-full px-8 btn-gradient">
            Sign In / Sign Up
          </Button>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout container>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Welcome back, {user.name.split(' ')[0]}!</h1>
            <p className="text-muted-foreground">Here's your sustainability impact at a glance.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-full" asChild>
              <Link to="/scanner">Scan Item</Link>
            </Button>
            <Button className="rounded-full btn-gradient" asChild>
              <Link to="/creations">Find Ideas</Link>
            </Button>
          </div>
        </div>
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="shadow-sm border-border/50 bg-gradient-to-br from-green-50 to-transparent dark:from-green-900/20">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-600 dark:text-green-400">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Eco Score</p>
                <h3 className="text-2xl font-bold">850</h3>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm border-border/50">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Recycle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Items Recycled</p>
                <h3 className="text-2xl font-bold">124</h3>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm border-border/50">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center text-orange-600 dark:text-orange-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Waste Saved</p>
                <h3 className="text-2xl font-bold">42 kg</h3>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm border-border/50">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400">
                <History className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Streak</p>
                <h3 className="text-2xl font-bold">12 Days</h3>
              </div>
            </CardContent>
          </Card>
        </div>
        {/* Main Dashboard Content */}
        <Tabs defaultValue="overview" className="space-y-6" onValueChange={setActiveTab}>
          <TabsList className="bg-secondary/50 p-1 rounded-full">
            <TabsTrigger value="overview" className="rounded-full px-6">Overview</TabsTrigger>
            <TabsTrigger value="history" className="rounded-full px-6">Scan History</TabsTrigger>
            <TabsTrigger value="reminders" className="rounded-full px-6">Bin Reminders</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ImpactCharts />
              </div>
              <div className="lg:col-span-1">
                <BinReminderScheduler />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Recent Scans</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <History className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p>Your scan history will appear here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="reminders">
            <div className="max-w-2xl mx-auto">
              <BinReminderScheduler />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}