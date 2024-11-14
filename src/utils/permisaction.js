/*
 * @Author: LianyYe
 * @Date: 2022-03-08 14:38:34
 * @LastEditors: LianyYe
 * @LastEditTime: 2022-03-08 14:44:59
 * @Description: 用于通过权限标识 隐藏元素 返回一个布尔值
 */

/**
 * @param {Array} value
 * @returns {Boolean}
 * @example see @/views/permission/directive.vue
 */

import store from '@/store'

export default function checkPermisaction(value) {
    const all_permission = '*:*:*'
    const permissions = store.getters && store.getters.permisaction

    if (value && value instanceof Array && value.length > 0) {
        const permissionFlag = value

        const hasPermissions = permissions.some(permission => {
            return (
                all_permission === permission ||
                permissionFlag.includes(permission)
            )
        })

        if (!hasPermissions) {
            return false
        }
        return true
    } else {
        throw new Error(`请设置操作权限标签值`)
    }
}
