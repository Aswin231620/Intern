
'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/navbar';
import { getTeachers } from '@/lib/actions';
import { Teacher } from '@/lib/types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Calendar, Quote, GraduationCap } from 'lucide-react';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';

export default function TeachersDirectory() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getTeachers().then(setTeachers);
  }, []);

  const filtered = teachers.filter(t => 
    t.user?.first_name.toLowerCase().includes(search.toLowerCase()) ||
    t.user?.last_name.toLowerCase().includes(search.toLowerCase()) ||
    t.university_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-headline font-bold text-primary">Teachers Directory</h1>
              <p className="text-muted-foreground">Discover academic professionals from across the network.</p>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                className="pl-10 h-11 bg-white" 
                placeholder="Search by name or university..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <Card className="shadow-xl overflow-hidden border-none">
          <CardHeader className="bg-primary/5 border-b">
            <CardTitle className="text-lg flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Faculty Database
            </CardTitle>
            <CardDescription>Displaying data synchronized from AuthUser and Teacher records.</CardDescription>
          </CardHeader>
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[300px]">Educator</TableHead>
                <TableHead>University</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">
                    No teachers found matching your search.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((teacher) => (
                  <TableRow key={teacher.id} className="group hover:bg-muted/30">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 border group-hover:border-primary transition-colors">
                          <AvatarImage src={`https://picsum.photos/seed/${teacher.user_id}/100/100`} />
                          <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                            {teacher.user?.first_name[0]}{teacher.user?.last_name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{teacher.user?.first_name} {teacher.user?.last_name}</p>
                          <p className="text-xs text-muted-foreground">{teacher.user?.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3 text-accent" />
                        {teacher.university_name}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {teacher.year_joined}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize text-[10px] font-medium tracking-wider">
                        {teacher.gender}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                            View Philosophy
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl rounded-2xl">
                          <DialogHeader>
                            <div className="flex items-center gap-4 mb-4">
                              <Avatar className="w-14 h-14">
                                <AvatarImage src={`https://picsum.photos/seed/${teacher.user_id}/100/100`} />
                                <AvatarFallback>{teacher.user?.first_name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <DialogTitle className="text-2xl font-headline">{teacher.user?.first_name} {teacher.user?.last_name}</DialogTitle>
                                <p className="text-sm text-muted-foreground">{teacher.university_name}</p>
                              </div>
                            </div>
                          </DialogHeader>
                          <div className="bg-muted/50 p-6 rounded-xl relative">
                            <Quote className="absolute top-2 right-4 w-12 h-12 text-primary/10" />
                            <h4 className="font-headline font-semibold mb-3 flex items-center gap-2">
                              Teaching Philosophy
                            </h4>
                            <p className="text-muted-foreground leading-relaxed italic relative z-10">
                              "{teacher.teaching_philosophy || 'No teaching philosophy provided.'}"
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}
