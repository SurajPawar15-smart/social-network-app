import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UserService } from 'src/app/services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  constructor(private fb: FormBuilder, public userService: UserService,private snackbar:MatSnackBar,private router:Router) {}
  ngOnInit(): void {}
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  login() {
    const email = this.loginForm.value.email ?? '';
    const password = this.loginForm.value.password ?? '';

    if (!email || !password) {
      console.log('Please enter email and password');
      return;
    }

    this.userService
      .getUser(email)
      .then((res: any) => {
        if (!res || res.length === 0) {
          console.log('Account does not exist');
          this.snackbar.open('Account does not exist','ok')
          return;
        }

        const user = res[0];

        if (user.password === password) {
          console.log('matched');
          this.snackbar.open('Login Successful','ok');
          this.userService.user = res[0];
          localStorage.setItem('user',JSON.stringify(res[0]));
          this.router.navigate(['/posts']);
        } else {
          console.log('incorrect password');
          this.snackbar.open('Incorrect password','ok')
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }
}
