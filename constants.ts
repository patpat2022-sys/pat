
import { CarCondition, Gender, IDType, Currency, SalesRecord } from './types';

export const INITIAL_FORM_DATA = {
  company: '',
  companyPt: '',
  orderNumber: '',
  brand: '',
  model: '',
  modelApprovalNumber: '',
  vehicleModelNumber: '',
  carType: '',
  color: '',
  interiorConfig: '',
  tires: '',
  battery: '',
  steeringWheel: '',
  config6: '',
  gifts: '',
  vin: '',
  motorCode1: '',
  motorCode2: '',
  motorCode3: '',
  motorCode4: '',
  condition: CarCondition.NEW,
  
  retailPrice: 0,
  retailPriceCurrency: Currency.HKD,
  
  purchasePrice: 0,
  purchasePriceCurrency: Currency.HKD,
  
  exportPrice: 0,
  exportPriceCurrency: Currency.HKD,
  
  deposit: 0,
  depositCurrency: Currency.HKD,
  
  plateNumber: '',
  buyerName: '',
  buyerNameEn: '',
  gender: Gender.MALE,
  idType: IDType.ID_CARD,
  idNumber: '',
  address: '',
  mobile: '',
  chinaMobile: '',
  issuer: '',
  photos: []
};

export const MOCK_BRANDS = ['智己', 'ICAR', '小米', '領克', 'MG', '小鵬', '吉利', '蔚來', '阿維塔', '理想', '零跑', '問界', '極氪', '寶馬', 'Mercedes-Benz', 'Audi', 'Lexus'];

const COMPANY_CHUN_KAI = "浚佳科技發展顧問有限公司";
const COMPANY_CHUN_KAI_PT = "CONSULTADORIA DE DESENVOLLVIMENTO TECNOLOGIA CHUN KAI LIMITADA";
const COMPANY_EV_MAN = "澳門電車男科技發展有限公司";
const COMPANY_EV_MAN_PT = "MACAU EV-MAN DESENVOLVIMENTO DE TECNOLOGIA LIMITADA";
const COMPANY_EVG = "澳門電動幫汽車管理";
const COMPANY_EVG_PT = "EVG MACAU GROUP";

// Helper to create a record quickly
const createRecord = (id: string, company: string, companyPt: string, orderNumber: string, brand: string, model: string, carType: string, buyerName: string, price: number, dateOffset: number): SalesRecord => ({
  id: `import-${id}`,
  createdAt: Date.now() - dateOffset * 86400000, // approximate days ago
  company,
  companyPt,
  orderNumber,
  brand,
  model,
  modelApprovalNumber: '',
  vehicleModelNumber: '',
  carType,
  color: '',
  interiorConfig: '',
  tires: '',
  battery: '',
  steeringWheel: '',
  config6: '',
  gifts: '',
  vin: '',
  motorCode1: '',
  motorCode2: '',
  motorCode3: '',
  motorCode4: '',
  condition: CarCondition.NEW,
  
  retailPrice: price,
  retailPriceCurrency: Currency.RMB, // Defaulting to RMB for imported records based on PDF
  
  purchasePrice: 0,
  purchasePriceCurrency: Currency.RMB,
  
  exportPrice: 0,
  exportPriceCurrency: Currency.RMB,
  
  deposit: 0,
  depositCurrency: Currency.RMB,
  
  plateNumber: '',
  buyerName,
  buyerNameEn: '',
  gender: Gender.MALE, // Default
  idType: IDType.ID_CARD,
  idNumber: '',
  address: '',
  mobile: '',
  chinaMobile: '',
  issuer: '',
  photos: []
});

export const IMPORTED_RECORDS: SalesRecord[] = [
  createRecord("1", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "LS018", "智己", "LS6", "MAX 長續航版", "高文偉", 219800, 10),
  createRecord("2", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV079", "ICAR", "V23", "401兩驅進階版", "吳廣智", 119800, 9),
  createRecord("3", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV080", "ICAR", "V23", "401兩驅進階版", "李春花", 119800, 9),
  createRecord("4", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV081", "ICAR", "V23", "501四驅高階版", "熊民強", 139800, 8),
  createRecord("5", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "MI082", "小米", "SU7", "MAX", "黃莉萍", 304900, 8),
  createRecord("6", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "LS083", "領克", "Z20", "標準版", "李浩和", 135900, 8),
  createRecord("7", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV084", "MG", "CYBERSTER", "傳奇四驅版", "陳新光", 398000, 7), // Note: This was HKD in PDF, manually overriding below if strict accuracy needed, but sticking to createRecord default for simplicity or adding override arg if needed. Let's assume mostly RMB for now or update createRecord to take currency.
  createRecord("8", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV085", "MG", "CYBERSTER", "傳奇四驅版", "雷民強", 398000, 7),
  createRecord("9", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV086", "ICAR", "V23", "401兩驅進階版", "林嘉晞", 119800, 7),
  createRecord("10", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV088", "ICAR", "V23", "401兩驅進階版", "楊棟添", 119800, 6),
  createRecord("11", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV188", "ICAR", "V23", "401兩驅進階版", "彭宇", 119800, 6),
  createRecord("12", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV288", "ICAR", "V23", "401兩驅進階版", "黃宇光", 119800, 6),
  createRecord("13", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "MI089", "小米", "SU7", "MAX", "陳志偉", 314900, 6),
  createRecord("14", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "MI090", "小米", "SU7", "", "梁添榮", 218900, 5),
  createRecord("15", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV091", "ICAR", "03T", "四驅續航版", "邱明康", 159800, 5),
  createRecord("16", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV092", "MG", "CYBERSTER", "魅力心動版", "", 338000, 5),
  createRecord("17", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV093", "ICAR", "V23", "401兩驅進階版", "戴良鵬", 119800, 5),
  createRecord("18", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV094", "ICAR", "V23", "401兩驅進階版", "李冬怡", 119800, 4),
  createRecord("19", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV095", "ICAR", "V23", "401兩驅進階版", "張文祥", 119800, 4),
  createRecord("20", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV096", "ICAR", "V23", "501四驅高階版", "方嘉雯", 149800, 4),
  createRecord("21", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV097", "ICAR", "03T", "四驅續航版", "关颖", 159800, 4),
  createRecord("22", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV098", "ICAR", "V23", "501四驅高階版", "龔麗媚", 149800, 4),
  createRecord("23", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV099", "ICAR", "V23", "550兩驅進階版", "岑祉霐", 119800, 3),
  createRecord("24", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "EV100", "ICAR", "V23", "401兩驅進階版", "徐文英", 119800, 3),
  createRecord("25", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV101", "ICAR", "V23", "401兩驅進階版", "張寧", 119800, 3),
  createRecord("26", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV102", "ICAR", "V23", "501四驅高階版", "葉浩然", 149800, 3),
  createRecord("27", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV103", "小鵬", "X9", "610 長續航 PRO", "區美燕", 334800, 3),
  createRecord("28", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV104", "小米", "SU7", "MAX", "羅禮珍", 299900, 2),
  createRecord("29", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV191", "ICAR", "V23", "550兩驅", "施鳳慶", 130800, 2),
  createRecord("30", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV106", "ICAR", "V23", "401兩驅進階版", "劉宇斌", 119800, 2),
  createRecord("31", COMPANY_EVG, COMPANY_EVG_PT, "CA107", "吉利", "E5", "440 探索版", "張家駿", 117800, 2),
  createRecord("32", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "LS109", "智己", "全新LS6", "MAX 長續航版", "何偉成", 280000, 1), // This was HKD
  createRecord("33", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "LS110", "智己", "全新LS6", "標準版", "陳曉雲", 238000, 1), // HKD
  createRecord("34", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "LS111", "IM Motor", "全新LS6", "MAX RWD", "LUTKE ERICK", 250000, 1), // HKD
  createRecord("35", COMPANY_EVG, COMPANY_EVG_PT, "CA112", "吉利", "熊貓", "騎士", "麥銘深", 46900, 1),
  createRecord("36", COMPANY_EVG, COMPANY_EVG_PT, "CA113", "吉利", "熊貓", "騎士", "袁樂妍", 46900, 1),
  createRecord("37", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV114", "ICAR", "V23", "401兩驅進階版", "吳書儀", 119800, 1),
  createRecord("38", COMPANY_EV_MAN, COMPANY_EV_MAN_PT, "EV115", "ICAR", "V23", "401兩驅進階版", "譚梓濠", 119800, 1),
  createRecord("39", COMPANY_EVG, COMPANY_EVG_PT, "CA116", "吉利", "熊貓", "騎士", "黃雅瑛", 46900, 0),
  createRecord("40", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "LS117", "小米", "SU7", "Ultra", "黃海敏", 530900, 0),
  createRecord("41", COMPANY_CHUN_KAI, COMPANY_CHUN_KAI_PT, "LS118", "小米", "SU7", "Ultra", "HUAH TEIK KEIN", 583900, 0),
];

// Manually fix currencies for known HKD entries in mock data
IMPORTED_RECORDS[6].retailPriceCurrency = Currency.HKD; // EV084
IMPORTED_RECORDS[7].retailPriceCurrency = Currency.HKD; // EV085
IMPORTED_RECORDS[15].retailPriceCurrency = Currency.HKD; // EV092
IMPORTED_RECORDS[31].retailPriceCurrency = Currency.HKD; // LS109
IMPORTED_RECORDS[32].retailPriceCurrency = Currency.HKD; // LS110
IMPORTED_RECORDS[33].retailPriceCurrency = Currency.HKD; // LS111
