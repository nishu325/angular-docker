import { routes } from './app.routes';
import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { UserComponent } from './user/user.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'demo';

  constructor(private routes:Router) {

  }

  routeToOtherPage(){
    this.routes.navigate(['/users']);
  }

  routeToMainPage(){
    this.routes.navigate(['/']);
  }
}
