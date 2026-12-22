import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  PLATFORM_ID
} from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnDestroy {
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  readonly whatsappUrl =
    'https://wa.me/5491153130820?text=Hola%20Uriel%2C%20vi%20tu%20portfolio%20y%20quiero%20hacerte%20una%20consulta%20por%20mi%20negocio';

  private gsapCtx?: gsap.Context;
  private gsapMm?: gsap.MatchMedia;

  constructor(
    @Inject(PLATFORM_ID) private readonly platformId: object,
    private readonly host: ElementRef<HTMLElement>
  ) {
    afterNextRender(() => {
      if (isPlatformBrowser(this.platformId)) {
        this.initAnimations();
      }
    });
  }

  private initAnimations(): void {
    gsap.registerPlugin(ScrollTrigger);

    const root = this.host.nativeElement;

    this.gsapCtx = gsap.context(() => {
      this.gsapMm = gsap.matchMedia();

      // Respetar prefers-reduced-motion: si el usuario pide menos movimiento, no animamos nada
      this.gsapMm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Barra de progreso de scroll en el top (2px, #022c22)
        const progressBar = root.querySelector<HTMLElement>('[data-scroll-progress]');
        if (progressBar) {
          gsap.to(progressBar, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15
            }
          });
        }

        // 2. Hero: reveal por línea con máscara (overflow-hidden + translateY)
        const heroLines = root.querySelectorAll<HTMLElement>('[data-hero-line]');
        if (heroLines.length) {
          gsap.from(heroLines, {
            yPercent: 110,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.09,
            clearProps: 'transform'
          });
        }

        const heroFadeItems = root.querySelectorAll<HTMLElement>('[data-hero-fade]');
        if (heroFadeItems.length) {
          gsap.from(heroFadeItems, {
            y: 16,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.08,
            delay: 0.15,
            clearProps: 'transform,opacity'
          });
        }

        // Reveals generales
        const revealItems = root.querySelectorAll<HTMLElement>('[data-reveal]');
        revealItems.forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true
            }
          });
        });

        // Stagger en grupos (servicios)
        const staggerGroups = root.querySelectorAll<HTMLElement>('[data-stagger-group]');
        staggerGroups.forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
          if (!items.length) return;
          gsap.from(items, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            stagger: 0.1,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true
            }
          });
        });
      });

      // Solo Desktop (>= 768px): parallax en hero, línea scrubbed en Cómo trabajo, stacking cards en Proyectos
      this.gsapMm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        // Parallax leve en Foto-uri.webp
        const heroImg = root.querySelector<HTMLElement>('[data-hero-parallax]');
        if (heroImg) {
          gsap.fromTo(
            heroImg,
            { scale: 1.08, yPercent: -4 },
            {
              scale: 1.08,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: '#top',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.4
              }
            }
          );
        }

        // Cómo trabajo: línea de progreso scrubbed que activa cada paso
        const processSection = root.querySelector<HTMLElement>('[data-process-section]');
        const processLine = root.querySelector<HTMLElement>('[data-process-line]');
        const processSteps = Array.from(
          root.querySelectorAll<HTMLElement>('[data-process-step]')
        );

        if (processSection && processLine && processSteps.length) {
          const updateActiveSteps = (progress: number) => {
            processSteps.forEach((step, idx) => {
              const threshold = idx / processSteps.length;
              step.classList.toggle('is-active', progress >= threshold + 0.04);
            });
          };

          gsap.fromTo(
            processLine,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: processSection,
                start: 'top 78%',
                end: 'bottom 62%',
                scrub: 0.35,
                onUpdate: (self) => updateActiveSteps(self.progress)
              }
            }
          );
        }

        // Proyectos: leve efecto de apilado (stacking cards)
        const slots = Array.from(root.querySelectorAll<HTMLElement>('[data-project-slot]'));
        slots.forEach((slot, idx) => {
          const card = slot.querySelector<HTMLElement>('[data-project-card]');
          const nextSlot = slots[idx + 1];
          if (!card || !nextSlot) return;

          gsap.to(card, {
            scale: 0.96,
            y: -12,
            opacity: 0.9,
            ease: 'none',
            scrollTrigger: {
              trigger: nextSlot,
              start: 'top 78%',
              end: 'top 24%',
              scrub: 0.35
            }
          });
        });
      });

      // Interacciones 3D sutiles solo en desktop con mouse/trackpad (pointer: fine)
      this.gsapMm.add(
        '(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        () => {
          const cleanups: Array<() => void> = [];

          // 3D Tilt + brillo radial que sigue el cursor
          const tiltItems = root.querySelectorAll<HTMLElement>('[data-tilt]');
          tiltItems.forEach((el) => {
            const maxDeg = Number(el.dataset['tiltMax'] ?? '4');
            const rotateX = gsap.quickTo(el, 'rotateX', { duration: 0.4, ease: 'power3.out' });
            const rotateY = gsap.quickTo(el, 'rotateY', { duration: 0.4, ease: 'power3.out' });

            const onMove = (e: PointerEvent) => {
              const rect = el.getBoundingClientRect();
              const relX = (e.clientX - rect.left) / rect.width;
              const relY = (e.clientY - rect.top) / rect.height;

              rotateY((relX - 0.5) * maxDeg * 2);
              rotateX((0.5 - relY) * maxDeg * 2);

              el.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
              el.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
              el.style.setProperty('--glare-opacity', '1');
            };

            const onLeave = () => {
              rotateX(0);
              rotateY(0);
              el.style.setProperty('--glare-opacity', '0');
            };

            el.addEventListener('pointermove', onMove);
            el.addEventListener('pointerleave', onLeave);
            cleanups.push(() => {
              el.removeEventListener('pointermove', onMove);
              el.removeEventListener('pointerleave', onLeave);
              el.style.removeProperty('--glare-opacity');
            });
          });

          // Efecto magnético leve en botones principales de WhatsApp
          const magneticItems = root.querySelectorAll<HTMLElement>('[data-magnetic]');
          magneticItems.forEach((el) => {
            const moveX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
            const moveY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

            const onMove = (e: PointerEvent) => {
              const rect = el.getBoundingClientRect();
              const dx = e.clientX - (rect.left + rect.width / 2);
              const dy = e.clientY - (rect.top + rect.height / 2);
              moveX(dx * 0.14);
              moveY(dy * 0.22);
            };

            const onLeave = () => {
              moveX(0);
              moveY(0);
            };

            el.addEventListener('pointermove', onMove);
            el.addEventListener('pointerleave', onLeave);
            cleanups.push(() => {
              el.removeEventListener('pointermove', onMove);
              el.removeEventListener('pointerleave', onLeave);
            });
          });

          return () => {
            cleanups.forEach((fn) => fn());
          };
        }
      );

      // Solo Mobile (< 768px): reveal escalonado simple en Proyectos y Cómo trabajo
      this.gsapMm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const mobileCards = root.querySelectorAll<HTMLElement>('[data-project-card]');
        mobileCards.forEach((card) => {
          gsap.from(card, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true
            }
          });
        });

        const processSteps = root.querySelectorAll<HTMLElement>('[data-process-step]');
        if (processSteps.length) {
          gsap.from(processSteps, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.1,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '[data-process-section]',
              start: 'top 85%',
              once: true
            }
          });
        }
      });
    }, root);
  }

  ngOnDestroy(): void {
    this.gsapMm?.revert();
    this.gsapCtx?.revert();
  }

  async handleSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const data = new FormData(form);

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    try {
      const response = await fetch('https://formspree.io/f/xppdqred', {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json'
        }
      });

      if (response.ok) {
        this.submitSuccess = true;
        form.reset();
      } else {
        this.submitError = true;
      }
    } catch {
      this.submitError = true;
    } finally {
      this.isSubmitting = false;
    }
  }
}
