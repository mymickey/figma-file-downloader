import { v4 as uuidv4 } from 'uuid';
import axios from 'axios'
import { log } from 'console';
import ua from 'universal-analytics'

const gsID = 'G-H2K6ZZDST9'
const gcid = getGCID()
var visitor = null
function getGCID() {
  const id = localStorage.getItem('_gcid_') || uuidv4()
  localStorage.setItem('_gcid_', id)
  return id
}
function getUA(params) {
  if (!visitor) {
    visitor = ua(gsID, gcid);

  }
  return visitor
}
export function gaSend(pageName) {
  const v = getUA().debug()
  v.pageview({ dp: '/inner/app', dt: pageName })
  // debugger
  v.send(function (self, err, count) {
    console.log('finish', { self, err, count })
  });

  const payload = new URLSearchParams({
    v: 2,
    cid: gcid,
    tid: gsID,
    t: "event",
    ec:'/inner/app',
    ea:pageName
    // dp: '/inner/app', // 路径
    // dt: pageName // 页面名称
  }).toString();
  axios.post('https://google-analytics.com/collect', payload);
}