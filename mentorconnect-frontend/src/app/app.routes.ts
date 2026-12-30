import { Routes } from '@angular/router';

import { Landing } from './features/landing/landing/landing';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { About } from './features/about/about';

import { DashboardLayout } from './dashboard/dashboard-layout/dashboard-layout';
import { StudentDashboard } from './dashboard/student-dashboard/student-dashboard';
import { MentorDashboard } from './dashboard/mentor-dashboard/mentor-dashboard';
import { ExpertDashboard } from './dashboard/expert-dashboard/expert-dashboard';

import { Discover } from './features/discover/discover';
import { Messages } from './features/messages/messages';
import { Profile } from './dashboard/profile/profile';
import { Settings } from './dashboard/settings/settings';

import { StudentLearning } from './dashboard/student-learning/student-learning';
import { Sessions } from './dashboard/sessions/sessions';
import { MyConnections } from './dashboard/my-connections/my-connections';
import { MyMentees } from './dashboard/my-mentees/my-mentees';
import { MentorshipRequests } from './dashboard/mentorship-requests/mentorship-requests';
import { ExpertiseRequests } from './dashboard/expertise-requests/expertise-requests';
import { AreasOfExpertise } from './dashboard/areas-of-expertise/areas-of-expertise';

import { AdminDashboard } from './dashboard/admin-dashboard/admin-dashboard';
import { AdminLayout } from './dashboard/admin-layout/admin-layout';
import { UserManagement } from './dashboard/admin-dashboard/user-management/user-management';
import { Approvals } from './dashboard/admin-dashboard/approvals/approvals';
import { Reports } from './dashboard/admin-dashboard/reports/reports';
import { AdminSettings } from './dashboard/admin-dashboard/admin-settings/admin-settings';

// a route guard
import { authGuard } from './core/guards/auth-guard';
// role guard
import { roleGuard } from './core/guards/role-guard';

export const routes: Routes = [
   { path: '', component: Landing},
   { path: 'login', component: Login },
   { path: 'register', component: Register },
   { path: 'about', component: About},
   { path: 'dashboard', component: DashboardLayout, canActivate: [authGuard],
      children: [
         { path: 'student',
          canActivate: [roleGuard],
          data: { role: 'STUDENT' } ,
           children: [
            { path: '', component: StudentDashboard },
            { path: 'learning', component: StudentLearning },
            { path: 'connections', component: MyConnections }
           ] 
          },
         { path: 'mentor',
          canActivate: [roleGuard],
          data: { role: 'MENTOR' },
           children: [
            { path: '', component: MentorDashboard },
            { path: 'sessions', component: Sessions },
            { path: 'mentees', component: MyMentees },
            { path: 'requests', component: MentorshipRequests }
           ] 
          },
         { path: 'expert',
          canActivate: [roleGuard],
          data: {  role: 'EXPERT' },
           children: [
            { path: '', component: ExpertDashboard },
            { path: 'sessions', component: Sessions },
            { path: 'connections', component: MyConnections },
            { path: 'requests', component: ExpertiseRequests },
            { path: 'expertise', component: AreasOfExpertise }
           ] 
          },
         { path: 'discover', component: Discover },
         { path: 'messages', component: Messages },
         { path: 'profile', component: Profile },
         { path: 'settings', component: Settings },
         { path: '', redirectTo: 'student', pathMatch: 'full' }
      ]
    },

    { path: 'admin', component: AdminLayout, canActivate: [authGuard, roleGuard],
      children: [
        { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
        { path: 'dashboard', component: AdminDashboard },
        { path: 'users', component: UserManagement },
        { path: 'approvals', component: Approvals },
        { path: 'reports', component: Reports },
        { path: 'settings', component: AdminSettings }
      ]
    }
];
