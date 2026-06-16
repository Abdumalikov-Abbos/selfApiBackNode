import { AlertCircle } from 'lucide-react';
export default function ErrorAlert({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl mb-4 flex justify-between items-center">
      <div className="flex gap-2"><AlertCircle className="w-5 h-5 text-red-600" /><span>{message}</span></div>
      <button onClick={onClose} className="text-sm font-bold">X</button>
    </div>
  );
}