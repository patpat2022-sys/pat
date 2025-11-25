
export enum CarCondition {
  NEW = '新車',
  USED = '二手'
}

export enum Gender {
  MALE = '男',
  FEMALE = '女',
  OTHER = '其他'
}

export enum IDType {
  ID_CARD = '身份證',
  PASSPORT = '護照',
  DRIVING_LICENSE = '駕駛執照',
  RESIDENCY_PERMIT = '居住證'
}

export enum Currency {
  MOP = 'MOP',
  HKD = 'HKD',
  RMB = 'RMB'
}

export interface SalesRecord {
  id: string;
  createdAt: number;
  
  // Company Info
  company: string;
  companyPt: string;
  orderNumber: string;

  // Vehicle Info
  brand: string;
  model: string;
  modelApprovalNumber: string; // 型號認可編號
  vehicleModelNumber: string;  // 車輛型號編號
  carType: string; // 車款
  color: string;
  interiorConfig: string;
  tires: string;
  battery: string;
  steeringWheel: string;
  config6: string;
  gifts: string;
  vin: string;

  // Motor Codes
  motorCode1: string;
  motorCode2: string;
  motorCode3: string;
  motorCode4: string;

  // Status & Price
  condition: CarCondition;
  
  retailPrice: number;
  retailPriceCurrency: Currency;
  
  purchasePrice: number;
  purchasePriceCurrency: Currency;
  
  exportPrice: number; // 車輛走匯款出口價
  exportPriceCurrency: Currency;
  
  deposit: number; // 已付訂金
  depositCurrency: Currency;
  
  plateNumber: string;

  // Buyer Info
  buyerName: string;
  buyerNameEn: string;
  gender: Gender;
  idType: IDType;
  idNumber: string;
  address: string;
  mobile: string;
  chinaMobile: string;

  // Administrative
  issuer: string; // 開單者

  // Media
  photos: string[]; // Base64 strings or URLs
}

export type SalesRecordFormData = Omit<SalesRecord, 'id' | 'createdAt'>;
