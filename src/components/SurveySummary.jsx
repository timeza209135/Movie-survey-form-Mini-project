import { CircleCheck, RefreshCw } from "lucide-react";

export default function SurveySummary({ name, email, movieTitle, comment, onRestart }) {
  return (
    <div className="space-y-6 p-6">
      <div className="rounded-lg border border-green-200 bg-green-50 p-4">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-medium text-green-800">
          <CircleCheck className="h-5 w-5 text-green-600" />
          ส่งแบบสำรวจสำเร็จ!
        </h2>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-1">
            <p className="text-sm font-medium text-gray-500">ชื่อ:</p>
            <p className="col-span-2 text-sm">{name}</p>
          </div>
          <div className="grid grid-cols-3 gap-1">
            <p className="text-sm font-medium text-gray-500">อีเมล:</p>
            <p className="col-span-2 text-sm">{email}</p>
          </div>
          <div className="grid grid-cols-3 gap-1">
            <p className="text-sm font-medium text-gray-500">หนังที่เลือก:</p>
            <p className="col-span-2 text-sm font-medium text-purple-700">{movieTitle}</p>
          </div>

          {comment && (
            <div className="mt-4 border-t pt-4">
              <p className="mb-2 text-sm font-medium text-gray-500">ความคิดเห็น:</p>
              <p className="rounded-md bg-gray-50 p-3 text-sm">{comment}</p>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-black px-4 text-sm font-medium text-white hover:bg-black/90"
      >
        <RefreshCw className="h-4 w-4" />
        ทำแบบสำรวจใหม่
      </button>
    </div>
  );
}
