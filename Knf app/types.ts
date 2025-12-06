import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  id: number;
  label: string;
  value: string; // Using string for formatted numbers like "1,200+"
  icon: React.ReactNode;
}

export interface Program {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
}

export interface SuccessStory {
  id: number;
  quote: string;
  category: string;
  imageUrl: string;
}

export interface DonationAmount {
  value: number;
  label: string;
}