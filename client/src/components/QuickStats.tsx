import { useMemo } from "react";
import type { Customer } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  TrendingUp
} from "lucide-react";

interface QuickStatsProps {
  customers: Customer[];
}

export default function QuickStats({ customers }: QuickStatsProps) {
  const stats = useMemo(() => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const customersThisMonth = customers.filter(c => 
      new Date(c.createdAt) >= thirtyDaysAgo
    ).length;
    
    const customersThisWeek = customers.filter(c => 
      new Date(c.createdAt) >= sevenDaysAgo
    ).length;

    const customersWithEmail = customers.filter(c => c.email).length;
    const customersWithPhone = customers.filter(c => c.phone).length;
    const customersWithLocation = customers.filter(c => c.city && c.state).length;
    
    const uniqueStates = new Set(customers.map(c => c.state).filter(Boolean)).size;
    const uniqueCities = new Set(customers.map(c => c.city).filter(Boolean)).size;

    return {
      total: customers.length,
      thisMonth: customersThisMonth,
      thisWeek: customersThisWeek,
      withEmail: customersWithEmail,
      withPhone: customersWithPhone,
      withLocation: customersWithLocation,
      uniqueStates,
      uniqueCities,
      emailPercentage: customers.length > 0 ? Math.round((customersWithEmail / customers.length) * 100) : 0,
      phonePercentage: customers.length > 0 ? Math.round((customersWithPhone / customers.length) * 100) : 0,
    };
  }, [customers]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-4 mb-4 sm:mb-6">
      <Card className="glass-card border-primary/20 glow-effect">
        <CardContent className="p-2 sm:p-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-primary">Total</span>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-foreground mt-1">
            {stats.total}
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card border-chart-3/20 glow-effect">
        <CardContent className="p-2 sm:p-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-chart-3" />
            <span className="text-xs sm:text-sm font-medium text-chart-3">Este Mês</span>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-foreground mt-1">
            +{stats.thisMonth}
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card border-chart-2/20 glow-effect">
        <CardContent className="p-2 sm:p-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-chart-2" />
            <span className="text-xs sm:text-sm font-medium text-chart-2">Com Email</span>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-foreground mt-1">
            {stats.withEmail}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {stats.emailPercentage}%
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card border-chart-4/20 glow-effect">
        <CardContent className="p-2 sm:p-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-chart-4" />
            <span className="text-xs sm:text-sm font-medium text-chart-4">Com Telefone</span>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-foreground mt-1">
            {stats.withPhone}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {stats.phonePercentage}%
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card border-chart-5/20 glow-effect">
        <CardContent className="p-2 sm:p-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-chart-5" />
            <span className="text-xs sm:text-sm font-medium text-chart-5">Estados</span>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-foreground mt-1">
            {stats.uniqueStates}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {stats.uniqueCities} cidades
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card border-chart-1/20 glow-effect">
        <CardContent className="p-2 sm:p-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-chart-1" />
            <span className="text-xs sm:text-sm font-medium text-chart-1">Esta Semana</span>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-foreground mt-1">
            +{stats.thisWeek}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
