import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-element',
  imports: [],
  templateUrl: './element.html',
  styleUrl: './element.css',
})
export class Element implements OnInit {

  singleProduct: Product | undefined;
  id: string | null = null;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef, private ar: ActivatedRoute) {}

  ngOnInit() {
    this.id = this.ar.snapshot.params['id'];
    this.api.getProductDetails(this.id as string).subscribe((res) => {
      this.singleProduct = res;
      this.cdr.detectChanges();
    });
  }
}
