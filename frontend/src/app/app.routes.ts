import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        loadComponent:()=> import('../app/components/login/login')
    },
    {
        path:'layout',
        loadChildren:()=>import('../app/models/childRoutes'),
        canActivate:[authGuard]
    }
];
