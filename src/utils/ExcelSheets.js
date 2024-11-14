/*
 * @Author: LianyYe
 * @Date: 2022-05-27 15:06:27
 * @LastEditors: LianyYe
 * @LastEditTime: 2022-05-30 15:47:05
 * @Description:
 */
import XLSX from 'xlsx'

export default class ExcelSheets {
    constructor() {
        this.sheets = []
        this.wb = XLSX.utils.book_new()
    }

    /**
     * 添加sheet
     * @param {Array} tableHeads [{ label: '标签', prop: 'dataKey' },......]
     * @param {Array/Object} datas
     * @param {String} sheet名称
     * @param {Array} wchs 宽度 [{ wch: 10 }, { wch: 30 }, { wch: 25 }]
     *
     */
    addSheet(tableHeads, datas, name, wchs = []) {
        console.log('tableHeads!!!', tableHeads)
        console.log('datas!!!', datas)

        let sheetData = []
        if (datas instanceof Array) {
            datas.forEach(data => {
                const entries = Object.entries(data)
                const newHeader = {}

                tableHeads.forEach(item => {
                    const entrie = entries.find(entrieItem=> entrieItem[0] == item['prop'])
                    if (entrie) {
                        newHeader[item['label']] = entrie[1]
                    }
                })
                sheetData.push(newHeader)
            })
        }

        if (datas instanceof Object) {
            const entries = Object.entries(datas)
            const newHeader = {}
            tableHeads.forEach(item => {
                const entrie = entries.find(entrieItem=> entrieItem[0] == item['prop'])
                if (entrie) {
                    newHeader[item['label']] = entrie[1]
                }
            })
            sheetData.push(newHeader)
        }

        const ws = XLSX.utils.json_to_sheet(sheetData)
        ws['!cols'] = wchs
        XLSX.utils.book_append_sheet(this.wb, ws, name)
    }

    /**
     * 导出表格
     * @param {String} 表格文件名
     */
    async downLoadExcel(name) {
        try {
            let res = await XLSX.writeFile(this.wb, `${name}.xlsx`)
            return Promise.resolve(res)
        } catch (error) {}
    }
}
