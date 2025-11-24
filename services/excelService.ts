
import * as XLSX from 'xlsx';
import { SalesRecord } from '../types';

export const exportToExcel = (data: SalesRecord[], filename: string = 'sales_data.xlsx') => {
  const worksheet = XLSX.utils.json_to_sheet(data.map(record => ({
    'ID': record.id,
    '日期': new Date(record.createdAt).toLocaleDateString(),
    '所屬公司': record.company,
    '所屬公司(葡文)': record.companyPt,
    '單號': record.orderNumber,
    '品牌': record.brand,
    '型號': record.model,
    '型號認可編號': record.modelApprovalNumber || '',
    '車輛型號編號': record.vehicleModelNumber || '',
    '車款': record.carType,
    '顏色': record.color,
    '內里配置': record.interiorConfig,
    '輪軚': record.tires,
    '電池': record.battery,
    '方向盤': record.steeringWheel,
    '配置6': record.config6,
    '贈品': record.gifts,
    'VIN': record.vin,
    '馬達編碼1': record.motorCode1,
    '馬達編碼2': record.motorCode2,
    '馬達編碼3': record.motorCode3,
    '馬達編碼4': record.motorCode4,
    '狀態': record.condition,
    '零售車價': record.retailPrice,
    '車採購價': record.purchasePrice,
    '出口價': record.exportPrice,
    '已付訂金': record.deposit,
    '車牌號碼': record.plateNumber,
    '買方姓名': record.buyerName,
    '買方英文姓名': record.buyerNameEn,
    '性別': record.gender,
    '證件類別': record.idType,
    '證件號': record.idNumber,
    '地址': record.address,
    '手機號': record.mobile,
    '國內手機號': record.chinaMobile,
  })));

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sales Data');
  XLSX.writeFile(workbook, filename);
};
