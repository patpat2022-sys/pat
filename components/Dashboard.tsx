
import React, { useState, useEffect, useRef } from 'react';
import { SalesRecord } from '../types';
import { exportToExcel, parseExcelData } from '../services/excelService';
import { analyzeBuyerProfile } from '../services/geminiService';
import { Download, Plus, Search, Sparkles, FileText, Car, Upload } from 'lucide-react';

interface DashboardProps {
  onNewEntry: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNewEntry }) => {
  const [records, setRecords] = useState<SalesRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('sales_records');
    if (saved) {
      setRecords(JSON.parse(saved));
    }
  }, []);

  const handleExport = () => {
    if (records.length === 0) return alert('沒有資料可導出');
    exportToExcel(records, `Sales_Export_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const newRecords = await parseExcelData(file);
      if (newRecords.length === 0) {
        alert('檔案中沒有有效的資料。');
        return;
      }

      // Merge with existing records (newest on top)
      const updatedRecords = [...newRecords, ...records];
      setRecords(updatedRecords);
      localStorage.setItem('sales_records', JSON.stringify(updatedRecords));
      
      alert(`成功導入 ${newRecords.length} 筆銷售記錄！`);
      
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error(error);
      alert('導入失敗，請確認檔案格式是否正確（建議先導出一個範本）。');
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const result = await analyzeBuyerProfile(records);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  // 全域搜尋邏輯
  const filteredRecords = records.filter(record => {
    if (!searchTerm.trim()) return true;
    const lowerTerm = searchTerm.toLowerCase().trim();

    // 遍歷記錄中的每一個欄位
    return Object.entries(record).some(([key, value]) => {
      // 排除照片欄位 (因為是長字串/Base64，不適合文字搜尋)
      if (key === 'photos') return false;

      if (value === null || value === undefined) return false;

      // 檢查字串欄位
      if (typeof value === 'string') {
        return value.toLowerCase().includes(lowerTerm);
      }

      // 檢查數字欄位 (例如價格、電話)
      if (typeof value === 'number') {
        return value.toString().includes(lowerTerm);
      }

      return false;
    });
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 rounded-full text-blue-600">
            <Car size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">總銷售</p>
            <p className="text-2xl font-bold text-gray-800">{records.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-green-100 rounded-full text-green-600">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">本月訂單</p>
            <p className="text-2xl font-bold text-gray-800">{records.filter(r => new Date(r.createdAt).getMonth() === new Date().getMonth()).length}</p>
          </div>
        </div>
         <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-xl shadow-sm border border-transparent text-white flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-indigo-100 text-sm mb-1">AI 銷售分析</p>
                <h3 className="font-bold text-lg">智能洞察</h3>
              </div>
              <Sparkles className="text-yellow-300" />
            </div>
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="mt-4 bg-white/20 hover:bg-white/30 text-white text-xs py-2 px-3 rounded backdrop-blur-sm transition self-start"
            >
              {isAnalyzing ? '分析中...' : '生成報告'}
            </button>
        </div>
      </div>

      {aiAnalysis && (
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg text-indigo-800 text-sm">
          <strong>AI 分析結果：</strong> {aiAnalysis}
        </div>
      )}

      {/* Actions Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="全域搜尋 (姓名、電話、車款、單號...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto flex-wrap">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".xlsx, .xls" 
            className="hidden" 
          />
          <button
            onClick={handleImportClick}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            <Upload size={16} />
            批量導入
          </button>
          <button
            onClick={handleExport}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
          >
            <Download size={16} />
            導出 Excel
          </button>
          <button
            onClick={onNewEntry}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
          >
            <Plus size={16} />
            新增銷售
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">日期</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">單號</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">品牌/車型</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">買家</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">售價</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">狀態</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(record.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {record.orderNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.brand} {record.model}
                      <div className="text-xs text-gray-400">{record.vin}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.buyerName}
                      <div className="text-xs text-gray-500">{record.mobile}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.retailPriceCurrency} {record.retailPrice.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        已完成
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                    找不到符合 "{searchTerm}" 的相關資料
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
