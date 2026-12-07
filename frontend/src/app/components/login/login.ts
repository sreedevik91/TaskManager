import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faListAlt } from '@fortawesome/free-solid-svg-icons';
import { UserService } from '../../services/userService/user-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FaIconComponent, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export default class Login {

  userService = inject(UserService);
  destroyRef=inject(DestroyRef)
  router=inject(Router)

  loading=signal(false)
  faListAlt = faListAlt;

  loginForm = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    console.log(this.loginForm.value);
    const data=this.loginForm.getRawValue()
    this.userService.login(data).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(()=>this.loading.set(true))
    ).subscribe({
      next:(res)=>{
        console.log(res)
        if(res.body?.success){
          const token = res.body?.token || ''
        localStorage.setItem('token',token)
        const decoded= jwtDecode<{id:number,role:string}>(token)
        console.log('decoded token:',decoded.id, decoded.role);
        this.userService.isLoggedIn.set(true)
        this.router.navigateByUrl('layout')
        }
      },
      error:(error:HttpErrorResponse)=>{
        console.log(error);
        
      }
    })
    // const { username, password } = this.loginForm.getRawValue();
    // TODO: call the login API once UserService has a login method, e.g.
    // this.userService.login(username, password).subscribe(...)
    // console.log('Login submitted', { username });
  }
}
