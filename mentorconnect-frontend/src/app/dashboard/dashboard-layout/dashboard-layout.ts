
import { Component, computed, signal } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { filter } from 'rxjs';

type DashboardRole = 'student' | 'mentor' | 'expert';

interface MenuItem {
  label: string;
  route: string;
}

@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css'
})
export class DashboardLayout {

  private currentRouter: Router;

  readonly currentRole = signal<DashboardRole>('student');

  readonly roleLabel = computed(() => {
    const role = this.currentRole();
    return role.charAt(0).toUpperCase() + role.slice(1);
  });

  readonly mainMenu = computed<MenuItem[]>(() => {

    const role = this.currentRole();

    const menus: Record<DashboardRole, MenuItem[]> = {

      student: [
        { label: 'Dashboard', route: '/dashboard/student' },
        { label: 'Discover', route: '/dashboard/discover' },
        { label: 'My Connections', route: '/dashboard/student/connections' },
        { label: 'Learning', route: '/dashboard/student/learning' },
        { label: 'Messages', route: '/dashboard/messages' }
      ],

      mentor: [
        { label: 'Dashboard', route: '/dashboard/mentor' },
        { label: 'Discover', route: '/dashboard/discover' },
        { label: 'My Mentees', route: '/dashboard/mentor/mentees' },
        { label: 'Mentorship Requests', route: '/dashboard/mentor/requests' },
        { label: 'Sessions', route: '/dashboard/mentor/sessions' },
        { label: 'Messages', route: '/dashboard/messages' }
      ],

      expert: [
        { label: 'Dashboard', route: '/dashboard/expert' },
        { label: 'Discover', route: '/dashboard/discover' },
        { label: 'My Connections', route: '/dashboard/expert/connections' },
        { label: 'Expertise Requests', route: '/dashboard/expert/requests' },
        { label: 'Areas of Expertise', route: '/dashboard/expert/expertise' },
        { label: 'Sessions', route: '/dashboard/expert/sessions' },
        { label: 'Messages', route: '/dashboard/messages' }
      ]

    };

    return menus[role];
  });

  readonly accountMenu: MenuItem[] = [
    { label: 'My Profile', route: '/dashboard/profile' },
    { label: 'Settings', route: '/dashboard/settings' }
  ];

  readonly accountName = computed(() => `${this.roleLabel()} Name`);

  constructor(router: Router) {
    this.currentRouter = router;

    this.updateRole();

    this.currentRouter.events
      .pipe(
        filter((event): event is NavigationEnd =>
          event instanceof NavigationEnd
        )
      )
      .subscribe(() => this.updateRole());
  }

  private updateRole(): void {
    const role = this.currentRouter.url.split('/')[2];

    if (
      role === 'student' ||
      role === 'mentor' ||
      role === 'expert'
    ) {
      this.currentRole.set(role);
    }
  }

  signout(): void {

    // Clear authentication tokens
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');

    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('refresh_token');

    // Clear user information
    localStorage.removeItem('user_role');
    localStorage.removeItem('is_staff');

    sessionStorage.removeItem('user_role');
    sessionStorage.removeItem('is_staff');

    // Redirect to login
    this.currentRouter.navigate(['/login']);

  }
}
