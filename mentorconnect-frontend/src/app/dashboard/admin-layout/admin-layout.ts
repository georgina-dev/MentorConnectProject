
import { Component } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';

interface AdminMenuItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-admin-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css'
})
export class AdminLayout {

  mainMenu: AdminMenuItem[] = [
    {
      label: 'Dashboard',
      route: '/admin/dashboard',
      icon: '▦'
    },
    {
      label: 'User Management',
      route: '/admin/users',
      icon: '♙'
    },
    {
      label: 'Approvals',
      route: '/admin/approvals',
      icon: '✓'
    },
    {
      label: 'Reports & Analytics',
      route: '/admin/reports',
      icon: '▤'
    }
  ];

  accountMenu: AdminMenuItem[] = [
    {
      label: 'Settings',
      route: '/admin/settings',
      icon: '⚙'
    }
  ];

  adminName = 'Administrator';
  adminRole = 'Platform Admin';
}
