import { Component, Input } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Product } from '../models/product.model';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

  @Input() productData!: Product;

}
