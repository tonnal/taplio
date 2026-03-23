"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  User,
  Link as LinkIcon,
  Bell,
  CreditCard,
  Sparkles,
  Check,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [name, setName] = useState("John Doe");
  const [email] = useState("john@example.com");
  const [timezone, setTimezone] = useState("America/New_York");
  const [linkedinConnected, setLinkedinConnected] = useState(false);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">
            <User className="mr-2 h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="linkedin">
            <LinkIcon className="mr-2 h-4 w-4" />
            LinkedIn
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="billing">
            <CreditCard className="mr-2 h-4 w-4" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="ai">
            <Sparkles className="mr-2 h-4 w-4" />
            AI
          </TabsTrigger>
        </TabsList>

        {/* Profile */}
        <TabsContent value="profile" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input value={email} disabled />
                <p className="text-xs text-muted-foreground">Email cannot be changed</p>
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select value={timezone} onValueChange={(v) => v && setTimezone(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                    <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                    <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                    <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                    <SelectItem value="Europe/London">London (GMT)</SelectItem>
                    <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                    <SelectItem value="Asia/Kolkata">India (IST)</SelectItem>
                    <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={() => toast.success("Profile updated!")} className="bg-[#0A66C2] hover:bg-[#004182]">
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* LinkedIn */}
        <TabsContent value="linkedin" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>LinkedIn Connection</CardTitle>
            </CardHeader>
            <CardContent>
              {linkedinConnected ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20">
                    <Check className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-sm">LinkedIn Connected</p>
                      <p className="text-xs text-muted-foreground">Your account is linked and ready for posting</p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={() => setLinkedinConnected(false)}>
                    Disconnect LinkedIn
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Connect your LinkedIn account to publish posts, track analytics, and engage with your network.
                  </p>
                  <Button
                    onClick={() => {
                      setLinkedinConnected(true);
                      toast.success("LinkedIn connected!");
                    }}
                    className="bg-[#0A66C2] hover:bg-[#004182]"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Connect LinkedIn
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { label: "Post published", description: "When a scheduled post is published" },
                { label: "Post failed", description: "When a post fails to publish" },
                { label: "New comments", description: "When someone comments on your posts" },
                { label: "Weekly report", description: "Weekly analytics summary" },
                { label: "AI credits low", description: "When AI credits are running low" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold">Growth Plan</p>
                  <p className="text-sm text-muted-foreground">$49/month</p>
                </div>
                <Button variant="outline">Manage Subscription</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage This Month</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>AI Credits</span>
                  <span>33 / 100</span>
                </div>
                <div className="h-2 rounded-full bg-secondary">
                  <div className="h-full w-1/3 rounded-full bg-[#0A66C2]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Comment Credits</span>
                  <span>12 / 50</span>
                </div>
                <div className="h-2 rounded-full bg-secondary">
                  <div className="h-full w-[24%] rounded-full bg-purple-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { name: "Starter", price: "$19", features: ["50 AI credits/mo", "10 scheduled posts", "Basic analytics"] },
              { name: "Growth", price: "$49", features: ["100 AI credits/mo", "Unlimited posts", "Full analytics", "Team features"], popular: true },
              { name: "Pro", price: "$99", features: ["500 AI credits/mo", "Everything in Growth", "API access", "Priority support"] },
            ].map((plan) => (
              <Card key={plan.name} className={plan.popular ? "border-[#0A66C2] border-2" : ""}>
                <CardContent className="p-5">
                  {plan.popular && (
                    <Badge className="mb-2 bg-[#0A66C2]">Popular</Badge>
                  )}
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <p className="text-2xl font-bold mt-1">{plan.price}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                  <ul className="mt-4 space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full mt-4 ${plan.popular ? "bg-[#0A66C2] hover:bg-[#004182]" : ""}`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.popular ? "Current Plan" : "Switch"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* AI */}
        <TabsContent value="ai" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Default Tone</Label>
                <Select defaultValue="professional">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="casual">Casual</SelectItem>
                    <SelectItem value="storytelling">Storytelling</SelectItem>
                    <SelectItem value="controversial">Controversial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Default Language</Label>
                <Select defaultValue="en">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Topics / Niche</Label>
                <Input placeholder="e.g., AI, startups, leadership, marketing" />
                <p className="text-xs text-muted-foreground">
                  AI will use these to generate more relevant content
                </p>
              </div>
              <Button onClick={() => toast.success("AI preferences saved!")} className="bg-[#0A66C2] hover:bg-[#004182]">
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
