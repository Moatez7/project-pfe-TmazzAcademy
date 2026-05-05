import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NewStudent } from '../../../../model/newStudent.model';
import { NewInstructor } from '../../../../model/NewInstructor.model';
import { Inscription } from '../../../../services/inscription';

@Component({
  selector: 'app-inscript',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inscript.html',
  styleUrl: './inscript.scss'
})
export class Inscript {

  showPopup = false;
  selectedType: 'student' | 'instructor' | null = null;

  successMessage = '';
  isLoading = false;

  emailChecking = false;
  emailExists = false;

  student: NewStudent = {
    name: '',
    lastname: '',
    email: '',
    tel: '',
    recuPaiement: ''
  };

  instructor: NewInstructor = {
    name: '',
    lastname: '',
    email: '',
    tel: '',
    speciality: ''
  };

  constructor(
    private inscriptionService: Inscription,
    private router: Router
  ) {}

  openPopup(type: 'student' | 'instructor') {
    this.selectedType = type;
    this.showPopup = true;
    this.successMessage = '';
    this.isLoading = false;
    this.emailChecking = false;
    this.emailExists = false;
  }

  closePopup() {
    this.showPopup = false;
    this.selectedType = null;
    this.isLoading = false;
    this.emailChecking = false;
    this.emailExists = false;
  }

  checkEmailLive(email: string) {
    this.emailExists = false;

    if (!email || !email.includes('@')) return;

    this.emailChecking = true;

    this.inscriptionService.checkEmail(email).subscribe({
      next: (exists) => {
        this.emailExists = exists;
        this.emailChecking = false;
      },
      error: () => {
        this.emailChecking = false;
      }
    });
  }

  submitStudent() {
    if (this.isLoading || this.emailExists || this.emailChecking) return;

    this.successMessage = '';
    this.isLoading = true;

    this.inscriptionService.addStudent(this.student).subscribe({
      next: () => {
        this.successMessage = 'Student inscription sent successfully';
        this.resetStudent();
        this.closePopup();
        this.router.navigate(['/']);
      },
      error: (err) => {
        if (err.status === 409) {
          this.emailExists = true;
        }

        this.isLoading = false;
      }
    });
  }

  submitInstructor() {
    if (this.isLoading || this.emailExists || this.emailChecking) return;

    this.successMessage = '';
    this.isLoading = true;

    this.inscriptionService.addInstructor(this.instructor).subscribe({
      next: () => {
        this.successMessage = 'Instructor inscription sent successfully';
        this.resetInstructor();
        this.closePopup();
        this.router.navigate(['/']);
      },
      error: (err) => {
        if (err.status === 409) {
          this.emailExists = true;
        }

        this.isLoading = false;
      }
    });
  }

  resetStudent() {
    this.student = {
      name: '',
      lastname: '',
      email: '',
      tel: '',
      recuPaiement: ''
    };
  }

  resetInstructor() {
    this.instructor = {
      name: '',
      lastname: '',
      email: '',
      tel: '',
      speciality: ''
    };
  }
}