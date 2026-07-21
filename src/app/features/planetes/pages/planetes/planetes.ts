import { Component, OnInit, signal, inject } from '@angular/core';
import { Planete } from '../../types/planete.type';
import { PlanetesService } from '../../services/planetes';
import { ApiResponse, InfoResponse } from '../../../../shared/types/api-response.types';
import { Pagination } from '../../components/pagination/pagination';
import { PlaneteCard } from '../../components/planete-card/planete-card';

@Component({
  selector: 'app-planetes',
  imports: [ Pagination, PlaneteCard],
  templateUrl: './planetes.html',
  styleUrl: './planetes.css',
})
export class Planetes implements OnInit {
  private readonly planeteService = inject(PlanetesService);
  readonly planetes = signal<Planete[]>([] as Planete[]);
  readonly infos = signal<InfoResponse>({} as InfoResponse);
  currentPage = signal(1);
  totalPage = signal(0);

  ngOnInit() {
    // Method 1 : Do everything in the service
    this.planeteService.getPlanetes().subscribe((e: ApiResponse<Planete[]>) => {
      this.planetes.set(e.results);
    });
    console.log(this.planetes());
    // Method 2 : Get needed value in the component directly
    this.loadPlanetes();
  }

  loadPlanetes(page?: number) {
    this.currentPage.set(page ? page : 1);

    this.planeteService
      .getPlanetes()
      .subscribe((response: ApiResponse<Planete[]>) => {
        this.infos.set(response.info);
        this.totalPage.set(this.infos().pages);
      });
  }

  changePage(page: number) {
    this.currentPage.set(page);
    this.planeteService.getPlanetes(page).subscribe();
  }
}
