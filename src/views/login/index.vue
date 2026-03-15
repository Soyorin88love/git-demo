<template>
    <div>
        <van-nav-bar title="会员登录" left-text="返回" right-text="测试" left-arrow @click-left="$router.go(-1)" />
        <div class="container">
            <div class="title">
                <h3>手机号登录</h3>
                <p>---未注册手机号登录后自动注册</p>
            </div>

            <div width="500" class="form">
                <div class="form-item">
                    <input v-model="mobile" type="text" placeholder="请输入手机号码">
                </div>
                <div class="form-item">
                    <input type="text"  placeholder="请输入图形验证码">
                    <img :src="picUrl" alt="loading" @click="getPicCode">
                </div>
                <div class="form-item">
                    <input v-model="msgCode" type="text" placeholder="请输入短信验证码">
                    <button @click="getCode">{{ second == totalSecond ? '获取验证码' : second + '秒后重新发送' }}</button>
                </div>

                <div align="center"><button @click="login">登录</button></div>

            </div>
        </div>
    </div>
</template>

<script>
import request from '@/utils/request.js'
import { codeLogin, getPicCode } from "@/api/login";
import { CellGroup, Toast } from 'vant';

Toast('test ok')

export default {
    name: 'loginIndex',
    data() {
        return {
            picCode: '',
            picKey: '',
            picUrl: '',
            totalSecond: 5,
            second: 5,
            timer : null ,//定时器id，将定时器存入timer
            msgCode: '',
            mobile: '',
        }
    },
    async created() {
        this.getPicCode()   //methods中的方法,this调用实例
        //getPicCode        //api中的方法,全局变量

    },
    methods: {
        // 获取图片验证码
        async getPicCode() {
            const { data: { base64, key }} = await request.get('/captcha/image') //instead of @/api/getPicCode
            this.picUrl = base64 // 图片
            this.picKey = key // 验证码
            this.$toast('图形验证码获取成功')
        },
        getCode(){
            if(!this.timer && this.second == this.totalSecond)
            this.$toast('验证码获取成功')
            // start
            this.timer = setInterval(()=>{
                this.second--;

                if(this.second <= 0){
                    clearInterval(this.timer) //destroyed
                    this.timer = null;
                    this.second = this.totalSecond
                }
            },1000 )
        },
        async login(){
            //msgCode valid
            if(!/^\d{6}$/.test(this.msgCode)){
                this.$toast('请输入正确的验证码')
                return
            }
            const res = await codeLogin(this.mobile,this.msgCode)
            console.log(res);
            this.$toast('登录成功')
            this.$router.push('/')
        }
    },
    destroyed(){
        clearInterval(this.timer)
    }
}
</script>
<style>
    .form-item input,img{
        height: 50px;
    }
</style>
