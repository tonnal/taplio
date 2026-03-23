"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { UserPlus, Shield, PenSquare, Eye, Crown } from "lucide-react";
import { toast } from "sonner";

const demoMembers = [
  { id: "1", name: "You", email: "you@example.com", role: "ADMIN" as const, joinedAt: "2026-01-15" },
  { id: "2", name: "Jane Writer", email: "jane@example.com", role: "WRITER" as const, joinedAt: "2026-02-01" },
  { id: "3", name: "Bob Client", email: "bob@example.com", role: "CLIENT" as const, joinedAt: "2026-03-10" },
];

const roleConfig = {
  ADMIN: { label: "Admin", icon: Shield, color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400", description: "Full access" },
  WRITER: { label: "Writer", icon: PenSquare, color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400", description: "Create & edit drafts" },
  CLIENT: { label: "Client", icon: Eye, color: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300", description: "View analytics only" },
};

export default function TeamPage() {
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("WRITER");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Team</h1>
          <p className="text-muted-foreground">Manage your organization and team members</p>
        </div>
        <Dialog>
          <DialogTrigger>
            <Button className="bg-[#0A66C2] hover:bg-[#004182]">
              <UserPlus className="mr-2 h-4 w-4" />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite Team Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Email address</Label>
                <Input
                  placeholder="colleague@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={inviteRole} onValueChange={(v) => v && setInviteRole(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ADMIN">Admin — Full access</SelectItem>
                    <SelectItem value="WRITER">Writer — Create & edit drafts</SelectItem>
                    <SelectItem value="CLIENT">Client — View analytics only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                className="w-full bg-[#0A66C2] hover:bg-[#004182]"
                onClick={() => {
                  toast.success(`Invitation sent to ${inviteEmail}`);
                  setInviteEmail("");
                }}
              >
                Send Invitation
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Organization Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Crown className="h-5 w-5 text-yellow-500" />
            My Organization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold">{demoMembers.length}</p>
              <p className="text-sm text-muted-foreground">Members</p>
            </div>
            <div>
              <p className="text-2xl font-bold">47</p>
              <p className="text-sm text-muted-foreground">Posts Created</p>
            </div>
            <div>
              <p className="text-2xl font-bold">Growth</p>
              <p className="text-sm text-muted-foreground">Current Plan</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Members List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Team Members</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {demoMembers.map((member) => {
              const role = roleConfig[member.role];
              return (
                <div
                  key={member.id}
                  className="flex items-center gap-4 rounded-lg border p-4"
                >
                  <Avatar>
                    <AvatarFallback className="bg-[#0A66C2]/10 text-[#0A66C2]">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>
                  <Badge className={role.color} variant="secondary">
                    <role.icon className="mr-1 h-3 w-3" />
                    {role.label}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    Joined {new Date(member.joinedAt).toLocaleDateString()}
                  </p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Roles Explanation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Role Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {Object.entries(roleConfig).map(([key, config]) => (
              <div key={key} className="rounded-lg border p-4">
                <div className="flex items-center gap-2 mb-2">
                  <config.icon className="h-4 w-4" />
                  <span className="font-medium text-sm">{config.label}</span>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {key === "ADMIN" && (
                    <>
                      <li>Full access to all features</li>
                      <li>Manage team members</li>
                      <li>Publish posts</li>
                      <li>View & export analytics</li>
                    </>
                  )}
                  {key === "WRITER" && (
                    <>
                      <li>Create & edit draft posts</li>
                      <li>Submit for review</li>
                      <li>View own analytics</li>
                      <li>Cannot publish directly</li>
                    </>
                  )}
                  {key === "CLIENT" && (
                    <>
                      <li>View analytics dashboard</li>
                      <li>Export reports</li>
                      <li>Read-only access</li>
                      <li>Cannot create or edit posts</li>
                    </>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
