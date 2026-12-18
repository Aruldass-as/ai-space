import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CustomerMilestone {
  name: string;
  pct: number;
  status: 'Completed' | 'In Progress' | 'Scheduled';
}

@Component({
  selector: 'lib-customer-portal',
  imports: [RouterLink],
  templateUrl: './customer-portal.html',
  styleUrl: './customer-portal.css',
})
export class CustomerPortal {
  protected readonly milestones = signal<CustomerMilestone[]>([
    {
      name: '1. Discovery & System Architecture',
      pct: 100,
      status: 'Completed',
    },
    {
      name: '2. Core Routing API & Postgres Schema',
      pct: 100,
      status: 'Completed',
    },
    {
      name: '3. AI Dispatch Copilot & Live Map UI',
      pct: 75,
      status: 'In Progress',
    },
    {
      name: '4. Cloud Deployment & Team Handover',
      pct: 20,
      status: 'Scheduled',
    },
  ]);
  protected readonly overallProgress = signal(74);
  protected readonly projectSaved = signal(false);
  protected readonly summaryTitle = signal('AI Dispatch & Route Optimizer');
  protected readonly summaryScope = signal(
    'Build a real-time fleet dispatch dashboard that ingests GPS telemetry from 120 delivery trucks, predicts route delays using historical traffic data, and recommends optimal re-routing via an AI dispatch copilot.',
  );
  protected readonly summaryPhase = signal('In Progress');
  protected readonly summaryLaunch = signal('2027-01-18');

  protected updateProgress(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.overallProgress.set(value);
  }

  protected updateMilestoneStatus(index: number, event: Event): void {
    const status = (event.target as HTMLSelectElement)
      .value as CustomerMilestone['status'];
    this.milestones.update((items) =>
      items.map((item, itemIndex) => {
        if (itemIndex !== index) {
          return item;
        }
        const pct =
          status === 'Completed'
            ? 100
            : status === 'Scheduled'
              ? 20
              : item.pct === 100
                ? 75
                : item.pct;
        return { ...item, status, pct };
      }),
    );
    this.updateOverallProgress();
  }

  protected saveProject(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const title = form.querySelector<HTMLInputElement>('#cust-project-title');
    const scope = form.querySelector<HTMLTextAreaElement>(
      '#cust-project-scope',
    );
    const phase = form.querySelector<HTMLSelectElement>('#cust-project-phase');
    const launch = form.querySelector<HTMLInputElement>('#cust-target-date');

    if (title) {
      this.summaryTitle.set(title.value.trim());
    }
    if (scope) {
      this.summaryScope.set(scope.value.trim());
    }
    if (phase) {
      this.summaryPhase.set(phase.value);
    }
    if (launch) {
      this.summaryLaunch.set(launch.value);
    }
    this.projectSaved.set(true);
  }

  private updateOverallProgress(): void {
    const average = Math.round(
      this.milestones().reduce((sum, item) => sum + item.pct, 0) /
        this.milestones().length,
    );
    this.overallProgress.set(average);
  }
}
