import { v4 as uuidv4 } from 'uuid';
import axios from 'axios'
const gsID = 'G-H2K6ZZDST9'
const gcid = getGCID()

function getGCID() {
  const id = localStorage.getItem('_gcid_') || uuidv4()
  localStorage.setItem('_gcid_', id)
  return id
}
export function gaSend(pageName) {
  const payload = new URLSearchParams({
    v: 2,
    cid: gcid,
    tid: gsID,
    t: "pageview",
    dp: '/inner/app', // 路径
    dt: pageName // 页面名称
  }).toString();
  axios.post('https://google-analytics.com/collect', payload);
}