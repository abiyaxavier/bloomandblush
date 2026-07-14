import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Card } from "../../card/card";
import { ApiService } from '../../api-service';
import { Product as ProductModel } from '../../models/product.model';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {

  data: ProductModel[] = [];

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.api.getAllProducts().subscribe((res) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }
}
