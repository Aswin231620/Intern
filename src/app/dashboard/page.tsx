
'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AuthUser } from '@/lib/types';
import { Mail, Calendar, GraduationCap, MapPin, Edit3, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem('eduhub_user');
    if (!savedUser) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(savedUser));
  }, []);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="space-y-6">
            <Card className="overflow-hidden border-none shadow-xl">
              <div className="h-24 bg-primary" />
              <CardContent className="relative pt-12 text-center">
                <Avatar className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 border-4 border-white shadow-lg">
                  <AvatarImage src={`https://picsum.photos/seed/${user.id}/200/200`} />
                  <AvatarFallback className="bg-primary text-white text-2xl font-bold">
                    {user.first_name[0]}{user.last_name[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <h2 className="text-2xl font-headline font-bold">{user.first_name} {user.last_name}</h2>
                  <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                    <Mail className="w-3 h-3" />
                    {user.email}
                  </div>
                </div>
                <div className="flex justify-center gap-2 mt-4">
                  <Badge variant="secondary" className="bg-accent/10 text-accent border-none px-3">Verified Faculty</Badge>
                  <Badge variant="outline" className="text-xs">ID: {user.id.toUpperCase()}</Badge>
                </div>
                <Button variant="outline" className="w-full mt-6 gap-2">
                  <Edit3 className="w-4 h-4" />
                  Edit Account
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Security Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Token Authentication</p>
                    <p className="text-xs text-muted-foreground">Active and Secure</p>
                  </div>
                </div>
                <div className="p-3 bg-muted rounded-lg font-mono text-[10px] break-all">
                  Token: {user.token?.substring(0, 30)}...
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-headline font-bold">My Account Dashboard</h1>
              <span className="text-sm text-muted-foreground">Last updated: Today</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Professional Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-sm font-medium">Institution</span>
                    <span className="text-sm text-muted-foreground">Associated University</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-sm font-medium">Role</span>
                    <span className="text-sm text-muted-foreground">Faculty Member</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Account Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-sm font-medium">Member Since</span>
                    <span className="text-sm text-muted-foreground">2024</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-sm font-medium">Last Login</span>
                    <span className="text-sm text-muted-foreground">Just now</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Welcome to EduHub Pro</CardTitle>
                <CardDescription>You are currently logged in with a secure session token.</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-sm">
                <p className="text-muted-foreground leading-relaxed">
                  Your account is fully synchronized with our academic directory. Fellow researchers and students can now find your professional profile based on your university affiliation. 
                  You can enhance your profile by adding more details about your research interests and publications in the full profile editor.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
