
import React, { useState } from 'react';
import { SalesRecordFormData, CarCondition, Gender, IDType } from '../types';
import { INITIAL_FORM_DATA, MOCK_BRANDS } from '../constants';
import Input from './ui/Input';
import Select from './ui/Select';
import PriceInput from './ui/PriceInput';
import { Save, X, Image as ImageIcon, Sparkles } from 'lucide-react';
import { generateSalesSummary } from '../services/geminiService';

interface SalesFormProps {
  onSave: (data: SalesRecordFormData) => void;
  onCancel: () => void;
}

const SalesForm: React.FC<SalesFormProps> = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState<SalesRecordFormData>(INITIAL_FORM_DATA);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [generatingSummary, setGeneratingSummary] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files: File[] = Array.from(e.target.files);
      
      // Create preview URLs
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setPreviewImages(prev => [...prev, ...newPreviews]);
      
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, ...newPreviews] 
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleGenerateSummary = async () => {
    setGeneratingSummary(true);
    const summary = await generateSalesSummary(formData);
    setAiSummary(summary);
    setGeneratingSummary(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in pb-20">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">新增銷售記錄</h2>
        <button
          type="button"
          onClick={onCancel}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="text-gray-500" />
        </button>
      </div>

      {/* Section 1: Company & Basic Info */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-indigo-500 pl-3">基本資料</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Input label="所屬公司" name="company" value={formData.company} onChange={handleChange} placeholder="ABC Motors Ltd." required />
          <Input label="所屬公司 (葡文)" name="companyPt" value={formData.companyPt} onChange={handleChange} placeholder="ABC Motors Lda." />
          <Input label="單號" name="orderNumber" value={formData.orderNumber} onChange={handleChange} required />
          
          <div className="relative">
            <Input 
              label="品牌" 
              name="brand" 
              value={formData.brand} 
              onChange={handleChange} 
              list="brand-list"
              placeholder="選擇或輸入品牌"
              required
            />
            <datalist id="brand-list">
              {MOCK_BRANDS.map(b => <option key={b} value={b} />)}
            </datalist>
          </div>

          <Input label="型號" name="model" value={formData.model} onChange={handleChange} required />
          
          <Input label="車款 (Car Type)" name="carType" value={formData.carType} onChange={handleChange} />
          <Input label="顏色" name="color" value={formData.color} onChange={handleChange} />
          <Select 
            label="新車/二手" 
            name="condition" 
            value={formData.condition} 
            onChange={handleChange}
            options={[
              { label: CarCondition.NEW, value: CarCondition.NEW },
              { label: CarCondition.USED, value: CarCondition.USED }
            ]}
          />
          <Input label="車輛識別編碼 (VIN)" name="vin" value={formData.vin} onChange={handleChange} className="font-mono" required />
        </div>
      </div>

      {/* Section 2: Vehicle Specs */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">車輛配置</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Input label="型號認可編號" name="modelApprovalNumber" value={formData.modelApprovalNumber} onChange={handleChange} />
          <Input label="車輛型號編號" name="vehicleModelNumber" value={formData.vehicleModelNumber} onChange={handleChange} />
          <Input label="內里配置" name="interiorConfig" value={formData.interiorConfig} onChange={handleChange} />
          <Input label="輪軚" name="tires" value={formData.tires} onChange={handleChange} />
          <Input label="電池" name="battery" value={formData.battery} onChange={handleChange} />
          <Input label="方向盤" name="steeringWheel" value={formData.steeringWheel} onChange={handleChange} />
          <Input label="配置6" name="config6" value={formData.config6} onChange={handleChange} />
          <Input label="贈品" name="gifts" value={formData.gifts} onChange={handleChange} />
          <Input label="車牌號碼" name="plateNumber" value={formData.plateNumber} onChange={handleChange} className="uppercase" />
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-100">
          <h4 className="text-sm font-medium text-gray-500 mb-3">馬達編碼</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             <Input label="馬達 1" name="motorCode1" value={formData.motorCode1} onChange={handleChange} />
             <Input label="馬達 2" name="motorCode2" value={formData.motorCode2} onChange={handleChange} />
             <Input label="馬達 3" name="motorCode3" value={formData.motorCode3} onChange={handleChange} />
             <Input label="馬達 4" name="motorCode4" value={formData.motorCode4} onChange={handleChange} />
          </div>
        </div>
      </div>

      {/* Section 3: Financials */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-green-500 pl-3">價格資訊</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <PriceInput 
            label="零售車價" 
            amountName="retailPrice" 
            amountValue={formData.retailPrice} 
            currencyName="retailPriceCurrency"
            currencyValue={formData.retailPriceCurrency}
            onChange={handleChange}
          />
          <PriceInput 
            label="車採購價" 
            amountName="purchasePrice" 
            amountValue={formData.purchasePrice} 
            currencyName="purchasePriceCurrency"
            currencyValue={formData.purchasePriceCurrency}
            onChange={handleChange}
          />
          <PriceInput 
            label="出口價 (走流水)" 
            amountName="exportPrice" 
            amountValue={formData.exportPrice} 
            currencyName="exportPriceCurrency"
            currencyValue={formData.exportPriceCurrency}
            onChange={handleChange}
          />
          <PriceInput 
            label="已付訂金" 
            amountName="deposit" 
            amountValue={formData.deposit} 
            currencyName="depositCurrency"
            currencyValue={formData.depositCurrency}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Section 4: Buyer Info */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-purple-500 pl-3">買家資料</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Input label="買方姓名" name="buyerName" value={formData.buyerName} onChange={handleChange} required />
          <Input label="買方英文姓名" name="buyerNameEn" value={formData.buyerNameEn} onChange={handleChange} />
          <Select 
            label="性別" 
            name="gender" 
            value={formData.gender} 
            onChange={handleChange}
            options={[
              { label: Gender.MALE, value: Gender.MALE },
              { label: Gender.FEMALE, value: Gender.FEMALE },
              { label: Gender.OTHER, value: Gender.OTHER }
            ]}
          />
          <Select 
            label="證件類別" 
            name="idType" 
            value={formData.idType} 
            onChange={handleChange}
            options={[
              { label: IDType.ID_CARD, value: IDType.ID_CARD },
              { label: IDType.PASSPORT, value: IDType.PASSPORT },
              { label: IDType.DRIVING_LICENSE, value: IDType.DRIVING_LICENSE },
              { label: IDType.RESIDENCY_PERMIT, value: IDType.RESIDENCY_PERMIT }
            ]}
          />
          <Input label="證件號" name="idNumber" value={formData.idNumber} onChange={handleChange} />
          <Input label="手機號" name="mobile" value={formData.mobile} onChange={handleChange} />
          <Input label="國內手機號" name="chinaMobile" value={formData.chinaMobile} onChange={handleChange} />
          <div className="md:col-span-2 lg:col-span-3">
             <Input label="地址" name="address" value={formData.address} onChange={handleChange} />
          </div>
        </div>
      </div>

       {/* Section 5: Photos & AI */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-orange-500 pl-3">照片上載</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-500 transition-colors">
              <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
              <label className="mt-2 block cursor-pointer">
                <span className="text-indigo-600 hover:text-indigo-500">上載檔案</span>
                <input type="file" className="hidden" multiple accept="image/*" onChange={handleFileChange} />
              </label>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
            </div>
            {previewImages.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {previewImages.map((src, idx) => (
                  <img key={idx} src={src} alt="Preview" className="h-20 w-full object-cover rounded-md border" />
                ))}
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl shadow-sm border border-indigo-100">
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-lg font-semibold text-indigo-900 border-l-4 border-indigo-500 pl-3">AI 助手</h3>
               <Sparkles className="text-indigo-400" />
            </div>
            <p className="text-sm text-gray-600 mb-4">
              填寫資料後，點擊下方按鈕生成「交車備忘錄」或「銷售摘要」。
            </p>
            <button
              type="button"
              onClick={handleGenerateSummary}
              disabled={generatingSummary}
              className="w-full py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors font-medium text-sm flex items-center justify-center gap-2"
            >
              {generatingSummary ? '生成中...' : '生成交車備忘錄'}
              <Sparkles size={16} />
            </button>
            {aiSummary && (
              <div className="mt-4 p-3 bg-white border border-indigo-100 rounded-lg text-sm text-gray-700 whitespace-pre-wrap h-40 overflow-y-auto">
                {aiSummary}
              </div>
            )}
          </div>
       </div>

      {/* Section 6: Issuer Info (Last Section) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-gray-500 pl-3">經手人資料</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input label="開單者" name="issuer" value={formData.issuer} onChange={handleChange} placeholder="請輸入開單同事姓名" />
        </div>
      </div>

      {/* Sticky Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-lg z-10 md:pl-64">
        <div className="max-w-7xl mx-auto flex justify-end gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
          >
            取消
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium flex items-center gap-2 shadow-lg shadow-indigo-200"
          >
            <Save size={18} />
            儲存資料
          </button>
        </div>
      </div>
    </form>
  );
};

export default SalesForm;
