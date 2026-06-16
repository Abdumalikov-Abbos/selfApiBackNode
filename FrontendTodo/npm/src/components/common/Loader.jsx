import { Loader2 } from 'lucide-react';
export default function Loader({ message = "Yuklanmoqda..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-2">
      <Loader2 className="animate-spin text-blue-600 w-8 h-8" />
      <p className="text-sm text-gray-500 font-medium">{message}</p>
    </div>
  );
}