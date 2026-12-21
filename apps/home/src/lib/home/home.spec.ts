import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, vi } from 'vitest';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the Stitch home hero', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Learn to Build',
    );
  });

  it('should link the learning card to Course Details', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a[href="/course-details"]')).toBeTruthy();
  });

  it('should link the business card to Build for Business', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(
      compiled.querySelector('a[href="/build-for-business"]'),
    ).toBeTruthy();
  });

  it('should link the signup button to Signup', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a[href="/signup"]')).toBeTruthy();
  });

  it('should link the login button to Login', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a[href="/login"]')).toBeTruthy();
  });

  it('should automatically advance to the next slide', () => {
    fixture.destroy();
    vi.useFakeTimers();

    fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#hero-slide-title')?.textContent).toContain(
      'Customer Discovery',
    );

    vi.advanceTimersByTime(4500);
    fixture.detectChanges();

    expect(compiled.querySelector('#hero-slide-title')?.textContent).toContain(
      'Solution Architecture',
    );
    expect(compiled.querySelector('#hero-slide-step')?.textContent).toContain(
      '02 / 08',
    );
  });
});

afterEach(() => {
  vi.useRealTimers();
});
