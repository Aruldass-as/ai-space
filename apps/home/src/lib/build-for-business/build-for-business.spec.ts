import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BuildForBusiness } from './build-for-business';

describe('BuildForBusiness', () => {
  let component: BuildForBusiness;
  let fixture: ComponentFixture<BuildForBusiness>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildForBusiness],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BuildForBusiness);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the Build for Business heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Build for Business',
    );
  });
});
