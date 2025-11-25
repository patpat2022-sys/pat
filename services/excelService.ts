
import * as XLSX from 'xlsx';
import { SalesRecord, CarCondition, Gender, IDType, Currency } from '../types';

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
    '零售車價': `${record.retailPriceCurrency || 'RMB'} ${record.retailPrice}`,
    '車採購價': `${record.purchasePriceCurrency || 'RMB'} ${record.purchasePrice}`,
    '出口價': `${record.exportPriceCurrency || 'RMB'} ${record.exportPrice}`,
    '已付訂金': `${record.depositCurrency || 'RMB'} ${record.deposit}`,
    '車牌號碼': record.plateNumber,
    '買方姓名': record.buyerName,
    '買方英文姓名': record.buyerNameEn,
    '性別': record.gender,
    '證件類別': record.idType,
    '證件號': record.idNumber,
    '地址': record.address,
    '手機號': record.mobile,
    '國內手機號': record.chinaMobile,
    '開單者': record.issuer,
  })));

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sales Data');
  XLSX.writeFile(workbook, filename);
};

const parseCurrencyAndAmount = (value: any): { currency: Currency, amount: number } => {
  if (!value) return { currency: Currency.RMB, amount: 0 };
  
  const strVal = value.toString().trim().toUpperCase();
  let currency = Currency.RMB; // Default
  let amount = 0;

  if (strVal.startsWith('HKD') || strVal.includes('HKD')) currency = Currency.HKD;
  else if (strVal.startsWith('MOP') || strVal.includes('MOP')) currency = Currency.MOP;
  else if (strVal.startsWith('RMB') || strVal.includes('RMB')) currency = Currency.RMB;
  
  // Extract number
  const matches = strVal.match(/[\d,.]+/);
  if (matches) {
    amount = parseFloat(matches[0].replace(/,/g, ''));
  }

  // If just a number
  if (!isNaN(Number(value))) {
    amount = Number(value);
  }

  return { currency, amount };
};

export const parseExcelData = async (file: File): Promise<SalesRecord[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        if (!data) return resolve([]);

        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        const records: SalesRecord[] = jsonData.map((row: any) => {
          const retail = parseCurrencyAndAmount(row['零售車價']);
          const purchase = parseCurrencyAndAmount(row['車採購價']);
          const exportP = parseCurrencyAndAmount(row['出口價']);
          const deposit = parseCurrencyAndAmount(row['已付訂金']);

          return {
            id: crypto.randomUUID(),
            createdAt: row['日期'] ? new Date(row['日期']).getTime() : Date.now(),
            
            // Company Info
            company: row['所屬公司']?.toString() || '',
            companyPt: row['所屬公司(葡文)']?.toString() || '',
            orderNumber: row['單號']?.toString() || '',

            // Vehicle Info
            brand: row['品牌']?.toString() || '',
            model: row['型號']?.toString() || '',
            modelApprovalNumber: row['型號認可編號']?.toString() || '',
            vehicleModelNumber: row['車輛型號編號']?.toString() || '',
            carType: row['車款']?.toString() || '',
            color: row['顏色']?.toString() || '',
            interiorConfig: row['內里配置']?.toString() || '',
            tires: row['輪軚']?.toString() || '',
            battery: row['電池']?.toString() || '',
            steeringWheel: row['方向盤']?.toString() || '',
            config6: row['配置6']?.toString() || '',
            gifts: row['贈品']?.toString() || '',
            vin: row['VIN']?.toString() || '',

            // Motor Codes
            motorCode1: row['馬達編碼1']?.toString() || '',
            motorCode2: row['馬達編碼2']?.toString() || '',
            motorCode3: row['馬達編碼3']?.toString() || '',
            motorCode4: row['馬達編碼4']?.toString() || '',

            // Status & Price
            condition: (row['狀態'] as CarCondition) || CarCondition.NEW,
            
            retailPrice: retail.amount,
            retailPriceCurrency: retail.currency,
            
            purchasePrice: purchase.amount,
            purchasePriceCurrency: purchase.currency,
            
            exportPrice: exportP.amount,
            exportPriceCurrency: exportP.currency,
            
            deposit: deposit.amount,
            depositCurrency: deposit.currency,
            
            plateNumber: row['車牌號碼']?.toString() || '',

            // Buyer Info
            buyerName: row['買方姓名']?.toString() || '',
            buyerNameEn: row['買方英文姓名']?.toString() || '',
            gender: (row['性別'] as Gender) || Gender.MALE,
            idType: (row['證件類別'] as IDType) || IDType.ID_CARD,
            idNumber: row['證件號']?.toString() || '',
            address: row['地址']?.toString() || '',
            mobile: row['手機號']?.toString() || '',
            chinaMobile: row['國內手機號']?.toString() || '',

            // Administrative
            issuer: row['開單者']?.toString() || '',

            // Media
            photos: [] 
          };
        });

        resolve(records);
      } catch (error) {
        console.error("Error parsing Excel:", error);
        reject(error);
      }
    };

    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
};
