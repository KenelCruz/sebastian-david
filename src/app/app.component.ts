import { Component, OnInit, OnDestroy, HostListener, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subscription } from 'rxjs';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface FloatingElement {
  icon: string;
  left: string;
  top: string;
  delay: number;
  duration: number;
  size: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {

  // =========================
  // ENTRANCE SCREEN
  // =========================
  hasEntered = false;
  isExiting = false;

  @ViewChild('backgroundMusic') backgroundMusic?: ElementRef<HTMLAudioElement>;

  // =========================
  // ARRAYS PARA *ngFor
  // =========================
  confettiArray = Array.from({ length: 30 });
  starsArray = Array.from({ length: 50 });

  // =========================
  // COUNTDOWN
  // =========================
  countdown: CountdownTime = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  };

  private readonly eventDate = new Date('2026-02-28T16:30:00').getTime();
  private countdownSubscription?: Subscription;

  // =========================
  // ESTADO UI
  // =========================
  showConfetti = false;
  scrollProgress = 0;
  currentSection = 0;

  // =========================
  // CARRUSEL
  // =========================
  currentPhotoIndex = 0;
  photos: string[] = [
    '/assets/photos/sebastian-1.jpeg',
    '/assets/photos/sebastian-2.jpeg',
    '/assets/photos/sebastian-3.jpeg'
  ];

  private photoInterval?: ReturnType<typeof setInterval>;

  // =========================
  // DATOS DEL EVENTO
  // =========================
  readonly eventDetails = {
    childName: 'Sebastián David',
    age: 'mi primer añito',
    date: 'Sábado 28 de Febrero',
    time: '4:30 PM',
    locationText: 'Te esperamos en nuestra celebración especial',
    locationUrl: 'https://share.google/mjWAIqWfpfVNUqobQ',
    whatsappUrl:
      'https://wa.me/18298300050?text=Confirmo%20mi%20asistencia%20al%20cumplea%C3%B1os%20imperial%20de%20Sebasti%C3%A1n%20David%20%F0%9F%91%91'
  };

  // =========================
  // ELEMENTOS FLOTANTES - Fleur-de-lis
  // =========================
  floatingElements: FloatingElement[] = [
    { icon: '⚜', left: '5%', top: '10%', delay: 0, duration: 4, size: 40 },
    { icon: '⚜', left: '90%', top: '15%', delay: 0.5, duration: 5, size: 30 },
    { icon: '⚜', left: '8%', top: '50%', delay: 1, duration: 4.5, size: 45 },
    { icon: '⚜', left: '88%', top: '65%', delay: 1.5, duration: 5.5, size: 35 },
    { icon: '⚜', left: '12%', top: '80%', delay: 2, duration: 4, size: 38 },
    { icon: '⚜', left: '85%', top: '35%', delay: 0.8, duration: 4.8, size: 28 },
    { icon: '⚜', left: '6%', top: '30%', delay: 1.2, duration: 5.2, size: 42 },
    { icon: '⚜', left: '92%', top: '85%', delay: 1.8, duration: 4.3, size: 36 },
    { icon: '⚜', left: '15%', top: '60%', delay: 0.3, duration: 4.7, size: 32 },
    { icon: '⚜', left: '80%', top: '50%', delay: 1.7, duration: 5, size: 38 },
    { icon: '⚜', left: '10%', top: '40%', delay: 0.6, duration: 4.5, size: 34 },
    { icon: '⚜', left: '85%', top: '75%', delay: 2.2, duration: 4.8, size: 40 }
  ];

  // =========================
  // SCROLL
  // =========================
  @HostListener('window:scroll')
  onScroll(): void {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    this.scrollProgress = (scrollTop / scrollHeight) * 100;

    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        this.currentSection = index;
      }
    });
  }

  // =========================
  // PROGRESO COUNTDOWN
  // =========================
  get countdownProgress(): number {
    const totalSeconds =
      this.countdown.days * 86400 +
      this.countdown.hours * 3600 +
      this.countdown.minutes * 60 +
      this.countdown.seconds;

    const eventTotalSeconds = 30 * 86400;
    return Math.max(0, Math.min(100, (totalSeconds / eventTotalSeconds) * 100));
  }

  // =========================
  // CICLO DE VIDA
  // =========================
  ngOnInit(): void {
    this.updateCountdown();
    this.countdownSubscription = interval(1000).subscribe(() =>
      this.updateCountdown()
    );

    this.startPhotoCarousel();

    setTimeout(() => this.triggerConfetti(), 1500);
  }

  ngOnDestroy(): void {
    this.countdownSubscription?.unsubscribe();
    this.stopPhotoCarousel();
  }

  // =========================
  // MÉTODOS
  // =========================
  enterInvitation(): void {
    this.isExiting = true;

    // Play background music
    if (this.backgroundMusic?.nativeElement) {
      this.backgroundMusic.nativeElement.volume = 0.3; // Set volume to 30%
      this.backgroundMusic.nativeElement.play().catch(error => {
        console.log('Audio autoplay was prevented:', error);
      });
    }

    // Remove entrance screen after animation
    setTimeout(() => {
      this.hasEntered = true;
    }, 1000);
  }

  private updateCountdown(): void {
    const now = Date.now();
    const distance = this.eventDate - now;

    if (distance > 0) {
      this.countdown = {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      };
    } else {
      this.countdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
  }

  openLink(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  triggerConfetti(): void {
    this.showConfetti = true;
    setTimeout(() => (this.showConfetti = false), 4000);
  }

  onConfirmClick(): void {
    this.triggerConfetti();
    setTimeout(() => this.openLink(this.eventDetails.whatsappUrl), 500);
  }

  // =========================
  // CARRUSEL
  // =========================
  startPhotoCarousel(): void {
    this.photoInterval = setInterval(() => this.nextPhoto(), 5000);
  }

  stopPhotoCarousel(): void {
    if (this.photoInterval) {
      clearInterval(this.photoInterval);
    }
  }

  nextPhoto(): void {
    this.currentPhotoIndex =
      (this.currentPhotoIndex + 1) % this.photos.length;
    this.resetPhotoCarouselTimer();
  }

  previousPhoto(): void {
    this.currentPhotoIndex =
      this.currentPhotoIndex === 0
        ? this.photos.length - 1
        : this.currentPhotoIndex - 1;
    this.resetPhotoCarouselTimer();
  }

  goToPhoto(index: number): void {
    this.currentPhotoIndex = index;
    this.resetPhotoCarouselTimer();
  }

  private resetPhotoCarouselTimer(): void {
    this.stopPhotoCarousel();
    this.startPhotoCarousel();
  }
}