import React, { useState } from 'react';
import { Bell, Calendar, Check, Trash2, Recycle, Leaf } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
type WasteType = 'General' | 'Recycling' | 'Compost';
type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
interface Reminder {
  id: string;
  type: WasteType;
  day: DayOfWeek;
  active: boolean;
}
const DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export function BinReminderScheduler() {
  // Mock initial state
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', type: 'Recycling', day: 'Tue', active: true },
    { id: '2', type: 'General', day: 'Fri', active: true },
  ]);
  const [selectedType, setSelectedType] = useState<WasteType>('Recycling');
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Mon');
  const addReminder = () => {
    const exists = reminders.find(r => r.type === selectedType && r.day === selectedDay);
    if (exists) {
      toast.error(`A reminder for ${selectedType} on ${selectedDay} already exists.`);
      return;
    }
    const newReminder: Reminder = {
      id: crypto.randomUUID(),
      type: selectedType,
      day: selectedDay,
      active: true
    };
    setReminders([...reminders, newReminder]);
    toast.success('Reminder added successfully');
  };
  const toggleReminder = (id: string) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };
  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
    toast.success('Reminder removed');
  };
  const getIcon = (type: WasteType) => {
    switch (type) {
      case 'Recycling': return <Recycle className="w-4 h-4 text-blue-500" />;
      case 'Compost': return <Leaf className="w-4 h-4 text-green-500" />;
      default: return <Trash2 className="w-4 h-4 text-gray-500" />;
    }
  };
  const getColor = (type: WasteType) => {
    switch (type) {
      case 'Recycling': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Compost': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };
  return (
    <Card className="shadow-soft border-border/50 h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Bin Reminders
            </CardTitle>
            <CardDescription>Never miss a collection day again.</CardDescription>
          </div>
          <Button variant="outline" size="icon" className="rounded-full">
            <Bell className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add New Reminder Control */}
        <div className="bg-secondary/30 p-4 rounded-xl space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {(['General', 'Recycling', 'Compost'] as WasteType[]).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-lg border transition-all text-xs font-medium gap-1",
                  selectedType === type 
                    ? "bg-background border-primary shadow-sm text-primary" 
                    : "bg-transparent border-transparent hover:bg-background/50 text-muted-foreground"
                )}
              >
                {getIcon(type)}
                {type}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 bg-background p-1 rounded-lg border">
            {DAYS.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={cn(
                  "flex-1 py-1.5 rounded-md text-xs font-medium transition-colors",
                  selectedDay === day
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-secondary"
                )}
              >
                {day.charAt(0)}
              </button>
            ))}
          </div>
          <Button onClick={addReminder} className="w-full btn-gradient h-9">
            Add Reminder
          </Button>
        </div>
        {/* Active Reminders List */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Upcoming</h4>
          {reminders.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground text-sm">
              No reminders set. Add one above!
            </div>
          ) : (
            reminders.map((reminder) => (
              <div 
                key={reminder.id} 
                className="flex items-center justify-between p-3 rounded-xl border bg-card hover:shadow-sm transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center border", getColor(reminder.type))}>
                    {getIcon(reminder.type)}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{reminder.type} Collection</p>
                    <p className="text-xs text-muted-foreground">Every {reminder.day}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Switch 
                    checked={reminder.active} 
                    onCheckedChange={() => toggleReminder(reminder.id)} 
                  />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => deleteReminder(reminder.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}