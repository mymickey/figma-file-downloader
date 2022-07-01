import axios from 'axios'
import _ from 'lodash'
import { message } from 'ant-design-vue';

axios.defaults.withCredentials = true
const baseURL = 'https://figmafile.com/api/'
let instance = axios.create({
  baseURL,
  timeout: 60000 * 5,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})


instance.interceptors.response.use(
  response => {
    // Do something with response data
    console.log('interceptor response', response)

    return response
  },
  err => {
    console.log('interceptor response err', err, err.response)
    try {
      if (_.get(err, 'response.status') === 403) {
      }
      message.error("request error")
    } catch (e) {
      console.error(e)
    }
    // Do something with response error
    return Promise.reject(err)
  }
)

/**
 * get请求
 * @param {*} url 请求url
 * @param {*} params 请求参数
 */
export function get(url, params) {
  return instance
    .get(url, { params })
    .then(response => {
      return response.data || response
    })
}

export const originPost = instance.post
export const originGet = instance.get
export const axiosInstance = instance

/**
* post请求
* @param {*} url 请求url
* @param {*} params 请求参数
*/
export function post(url, params) {
  return instance
    .post(url, params)
    .then(response => {
      return response.data
    })
}

export const accountInfo = accountId => {
  return fetch(`${baseURL}/account/get/${accountId}`)
    .then(resp => {
      if (resp.status != 200) {
        throw ""
      }
      return resp
    })
    .catch(e => {
      message.error("account info request error")
    })
}

