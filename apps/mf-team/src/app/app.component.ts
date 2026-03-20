import { Component, OnInit, OnDestroy } from '@angular/core'
import { CommonModule } from '@angular/common'
import { TeamGridComponent } from './components/team-grid/team-grid.component'
import { mockUsers, mockTasks } from '../shared/mockData'
import { eventBus } from '../shared/eventBus'
import type { User, TaskStatusChangedEvent } from '../shared/types'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TeamGridComponent],
  template: `
    <div class="team-page">
      <div class="page-header">
        <div class="header-title-row">
          <div>
            <div class="tech-badge-row">
              <span class="tech-badge">Angular 17</span>
              <span class="mf-label">Microfrontend</span>
            </div>
            <h1 class="page-title">Team</h1>
            <p class="page-subtitle">{{ users.length }} members · click a card to filter tasks</p>
          </div>
        </div>
      </div>

      <app-team-grid
        [users]="usersWithLiveStats"
        [selectedUserId]="selectedUserId"
        (memberSelect)="handleMemberSelect($event)"
      />
    </div>
  `,
  styles: [`
    .team-page { padding: 0; }
    .page-header { margin-bottom: 24px; }
    .header-title-row { display: flex; align-items: flex-start; justify-content: space-between; }
    .tech-badge-row { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .tech-badge { font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 8px; border-radius: 999px; background: #fee2e2; color: #b91c1c; }
    .mf-label { font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; }
    .page-title { font-size: 28px; font-weight: 900; color: #0f172a; letter-spacing: -0.04em; line-height: 1; }
    .page-subtitle { font-size: 14px; color: #64748b; margin-top: 6px; }
  `],
})
export class AppComponent implements OnInit, OnDestroy {
  users: User[] = mockUsers
  selectedUserId: string | null = null
  private unsubStatusChanged: (() => void) | null = null

  get usersWithLiveStats(): User[] {
    return this.users.map((u) => {
      const assigned = mockTasks.filter((t) => t.assigneeId === u.id)
      const completed = assigned.filter((t) => t.status === 'done').length
      return { ...u, tasksAssigned: assigned.length, tasksCompleted: completed }
    })
  }

  ngOnInit() {
    this.unsubStatusChanged = eventBus.on('task:statusChanged', (detail: TaskStatusChangedEvent) => {
      if (detail.assigneeId) {
        this.users = this.users.map((u) => {
          if (u.id !== detail.assigneeId) return u
          const delta = detail.newStatus === 'done' ? 1 : detail.previousStatus === 'done' ? -1 : 0
          return { ...u, tasksCompleted: Math.max(0, u.tasksCompleted + delta) }
        })
      }
    })
  }

  ngOnDestroy() {
    if (this.unsubStatusChanged) this.unsubStatusChanged()
  }

  handleMemberSelect(userId: string) {
    const next = this.selectedUserId === userId ? null : userId
    this.selectedUserId = next

    const user = mockUsers.find((u) => u.id === userId)
    if (user) {
      eventBus.emit('member:selected', { userId: user.id, userName: user.name })
    }
  }
}
