import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../home/services/dashbord';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  totalCharacters = 0;
  totalLocations = 0;
  totalEpisodes = 0;
  totalDimensions = 10;


  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getCharacters().subscribe({
      next: (res: any) => {
        this.totalCharacters = res.info.count;
      }
    });

    this.dashboardService.getLocations().subscribe({
      next: (res: any) => {
        this.totalLocations = res.info.count;
      }
    });

    this.dashboardService.getEpisodes().subscribe({
      next: (res: any) => {
        this.totalEpisodes = res.info.count;
      }
    });
  }

}