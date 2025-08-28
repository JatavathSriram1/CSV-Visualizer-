'use client';
import { useRouter } from "next/navigation";
import FileUploader, { CSVRow } from "@/components/FileUploader";
import { useDataStore } from "@/stores/useDataStore";

const UploadPage = () => {
  const router = useRouter();
  const setRawData = useDataStore((state) => state.setRawData);

  const handleUploadComplete = (data: CSVRow[]) => {
    setRawData(data);
    router.push("/dashboard");
  };

  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold mb-4">Upload CSV</h1>
      <FileUploader onComplete={handleUploadComplete} />
    </div>
  );
};

export default UploadPage;
