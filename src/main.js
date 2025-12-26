import Vue from 'vue'
import App from './App.vue'
import router from './router'  // 导入路由配置
import './utils/vant-ui' //导入vant组件
import 'vant/lib/index.css' //导入css


Vue.config.productionTip = false

new Vue({
  router,  // 注入路由实例
  render: h => h(App),
}).$mount('#app')