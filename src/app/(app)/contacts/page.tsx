"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Search,
  Plus,
  Users,
  UserPlus,
  Mail,
  Building2,
  MapPin,
  Filter,
} from "lucide-react";
import { toast } from "sonner";

const demoContacts = [
  { id: "1", name: "Sarah Johnson", headline: "VP Marketing @ TechCorp", company: "TechCorp", location: "San Francisco, CA", source: "COMMENTER" as const },
  { id: "2", name: "Alex Chen", headline: "Founder & CEO @ StartupXYZ", company: "StartupXYZ", location: "New York, NY", source: "LIKER" as const },
  { id: "3", name: "Maria Garcia", headline: "Leadership Coach | Author", company: "Self-employed", location: "Austin, TX", source: "MANUAL" as const },
  { id: "4", name: "David Kim", headline: "AI/ML Engineer @ BigTech", company: "BigTech", location: "Seattle, WA", source: "IMPORT" as const },
  { id: "5", name: "Emily Brown", headline: "Head of Product @ SaaS Co", company: "SaaS Co", location: "London, UK", source: "COMMENTER" as const },
];

const demoLists = [
  { id: "l1", name: "Top Engagers", description: "People who engage with my content regularly", memberCount: 45, isDynamic: true },
  { id: "l2", name: "Potential Clients", description: "Prospects for consulting services", memberCount: 23, isDynamic: false },
  { id: "l3", name: "Industry Leaders", description: "Key people in my niche", memberCount: 18, isDynamic: false },
];

const sourceColors = {
  MANUAL: "bg-gray-100 text-gray-700",
  IMPORT: "bg-blue-100 text-blue-700",
  LIKER: "bg-pink-100 text-pink-700",
  COMMENTER: "bg-purple-100 text-purple-700",
};

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContacts = demoContacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Contacts</h1>
          <p className="text-muted-foreground">Manage your LinkedIn network and leads</p>
        </div>
        <Dialog>
          <DialogTrigger>
            <Button className="bg-[#0A66C2] hover:bg-[#004182]">
              <UserPlus className="mr-2 h-4 w-4" />
              Add Contact
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Contact</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input placeholder="Full name" />
              </div>
              <div className="space-y-2">
                <Label>LinkedIn Profile URL</Label>
                <Input placeholder="https://linkedin.com/in/..." />
              </div>
              <div className="space-y-2">
                <Label>Headline</Label>
                <Input placeholder="Job title @ Company" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input placeholder="Company name" />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input placeholder="City, Country" />
                </div>
              </div>
              <Button className="w-full bg-[#0A66C2] hover:bg-[#004182]" onClick={() => toast.success("Contact added!")}>
                Add Contact
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="contacts">
        <TabsList>
          <TabsTrigger value="contacts">
            <Users className="mr-2 h-4 w-4" />
            All Contacts
          </TabsTrigger>
          <TabsTrigger value="lists">
            <Filter className="mr-2 h-4 w-4" />
            Lists
          </TabsTrigger>
        </TabsList>

        <TabsContent value="contacts" className="mt-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, headline, or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {filteredContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex items-center gap-4 p-4 hover:bg-accent/50 transition-colors"
                  >
                    <Avatar>
                      <AvatarFallback className="bg-[#0A66C2]/10 text-[#0A66C2]">
                        {contact.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{contact.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{contact.headline}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {contact.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {contact.location}
                        </span>
                      </div>
                    </div>
                    <Badge className={sourceColors[contact.source]} variant="secondary">
                      {contact.source}
                    </Badge>
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost">
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lists" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {demoLists.map((list) => (
              <Card key={list.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{list.name}</h3>
                    {list.isDynamic && (
                      <Badge variant="secondary" className="text-xs">Dynamic</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{list.description}</p>
                  <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {list.memberCount} contacts
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Add List Card */}
            <Card className="cursor-pointer hover:shadow-md transition-shadow border-dashed">
              <CardContent className="flex flex-col items-center justify-center p-5 text-muted-foreground h-full min-h-[140px]">
                <Plus className="h-8 w-8 mb-2" />
                <p className="text-sm font-medium">Create New List</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
