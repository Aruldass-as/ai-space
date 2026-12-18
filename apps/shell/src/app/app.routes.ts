import { Route } from '@angular/router';
import {
  Admin,
  AdminPermissions,
  Assessment,
  BuildForBusiness,
  CourseDetails,
  CustomerPortal,
  Home,
  Login,
  MainWorkspace,
  ProjectDetails,
  Settings,
  Signup,
} from '@org/home';

export const appRoutes: Route[] = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'course-details',
    component: CourseDetails,
  },
  {
    path: 'build-for-business',
    component: BuildForBusiness,
  },
  {
    path: 'signup',
    component: Signup,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'main-workspace',
    component: MainWorkspace,
  },
  {
    path: 'assessment',
    component: Assessment,
  },
  {
    path: 'settings',
    component: Settings,
  },
  {
    path: 'admin-permissions',
    component: AdminPermissions,
  },
  {
    path: 'admin',
    component: Admin,
  },
  {
    path: 'project-details',
    component: ProjectDetails,
  },
  {
    path: 'customer-portal',
    component: CustomerPortal,
  },
];
