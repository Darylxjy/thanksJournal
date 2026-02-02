import { AlertTriangle, X } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  date: string;
}

export const DeleteConfirmModal = ({ isOpen, onConfirm, onCancel, date }: DeleteConfirmModalProps) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onCancel}
    >
      <div 
        className="bg-white rounded-fluid-3xl shadow-2xl max-w-sm w-full overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 警告顶部条 */}
        <div className="h-2 bg-gradient-to-r from-red-400 via-orange-400 to-red-400" />
        
        <div className="p-fluid-xl">
          {/* 图标和标题 */}
          <div className="text-center mb-fluid-lg">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 rounded-full mb-4">
              <AlertTriangle size={32} className="text-red-500" />
            </div>
            <h3 className="text-fluid-xl font-bold text-gray-800 mb-2">
              确认删除记录？
            </h3>
            <p className="text-fluid-base text-gray-600 mb-1">
              将删除 <span className="font-semibold text-gray-700">{date}</span> 的记录
            </p>
            <p className="text-fluid-sm text-red-500 font-medium">
              此操作无法撤销
            </p>
          </div>

          {/* 按钮组 */}
          <div className="flex gap-fluid-md">
            <button
              onClick={onCancel}
              className="flex-1 py-fluid-md px-fluid-md bg-gray-100 text-gray-700 rounded-fluid-xl transition-all hover:bg-gray-200 active:scale-95 font-semibold text-fluid-base"
            >
              取消
            </button>
            <button
              onClick={() => {
                onConfirm();
                onCancel();
              }}
              className="flex-1 py-fluid-md px-fluid-md bg-gradient-to-r from-red-500 to-red-600 text-white rounded-fluid-xl transition-all hover:from-red-600 hover:to-red-700 active:scale-95 shadow-lg shadow-red-500/30 font-semibold text-fluid-base"
            >
              确认删除
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
