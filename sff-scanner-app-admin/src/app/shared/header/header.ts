// src/app/shared/header/header.ts

import { Component, inject, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FirebaseService } from '../../services/firebase'; // ✅ corrected path
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
    styleUrl: './header.css'  // ✅ Must be singular!
})


export class HeaderComponent implements OnInit {
  private firebase = inject(FirebaseService);
  private router = inject(Router);

  firstName = '';
  userRole: 'admin' | 'editor' | '' = '';

  ngOnInit(): void {
    this.firebase.currentUser$.subscribe(async user => {
      if (!user) return;
      const profile = await this.firebase.getFromPathOnce(`authUser/${user.uid}`);
      console.log('[HEADER] Profile:', profile);
      this.firstName = profile?.first_name || '';
      this.userRole = profile?.role || '';
    });
  }

  async logout() {
    await this.firebase.logout();
    this.router.navigateByUrl('/login');
  }
}