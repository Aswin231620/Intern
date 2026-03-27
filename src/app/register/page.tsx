
'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { createTeacherProfile } from '@/lib/actions';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { generateTeachingPhilosophy } from '@/ai/flows/generate-teaching-philosophy-flow';
import { Sparkles, Loader2, UserPlus, BookOpen } from 'lucide-react';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    university_name: '',
    gender: 'other',
    year_joined: new Date().getFullYear(),
    teaching_philosophy: ''
  });

  const handleAiGenerate = async () => {
    if (!formData.university_name) {
      toast({ title: 'Context Missing', description: 'Please enter your university name first.', variant: 'destructive' });
      return;
    }
    setAiLoading(true);
    try {
      const result = await generateTeachingPhilosophy({
        academicContext: `University: ${formData.university_name}`,
        keywords: 'Innovation, Student-centric, Collaboration'
      });
      setFormData(prev => ({ ...prev, teaching_philosophy: result.philosophyStatement }));
      toast({ title: 'Philosophy Generated', description: 'AI has crafted your statement.' });
    } catch (err) {
      toast({ title: 'Error', description: 'Failed to generate philosophy.', variant: 'destructive' });
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await createTeacherProfile(formData as any);
      if (res.success) {
        localStorage.setItem('eduhub_user', JSON.stringify(res.user));
        toast({ title: 'Success', description: 'Profile created successfully!' });
        router.push('/dashboard');
      }
    } catch (err) {
      toast({ title: 'Error', description: 'Could not complete registration.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />
      <div className="container mx-auto px-4 pt-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-headline font-bold text-primary">Join EduHub Pro</h1>
            <p className="text-muted-foreground">Complete your professional teacher profile in one step.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
            {/* Account Details */}
            <Card className="shadow-lg border-primary/10">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <UserPlus className="w-5 h-5 text-primary" />
                  Account Information
                </CardTitle>
                <CardDescription>Enter your primary authentication details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first_name">First Name</Label>
                    <Input id="first_name" required value={formData.first_name} onChange={e => setFormData({ ...formData, first_name: e.target.value })} placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last_name">Last Name</Label>
                    <Input id="last_name" required value={formData.last_name} onChange={e => setFormData({ ...formData, last_name: e.target.value })} placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="john.doe@university.edu" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} placeholder="••••••••" />
                </div>
              </CardContent>
            </Card>

            {/* Teacher Details */}
            <Card className="shadow-lg border-accent/10">
              <CardHeader className="bg-accent/5">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BookOpen className="w-5 h-5 text-accent" />
                  Academic Profile
                </CardTitle>
                <CardDescription>Professional data for your directory listing.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="space-y-2">
                  <Label htmlFor="university">University Name</Label>
                  <Input id="university" required value={formData.university_name} onChange={e => setFormData({ ...formData, university_name: e.target.value })} placeholder="Oxford University" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select onValueChange={v => setFormData({ ...formData, gender: v as any })}>
                      <SelectTrigger id="gender">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Year Joined</Label>
                    <Input id="year" type="number" required value={formData.year_joined} onChange={e => setFormData({ ...formData, year_joined: parseInt(e.target.value) })} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="philosophy">Teaching Philosophy</Label>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleAiGenerate}
                      disabled={aiLoading}
                      className="text-accent hover:text-accent hover:bg-accent/10 gap-1 text-xs"
                    >
                      {aiLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      AI Assist
                    </Button>
                  </div>
                  <Textarea 
                    id="philosophy" 
                    className="min-h-[120px] text-sm" 
                    placeholder="Describe your educational goals..."
                    value={formData.teaching_philosophy}
                    onChange={e => setFormData({ ...formData, teaching_philosophy: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="md:col-span-2 pt-4">
              <Button type="submit" size="lg" disabled={loading} className="w-full bg-primary hover:bg-primary/90 rounded-xl h-14 text-lg">
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                Complete Registration & Setup Profile
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
