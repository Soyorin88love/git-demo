<template>
    <div>
        <!-- navbar -->
        <van-nav-bar title="标题" left-text="返回" right-text="按钮" left-arrow @click-left="onClickLeft"
            @click-right="onClickRight" />
        <!-- router -->
        <router-view></router-view>
        <!-- tabbar -->
        <van-tabbar route v-model="active">
            <van-tabbar-item to="/home" icon="gem-o">首页</van-tabbar-item>
            <van-tabbar-item to="/category" icon="search">分类页</van-tabbar-item>
            <van-tabbar-item to="/cart" icon="friends-o">购物车</van-tabbar-item>
            <van-tabbar-item to="/user" icon="setting-o">我的</van-tabbar-item>
        </van-tabbar>

        
    </div>
</template>

<script>
import { Toast } from 'vant';

export default {
    name: 'layoutIndex',
    data() {
        return {
            active: 0,
        };
    },
    methods: {
        onClickLeft() {
            Toast('返回');
            this.$router.go(-1)
        },
        onClickRight() {
            Toast('按钮');
        },
    },
}
</script>
