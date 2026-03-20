import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core'
import { CommonModule } from '@angular/common'
import type { User } from '../../../shared/types'

@Component({
  selector: 'app-member-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      class="member-card"
      [class.selected]="isSelected"
      (click)="select.emit(user.id)"
    >
      <!-- Avatar -->
      <div class="avatar-section">
        <div class="avatar-wrapper">
          <img [src]="user.avatarUrl" [alt]="user.name" class="avatar-img" />
          <span
            class="status-dot"
            [class.done]="completionRate === 100"
          ></span>
        </div>
        <h3 class="user-name">{{ user.name }}</h3>
        <p class="user-role">{{ user.role }}</p>
      </div>

      <!-- Stats -->
      <div class="stats-section">
        <div class="stats-row">
          <div>
            <span class="stats-label">Productivity</span>
            <span class="stats-value">{{ completionRate }}%</span>
          </div>
          <div class="tasks-right">
            <span class="stats-label">Tasks</span>
            <div class="tasks-count">
              <span class="tasks-done">{{ user.tasksCompleted }}</span>
              <span class="tasks-total">/{{ user.tasksAssigned }}</span>
            </div>
          </div>
        </div>

        <!-- Progress bar -->
        <div class="progress-track">
          <div
            class="progress-fill"
            [class.success]="completionRate === 100"
            [style.width.%]="completionRate"
          ></div>
        </div>
      </div>

      <!-- Selected indicator -->
      <div *ngIf="isSelected" class="focused-badge">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
        </svg>
        Focused
      </div>
    </button>
  `,
  styles: [`
    :host { display: block; }

    .member-card {
      width: 100%; text-align: left; cursor: pointer;
      background: rgba(255,255,255,0.7); backdrop-filter: blur(8px);
      border: 2px solid transparent; border-radius: 20px;
      padding: 16px; transition: all 0.3s ease;
      box-shadow: 0 1px 3px rgba(0,0,0,0.04);
      display: flex; flex-direction: column; gap: 14px;
    }
    .member-card:hover { border-color: rgba(99,102,241,0.2); transform: translateY(-4px); box-shadow: 0 12px 28px rgba(0,0,0,0.08); }
    .member-card.selected { border-color: #6366f1; background: white; box-shadow: 0 8px 24px rgba(79,70,229,0.12); transform: scale(1.02); }

    .avatar-section { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; }
    .avatar-wrapper { position: relative; display: inline-block; }
    .avatar-img { width: 64px; height: 64px; border-radius: 20px; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.1); object-fit: cover; }
    .status-dot { position: absolute; bottom: -2px; right: -2px; width: 14px; height: 14px; background: #6366f1; border: 2px solid white; border-radius: 50%; display: block; }
    .status-dot.done { background: #10b981; }
    .user-name { font-size: 15px; font-weight: 800; color: #0f172a; letter-spacing: -0.02em; line-height: 1.1; }
    .user-role { font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.12em; color: #6366f1; opacity: 0.8; }

    .stats-section { background: rgba(248,250,252,0.6); border: 1px solid rgba(226,232,240,0.5); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 10px; }
    .stats-row { display: flex; justify-content: space-between; align-items: flex-end; }
    .stats-label { display: block; font-size: 8px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.12em; color: #94a3b8; line-height: 1; }
    .stats-value { display: block; font-size: 20px; font-weight: 900; color: #0f172a; line-height: 1.1; margin-top: 4px; }
    .tasks-right { text-align: right; }
    .tasks-count { display: flex; align-items: baseline; gap: 2px; justify-content: flex-end; margin-top: 4px; }
    .tasks-done { font-size: 14px; font-weight: 900; color: #0f172a; }
    .tasks-total { font-size: 10px; font-weight: 700; color: #94a3b8; }

    .progress-track { width: 100%; height: 6px; background: #e2e8f0; border-radius: 999px; overflow: hidden; }
    .progress-fill { height: 100%; background: #6366f1; border-radius: 999px; transition: width 0.5s ease; }
    .progress-fill.success { background: #10b981; }

    .focused-badge {
      display: flex; align-items: center; justify-content: center; gap: 6px;
      padding: 8px; border-radius: 12px; background: #4f46e5; color: white;
      font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.12em;
    }
  `],
})
export class MemberCardComponent {
  @Input() user!: User
  @Input() isSelected = false
  @Output() select = new EventEmitter<string>()

  get completionRate(): number {
    if (this.user.tasksAssigned === 0) return 0
    return Math.round((this.user.tasksCompleted / this.user.tasksAssigned) * 100)
  }
}
