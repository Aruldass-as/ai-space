import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MainWorkspace } from './main-workspace';

describe('MainWorkspace', () => {
  let component: MainWorkspace;
  let fixture: ComponentFixture<MainWorkspace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainWorkspace],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(MainWorkspace);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the workspace heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Implement Rate-Limited API Middleware',
    );
  });

  it('should link the profile icon to Settings', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#profile-menu-btn')).toBeTruthy();
  });

  it('should open the profile menu', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const button =
      compiled.querySelector<HTMLButtonElement>('#profile-menu-btn');
    const menu = compiled.querySelector<HTMLElement>('#profile-dropdown');

    button?.click();
    fixture.detectChanges();

    expect(menu?.hidden).toBe(false);
  });

  it('should link the Assessment CTA to Assessment', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a[href="/assessment"]')).toBeTruthy();
  });

  it('should hide the course list panel', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('#toggle-course-panel')?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('#course-list-panel')?.hasAttribute('hidden')).toBe(
      true,
    );
    expect(compiled.querySelector('#course-toggle-label')?.textContent).toContain(
      'Show courses',
    );
  });

  it('should hide the AI tool panel', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('#toggle-ai-panel')?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('#ai-tool-panel')?.hasAttribute('hidden')).toBe(
      true,
    );
    expect(compiled.querySelector('#ai-toggle-label')?.textContent).toContain(
      'Show AI tool',
    );
  });

  it('should show the second lesson page', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    compiled
      .querySelector<HTMLButtonElement>('.page-btn[data-page-target="2"]')
      ?.click();
    fixture.detectChanges();

    expect(compiled.textContent).toContain('11. Integration Test Suites');
    expect(compiled.querySelector('.page-range')?.textContent).toContain(
      '11–12 of 12',
    );
  });
});
