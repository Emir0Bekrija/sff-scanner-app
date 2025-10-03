import { Injectable } from '@angular/core';
import {
  getDatabase,
  ref,
  get,
  child,
  Database
} from 'firebase/database';
import { getAuth, signInWithEmailAndPassword, browserLocalPersistence, setPersistence, signOut, onAuthStateChanged, Auth, User } from 'firebase/auth';
import { initializeApp } from 'firebase/app';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  private app = initializeApp(environment.firebase);
  public auth: Auth = getAuth(this.app);
  private db: Database = getDatabase(this.app);

  public currentUser$ = new BehaviorSubject<User | null>(null);

  constructor() {
    onAuthStateChanged(this.auth, user => {
      this.currentUser$.next(user);
    });
  }

  async login(email: string, password: string) {
  await setPersistence(this.auth, browserLocalPersistence);
  const result = await signInWithEmailAndPassword(this.auth, email, password);
  this.currentUser$.next(result.user);
  return result;
}


  async logout(): Promise<void> {
    await signOut(this.auth);
    this.currentUser$.next(null);
  }

  async getFromPathOnce(path: string): Promise<any> {
    const snapshot = await get(child(ref(this.db), path));
    return snapshot.exists() ? snapshot.val() : null;
  }
}
