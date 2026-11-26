import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  isMobile = window.innerWidth <= 990;
  heroImages = [
    {
      desktop: 'assets/img/food-pics/new-desktop-bg5.png',
      mobile: 'assets/img/food-pics/new-mobile-bg3.png'
    },
    {
      desktop: 'assets/img/food-pics/new-desktop-bg7.png',
      mobile: 'assets/img/food-pics/new-mobile-bg7.png'
    },
    {
      desktop: 'assets/img/food-pics/new-desktop-bg9.png',
      mobile: 'assets/img/food-pics/new-mobile-bg9.png'
    }
  ];

  downloadBrochure() {
    window.open('./assets/docs/Shawarmaji Brochure_April 2025.pdf', '_blank');
  }

}
