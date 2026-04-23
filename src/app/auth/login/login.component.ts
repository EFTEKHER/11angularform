import { afterNextRender, Component, inject, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { DestroyRef } from '@angular/core';
import { debounceTime } from 'rxjs';
@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [CommonModule, FormsModule]
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  private form = viewChild.required<NgForm>('form');
  private DestroyRef = inject(DestroyRef);
  constructor() {
    afterNextRender(() => {
      const savedForm= window.localStorage.getItem('email');
      if(savedForm){
        const savedEmail = JSON.parse(savedForm);
        setTimeout(() => {
          this.form().controls['email'].setValue(savedEmail);
          console.log(savedEmail);
        }, 1);
      }
      const subscription = this.form().valueChanges?.pipe(
        debounceTime(500)
      ).subscribe({
        next: (value) => {
          // this.email = value.email;
          // this.password = value.password;
          window.localStorage.setItem('email',JSON.stringify(value.email));
          window.localStorage.setItem('password',JSON.stringify(value.password));
        }
      });
      this.DestroyRef.onDestroy(() => {
        subscription?.unsubscribe();
      });
    });
   }
  onSubmit(form: NgForm) {
    console.log(form.value);
    console.log(form.value.email);
    console.log(form.value.password);
    this.email = '';
    this.password = '';
    form.reset();

  }


}
