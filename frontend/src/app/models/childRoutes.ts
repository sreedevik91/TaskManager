import { Routes } from "@angular/router";
import { authGuard } from "../guards/auth-guard";

const childRoutes:Routes=[
    {
        path:'',
        loadComponent:()=>import('../components/layout/layout'),
        children:[
            {
                path:'dashboard',
                loadComponent:()=>import('../components/dashboard/dashboard'),
                canActivate:[authGuard]
            },
            {
                path:'tasks',
                loadComponent:()=>import('../components/task-lists/task-lists'),
                canActivate:[authGuard]
            }
        ]
    }
]

export default childRoutes