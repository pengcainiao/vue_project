/*
 * @Author: chenguanjiang chenguanjiang@miyaem.com
 * @Date: 2023-04-11 11:05:03
 * @LastEditors: chenguanjiang chenguanjiang@miyaem.com
 * @LastEditTime: 2023-04-11 17:30:34
 * @FilePath: \bv-admin\src\utils\get-page-title.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import storage from '@/utils/storage'

export default function getPageTitle(pageTitle) {
    const app_info = storage.get('app_info')
    // const title = app_info ? app_info.name : '代理商后台'
    const title = '代理商后台'
    if (pageTitle) {
        return `${pageTitle} - ${title}`
    }
    return `${title}`
}
