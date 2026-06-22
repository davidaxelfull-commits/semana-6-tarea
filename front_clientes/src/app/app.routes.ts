import { Routes } from '@angular/router';
import { ClientesComponent } from './features/clientes.component/clientes.component';
import { LoginComponent } from './features/login.component/login.component';

export const routes: Routes = [
    {
        path:'',
        component:ClientesComponent,
    },
    {
        path:'login',
        component:LoginComponent,
    },
    {
        path:'**',
        redirectTo:'',
    }
];
