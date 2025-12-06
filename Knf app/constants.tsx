import React from 'react';
import { 
  Heart, 
  Shield, 
  Users, 
  Utensils, 
  Stethoscope, 
  GraduationCap, 
  HandCoins, 
  EyeOff, 
  Phone, 
  Mail, 
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Menu,
  X
} from 'lucide-react';
import { NavItem, DonationAmount } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Our Mission', href: '#mission' },
  { label: 'Programs', href: '#programs' },
  { label: 'Stories', href: '#stories' },
  { label: 'Contact', href: '#contact' },
];

export const DONATION_AMOUNTS: DonationAmount[] = [
  { value: 1000, label: 'Small Help' },
  { value: 2500, label: 'Ration Bag' },
  { value: 5000, label: 'Medical Aid' },
  { value: 10000, label: 'Complete Family Support' },
];

export const CONTACT_NUMBERS = {
  primary: '+601128859233',
  secondary: '+923217664468'
};

export const ICONS = {
  Heart, 
  Shield, 
  Users, 
  Utensils, 
  Stethoscope, 
  GraduationCap, 
  HandCoins, 
  EyeOff, 
  Phone, 
  Mail, 
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Menu,
  X
};
