import {
  Component,
  computed,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface HeroSlide {
  title: string;
  src: string;
}

@Component({
  selector: 'lib-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  protected readonly slides: HeroSlide[] = [
    {
      title: 'Customer Discovery',
      src: '/images/slide_customer_discovery.jpg',
    },
    {
      title: 'Solution Architecture',
      src: '/images/slide_solution_architecture.jpg',
    },
    {
      title: 'Application Development',
      src: '/images/slide_application_development.jpg',
    },
    {
      title: 'System Integration',
      src: '/images/slide_system_integration.jpg',
    },
    { title: 'AI Engineering', src: '/images/slide_ai_engineering.jpg' },
    {
      title: 'Cloud & Deployment',
      src: '/images/slide_cloud_deployment.jpg',
    },
    {
      title: 'Testing & Monitoring',
      src: '/images/slide_testing_monitoring.jpg',
    },
    {
      title: 'Customer Collaboration',
      src: '/images/slide_customer_collaboration.jpg',
    },
  ];

  protected readonly slideIndex = signal(0);
  protected readonly currentSlide = computed(
    () => this.slides[this.slideIndex()] ?? this.slides[0],
  );
  protected readonly slideStep = computed(
    () =>
      `${String(this.slideIndex() + 1).padStart(2, '0')} / ${String(this.slides.length).padStart(2, '0')}`,
  );

  private slideTimer?: ReturnType<typeof setInterval>;
  private readonly autoSlideMs = 4500;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  protected prevSlide(): void {
    this.slideIndex.update(
      (index) => (index - 1 + this.slides.length) % this.slides.length,
    );
    this.startAutoSlide();
  }

  protected nextSlide(): void {
    this.advanceSlide();
    this.startAutoSlide();
  }

  protected goToSlide(index: number): void {
    this.slideIndex.set(index);
    this.startAutoSlide();
  }

  protected pauseAutoSlide(): void {
    this.stopAutoSlide();
  }

  protected resumeAutoSlide(): void {
    this.startAutoSlide();
  }

  private advanceSlide(): void {
    this.slideIndex.update((index) => (index + 1) % this.slides.length);
  }

  private startAutoSlide(): void {
    this.stopAutoSlide();
    this.slideTimer = setInterval(() => this.advanceSlide(), this.autoSlideMs);
  }

  private stopAutoSlide(): void {
    if (this.slideTimer) {
      clearInterval(this.slideTimer);
      this.slideTimer = undefined;
    }
  }
}
