import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { App } from './app';
import { appRoutes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(appRoutes)],
    }).compileComponents();
  });

  it('should render a router outlet', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });

  it('should render Home on the root route', () => {
    expect(appRoutes[0].path).toBe('');
    expect(appRoutes[0].component).toBe(Home);
  });

  it('should render CourseDetails on its route', () => {
    expect(appRoutes[1].path).toBe('course-details');
    expect(appRoutes[1].component).toBe(CourseDetails);
  });

  it('should render BuildForBusiness on its route', () => {
    expect(appRoutes[2].path).toBe('build-for-business');
    expect(appRoutes[2].component).toBe(BuildForBusiness);
  });

  it('should render Signup on its route', () => {
    expect(appRoutes[3].path).toBe('signup');
    expect(appRoutes[3].component).toBe(Signup);
  });

  it('should render Login on its route', () => {
    expect(appRoutes[4].path).toBe('login');
    expect(appRoutes[4].component).toBe(Login);
  });

  it('should render MainWorkspace on its route', () => {
    expect(appRoutes[5].path).toBe('main-workspace');
    expect(appRoutes[5].component).toBe(MainWorkspace);
  });

  it('should render Assessment on its route', () => {
    expect(appRoutes[6].path).toBe('assessment');
    expect(appRoutes[6].component).toBe(Assessment);
  });

  it('should render Settings on its route', () => {
    expect(appRoutes[7].path).toBe('settings');
    expect(appRoutes[7].component).toBe(Settings);
  });

  it('should render AdminPermissions on its route', () => {
    expect(appRoutes[8].path).toBe('admin-permissions');
    expect(appRoutes[8].component).toBe(AdminPermissions);
  });

  it('should render Admin on its route', () => {
    expect(appRoutes[9].path).toBe('admin');
    expect(appRoutes[9].component).toBe(Admin);
  });

  it('should render ProjectDetails on its route', () => {
    expect(appRoutes[10].path).toBe('project-details');
    expect(appRoutes[10].component).toBe(ProjectDetails);
  });

  it('should render CustomerPortal on its route', () => {
    expect(appRoutes[11].path).toBe('customer-portal');
    expect(appRoutes[11].component).toBe(CustomerPortal);
  });
});
