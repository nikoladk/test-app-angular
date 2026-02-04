import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { of, delay, tap } from 'rxjs';

export interface User {
    id: string;
    email: string;
    name: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    // Signal to hold the current user state
    private userSignal = signal<User | null>(null);

    // Computed signal to check if user is authenticated
    isAuthenticated = computed(() => !!this.userSignal());

    constructor(private router: Router) {
        // Try to recover state from localStorage on init
        const savedUser = localStorage.getItem('mock_user');
        if (savedUser) {
            try {
                this.userSignal.set(JSON.parse(savedUser));
            } catch (e) {
                console.error('Failed to parse user from local storage');
                localStorage.removeItem('mock_user');
            }
        }
    }

    login(email: string, password: string): any {
        // Mock login delay
        return of(true).pipe(
            delay(800), // Simulate network request
            tap(() => {
                if (email === 'admin@test.com' && password === 'pass1234') {
                    const user: User = {
                        id: '1',
                        email: email,
                        name: 'Admin User'
                    };
                    this.userSignal.set(user);
                    localStorage.setItem('mock_user', JSON.stringify(user));
                    this.router.navigate(['/dashboard']);
                } else {
                    throw new Error('Invalid email or password');
                }
            })
        );
    }

    register(name: string, email: string, password: string): any {
        return of(true).pipe(
            delay(800),
            tap(() => {
                // Mock successful registration
                const user: User = {
                    id: Math.random().toString(36).substr(2, 9),
                    email: email,
                    name: name
                };
                this.userSignal.set(user);
                localStorage.setItem('mock_user', JSON.stringify(user));
                this.router.navigate(['/dashboard']);
            })
        );
    }

    forgotPassword(email: string): any {
        return of(true).pipe(
            delay(800),
            tap(() => {
                // Just succeed for any email in this mock
                console.log(`Password reset email sent to ${email}`);
            })
        );
    }

    logout() {
        this.userSignal.set(null);
        localStorage.removeItem('mock_user');
        this.router.navigate(['/login']);
    }
}
