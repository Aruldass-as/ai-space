import { Component, computed, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type CourseId = 'ts' | 'pg' | 'go' | 'k8s';
type PanelWidth = 'w-64' | 'w-72' | 'w-80';
type LessonStatus = 'done' | 'active' | 'todo';

interface LessonItem {
  title: string;
  status: LessonStatus;
}

@Component({
  selector: 'lib-main-workspace',
  imports: [RouterLink],
  templateUrl: './main-workspace.html',
  styleUrl: './main-workspace.css',
})
export class MainWorkspace {
  protected readonly profileMenuOpen = signal(false);
  protected readonly coursePanelOpen = signal(true);
  protected readonly aiPanelOpen = signal(true);
  protected readonly coursePanelWidth = signal<PanelWidth>('w-72');
  protected readonly expandedCourse = signal<CourseId | null>('ts');
  protected readonly tsPage = signal<1 | 2>(1);

  private readonly tsPages: Record<1 | 2, LessonItem[]> = {
    1: [
      { title: '01. Strict TypeScript Setup', status: 'done' },
      { title: '02. Discriminated Unions', status: 'done' },
      { title: '03. Runtime Schema Guards', status: 'done' },
      { title: '04. React State Machines', status: 'done' },
      { title: '05. Optimistic UI Updates', status: 'done' },
      { title: '06. Async Cancellation', status: 'done' },
      { title: '07. Structured API Errors', status: 'done' },
      { title: '08. Rate-Limited Middleware', status: 'active' },
      { title: '09. Session Token Rotation', status: 'todo' },
      { title: '10. Cache Invalidation', status: 'todo' },
    ],
    2: [
      { title: '11. Integration Test Suites', status: 'todo' },
      { title: '12. Zero-Downtime Deploy', status: 'todo' },
    ],
  };

  protected readonly tsLessons = computed(
    () => this.tsPages[this.tsPage()] ?? this.tsPages[1],
  );
  protected readonly tsPageRange = computed(() =>
    this.tsPage() === 1 ? '1–10 of 12' : '11–12 of 12',
  );

  protected toggleProfileMenu(event: Event): void {
    event.stopPropagation();
    this.profileMenuOpen.update((open) => !open);
  }

  @HostListener('document:click')
  protected closeProfileMenu(): void {
    this.profileMenuOpen.set(false);
  }

  protected toggleCoursePanel(): void {
    this.coursePanelOpen.update((open) => !open);
  }

  protected toggleAiPanel(): void {
    this.aiPanelOpen.update((open) => !open);
  }

  protected setCoursePanelWidth(width: PanelWidth): void {
    this.coursePanelWidth.set(width);
  }

  protected toggleCourse(course: CourseId): void {
    this.expandedCourse.update((current) => (current === course ? null : course));
  }

  protected setTsPage(page: 1 | 2): void {
    this.tsPage.set(page);
  }

  protected goTsPage(direction: 'prev' | 'next'): void {
    if (direction === 'prev' && this.tsPage() > 1) {
      this.tsPage.set(1);
    }
    if (direction === 'next' && this.tsPage() < 2) {
      this.tsPage.set(2);
    }
  }

  protected lessonIcon(status: LessonStatus): string {
    if (status === 'done') {
      return 'check_circle';
    }
    if (status === 'active') {
      return 'play_circle';
    }
    return 'radio_button_unchecked';
  }
}
