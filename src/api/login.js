//此处存放所有与登录相关的接口请求

import request from "@/utils/request"

//1.picCode interface
export const getPicCode = () => {
    return request.get('/captcha/image')
}

//2.


//3.login interface
export const codeLogin = (mobile,smsCode) => {
    return request.post('passport/login',{
        form: {
        smsCode,
        mobile,
        isParty: false,
        partyData: {}
        }
    })

}