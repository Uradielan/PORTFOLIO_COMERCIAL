import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  async handleSubmit(event: SubmitEvent) {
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
          'Accept': 'application/json'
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

