import {
  ArrowDownRight,
  ArrowRight,
  Briefcase,
  Calculator,
  Clock,
  Eye,
  Hammer,
  HeartHandshake,
  Home,
  Layout,
  MapPin,
  MapPinned,
  MessageSquareOff,
  MonitorX,
  Repeat,
  SearchX,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Smile,
  Stethoscope,
  Target,
  TrendingUp,
  UserMinus,
  Users,
  UtensilsCrossed,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  MapPin,
  Eye,
  Clock,
  HeartHandshake,
  TrendingUp,
  UserMinus,
  MonitorX,
  Repeat,
  ArrowDownRight,
  SearchX,
  MessageSquareOff,
  Layout,
  MapPinned,
  Workflow,
  ShoppingBag,
  Users,
  ShieldCheck,
  Briefcase,
  Zap,
  Target,
  Hammer,
  Home,
  UtensilsCrossed,
  Smile,
  Stethoscope,
  Shield,
  Calculator,
  ArrowRight,
};

export function DynamicIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Briefcase;
  return <Icon className={className} aria-hidden />;
}

export { ArrowRight };
