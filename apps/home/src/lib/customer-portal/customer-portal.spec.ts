import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CustomerPortal } from './customer-portal';

describe('CustomerPortal', () => {
  let component: CustomerPortal;
  let fixture: ComponentFixture<CustomerPortal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerPortal],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerPortal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the Customer Portal heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Project Details & Progress',
    );
  });
});
