import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  track: string;
  joined: string;
  status: 'Active' | 'Restricted' | 'Inactive';
  paymentStatus: 'Paid' | 'Trial' | 'Past Due' | 'Unpaid';
  plan: string;
  avatar?: string;
}

interface AdminCourse {
  id: string;
  name: string;
  modules: number;
}

interface CoursePermission {
  access: boolean;
  aiTutor: boolean;
  editorConsole: boolean;
}

@Component({
  selector: 'lib-admin-permissions',
  imports: [RouterLink],
  templateUrl: './admin-permissions.html',
  styleUrl: './admin-permissions.css',
})
export class AdminPermissions {
  protected readonly users: AdminUser[] = [
    {
      id: 'elena',
      name: 'Elena Rostova',
      email: 'elena@fdeapps.dev',
      phone: '+1 (415) 555-0148',
      track: 'Full-Stack Engineering',
      joined: 'Jan 12, 2025',
      status: 'Active',
      paymentStatus: 'Paid',
      plan: 'Pro ($29/mo)',
      avatar: '/admin-avatar-elena.jpg',
    },
    {
      id: 'liam',
      name: 'Liam Chen',
      email: 'liam.chen@fdeapps.dev',
      phone: '+1 (415) 555-0192',
      track: 'SQL & Data Systems',
      joined: 'Feb 04, 2025',
      status: 'Active',
      paymentStatus: 'Paid',
      plan: 'Pro ($29/mo)',
    },
    {
      id: 'priya',
      name: 'Priya Nair',
      email: 'priya.nair@fdeapps.dev',
      phone: '+1 (650) 555-0134',
      track: 'Distributed Systems',
      joined: 'Mar 19, 2025',
      status: 'Restricted',
      paymentStatus: 'Trial',
      plan: '14-day Trial',
    },
    {
      id: 'david',
      name: 'David Kim',
      email: 'david.kim@fdeapps.dev',
      phone: '+1 (206) 555-0177',
      track: 'Cloud & DevOps',
      joined: 'Apr 02, 2025',
      status: 'Inactive',
      paymentStatus: 'Past Due',
      plan: 'Pro ($29/mo)',
    },
    {
      id: 'sofia',
      name: 'Sofia Alvarez',
      email: 'sofia@fdeapps.dev',
      phone: '+1 (312) 555-0161',
      track: 'AI Engineering',
      joined: 'May 11, 2025',
      status: 'Active',
      paymentStatus: 'Paid',
      plan: 'Team ($79/mo)',
    },
    {
      id: 'noah',
      name: 'Noah Patel',
      email: 'noah.patel@fdeapps.dev',
      phone: '+1 (646) 555-0183',
      track: 'Full-Stack Engineering',
      joined: 'Jun 22, 2025',
      status: 'Active',
      paymentStatus: 'Paid',
      plan: 'Pro ($29/mo)',
    },
    {
      id: 'maya',
      name: 'Maya Lin',
      email: 'maya.lin@fdeapps.dev',
      phone: '+1 (408) 555-0129',
      track: 'SQL & Data Systems',
      joined: 'Jul 08, 2025',
      status: 'Active',
      paymentStatus: 'Trial',
      plan: '14-day Trial',
    },
    {
      id: 'lucas',
      name: 'Lucas Meyer',
      email: 'lucas@fdeapps.dev',
      phone: '+1 (512) 555-0144',
      track: 'Cloud & DevOps',
      joined: 'Aug 15, 2025',
      status: 'Restricted',
      paymentStatus: 'Unpaid',
      plan: 'Free Tier',
    },
  ];

  protected readonly courses: AdminCourse[] = [
    { id: 'ts', name: 'Full-Stack TypeScript', modules: 12 },
    { id: 'pg', name: 'PostgreSQL Indexing', modules: 14 },
    {
      id: 'go',
      name: 'Distributed Systems in Go',
      modules: 18,
    },
    { id: 'k8s', name: 'Cloud & Kubernetes', modules: 10 },
    { id: 'ai', name: 'AI Agents & RAG Pipelines', modules: 16 },
    { id: 'sec', name: 'API Security & Auth', modules: 8 },
  ];

  protected readonly selectedUserId = signal('elena');
  protected readonly userPage = signal(1);
  protected readonly coursePage = signal(1);
  protected readonly permissionSaved = signal(false);
  protected readonly permissions = signal<
    Record<string, Record<string, CoursePermission>>
  >({
    elena: {
      ts: { access: true, aiTutor: true, editorConsole: true },
      pg: { access: true, aiTutor: true, editorConsole: true },
      go: { access: true, aiTutor: false, editorConsole: true },
      k8s: { access: false, aiTutor: false, editorConsole: false },
      ai: { access: true, aiTutor: true, editorConsole: true },
      sec: { access: false, aiTutor: false, editorConsole: false },
    },
    liam: {
      ts: { access: true, aiTutor: true, editorConsole: false },
      pg: { access: true, aiTutor: true, editorConsole: true },
      go: { access: false, aiTutor: false, editorConsole: false },
      k8s: { access: false, aiTutor: false, editorConsole: false },
      ai: { access: false, aiTutor: false, editorConsole: false },
      sec: { access: true, aiTutor: false, editorConsole: true },
    },
  });

  protected readonly selectedUser = computed(
    () =>
      this.users.find((user) => user.id === this.selectedUserId()) ??
      this.users[0],
  );
  protected readonly visibleUsers = computed(() => {
    const start = (this.userPage() - 1) * 4;
    return this.users.slice(start, start + 4);
  });
  protected readonly visibleCourses = computed(() => {
    const start = (this.coursePage() - 1) * 4;
    return this.courses.slice(start, start + 4);
  });
  protected readonly userPageNumbers = computed(() =>
    Array.from({ length: Math.ceil(this.users.length / 4) }, (_, i) => i + 1),
  );
  protected readonly coursePageNumbers = computed(() =>
    Array.from({ length: Math.ceil(this.courses.length / 4) }, (_, i) => i + 1),
  );
  protected readonly userPageRange = computed(() => {
    const start = (this.userPage() - 1) * 4 + 1;
    const end = Math.min(start + 3, this.users.length);
    return `${start}–${end} of ${this.users.length}`;
  });
  protected readonly coursePageRange = computed(() => {
    const start = (this.coursePage() - 1) * 4 + 1;
    const end = Math.min(start + 3, this.courses.length);
    return `${start}–${end} of ${this.courses.length} courses`;
  });
  protected readonly enabledCourseCount = computed(
    () =>
      this.courses.filter(
        (course) => this.permissionFor(this.selectedUserId(), course.id).access,
      ).length,
  );

  protected permissionFor(userId: string, courseId: string): CoursePermission {
    return (
      this.permissions()[userId]?.[courseId] ?? {
        access: false,
        aiTutor: false,
        editorConsole: false,
      }
    );
  }

  protected selectUser(userId: string): void {
    this.selectedUserId.set(userId);
    this.coursePage.set(1);
    this.permissionSaved.set(false);
  }

  protected changeUserPage(page: number): void {
    this.userPage.set(
      Math.max(1, Math.min(this.userPageNumbers().length, page)),
    );
  }

  protected changeCoursePage(page: number): void {
    this.coursePage.set(
      Math.max(1, Math.min(this.coursePageNumbers().length, page)),
    );
  }

  protected updatePermission(
    courseId: string,
    key: keyof CoursePermission,
    event: Event,
  ): void {
    const checked = (event.target as HTMLInputElement).checked;
    const userId = this.selectedUserId();
    this.permissions.update((allPermissions) => {
      const userPermissions = allPermissions[userId] ?? {};
      const permission = userPermissions[courseId] ?? {
        access: false,
        aiTutor: false,
        editorConsole: false,
      };
      return {
        ...allPermissions,
        [userId]: {
          ...userPermissions,
          [courseId]: { ...permission, [key]: checked },
        },
      };
    });
    this.permissionSaved.set(false);
  }

  protected savePermissions(): void {
    this.permissionSaved.set(true);
  }

  protected statusBadgeClass(status: string): string {
    if (status === 'Active' || status === 'Paid') {
      return 'bg-success-container text-on-success-container';
    }
    if (status === 'Past Due' || status === 'Unpaid' || status === 'Inactive') {
      return 'bg-error-container text-on-error-container';
    }
    return 'bg-surface-container text-primary';
  }
}
