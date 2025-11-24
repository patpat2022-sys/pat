
import { CarCondition, Gender, IDType } from './types';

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
  purchasePrice: 0,
  exportPrice: 0,
  deposit: 0,
  plateNumber: '',
  buyerName: '',
  buyerNameEn: '',
  gender: Gender.MALE,
  idType: IDType.ID_CARD,
  idNumber: '',
  address: '',
  mobile: '',
  chinaMobile: '',
  photos: []
};

export const MOCK_BRANDS = ['Toyota', 'Honda', 'Tesla', 'BYD', 'Mercedes-Benz', 'BMW', 'Audi', 'Lexus'];
