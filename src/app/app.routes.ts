import { Routes } from '@angular/router';
import { Product } from './pages/product/product';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { Element } from './element/element';

export const routes: Routes = [
    {
        path: '', component: Home
    },
    {
        path: 'product', component: Product
    },
    {
        path: 'contact', component: Contact
    },
    {
        path: 'element/:id', component: Element
    }
];
