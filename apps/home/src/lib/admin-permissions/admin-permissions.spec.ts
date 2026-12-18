import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AdminPermissions } from './admin-permissions';

describe('AdminPermissions', () => {
  let component: AdminPermissions;
  let fixture: ComponentFixture<AdminPermissions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPermissions],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminPermissions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the Admin Console heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Admin Console',
    );
  });
});
