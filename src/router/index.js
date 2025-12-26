import Vue from 'vue'
import VueRouter from 'vue-router'

import layout from '@/views/layout'
import login from '@/views/login'
import search from '@/views/search'
import pay from '@/views/pay'
import myOrder from '@/views/myOrder'
import proDetail from '@/views/proDetail'
import searchList from '@/views/search/list'

import Home from '@/views/layout/home'
import Category from '@/views/layout/category'
import Cart from '@/views/layout/cart'
import User from '@/views/layout/user'

Vue.use(VueRouter)
const router = new VueRouter({
    routes:[
        {   path: '/', 
            component: layout,
            redirect: '/home',
            children:[
                { path: '/home', component: Home },
                { path: '/category', component: Category },
                { path: '/cart', component: Cart },
                { path: '/user', component: User }
            ]
        },
        { path: '/login', component: login},
        { path: '/search', component: search},
        { path: '/pay', component: pay},
        { path: '/myOrder', component: myOrder},
        // 动态路由传参， id 用来确定是哪个商品
        { path: '/proDetail/:id', component: proDetail},
        { path: '/layout', component: layout},
        { path: '/searchlist', component: searchList}
    ]
})

export default router