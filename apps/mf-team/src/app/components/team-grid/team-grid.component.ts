import { Component, Input, Output, EventEmitter } from '@angular/core'
import { CommonModule } from '@angular/common'
import { MemberCardComponent } from '../member-card/member-card.component'
import type { User } from '../../../shared/types'

@Component({
  selector: 'app-team-grid',
  standalone: true,
  imports: [CommonModule, MemberCardComponent],
  template: `
    <div class="team-grid-wrapper">
      <!-- Selected member banner -->
      <div *ngIf="selectedUser" class="selected-banner">
        <div class="selected-info">
          <div class="selected-avatar-wrapper">
            <img [src]="selectedUser.avatarUrl" [alt]="selectedUser.name" class="selected-avatar" />
            <span class="online-dot"></span>
          </div>
          <div>
            <p class="selected-label">
              Focusing on <span class="selected-name">{{ selectedUser.name }}</span>
            </p>
            <p class="selected-sublabel">Filtering Board Workspace</p>
          </div>
        </div>
        <button class="reset-btn" (click)="memberSelect.emit(selectedUserId!)">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Reset Board
        </button>
      </div>

      <!-- Grid -->
      <div class="cards-grid">
        <app-member-card
          *ngFor="let user of users"
          [user]="user"
          [isSelected]="selectedUserId === user.id"
          (select)="memberSelect.emit($event)"
        />
      </div>
    </div>
  `,
  styles: [`
    .team-grid-wrapper { display: flex; flex-direction: column; gap: 24px; }

    .selected-banner {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
      background: rgba(255,255,255,0.8); backdrop-filter: blur(8px);
      border: 1px solid rgba(99,102,241,0.2); border-radius: 24px;
      padding: 16px 24px; box-shadow: 0 4px 20px rgba(79,70,229,0.06);
    }
    .selected-info { display: flex; align-items: center; gap: 16px; }
    .selected-avatar-wrapper { position: relative; }
    .selected-avatar { width: 44px; height: 44px; border-radius: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); border: 3px solid white; }
    .online-dot { position: absolute; bottom: -2px; right: -2px; width: 14px; height: 14px; background: #10b981; border: 2px solid white; border-radius: 50%; display: block; }
    .selected-label { font-size: 15px; font-weight: 800; color: #0f172a; }
    .selected-name { color: #4f46e5; text-decoration: underline; text-decoration-color: #c7d2fe; text-underline-offset: 3px; }
    .selected-sublabel { font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.15em; color: #94a3b8; margin-top: 2px; }
    .reset-btn {
      display: flex; align-items: center; gap: 6px;
      font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em;
      color: #e11d48; background: rgba(255,228,230,0.5); border: 1px solid rgba(252,165,165,0.6);
      padding: 8px 16px; border-radius: 999px; cursor: pointer; transition: all 0.15s;
    }
    .reset-btn:hover { background: #fee2e2; }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 20px;
    }
  `],
})
export class TeamGridComponent {
  @Input() users: User[] = []
  @Input() selectedUserId: string | null = null
  @Output() memberSelect = new EventEmitter<string>()

  get selectedUser(): User | undefined {
    return this.users.find((u) => u.id === this.selectedUserId)
  }
}
