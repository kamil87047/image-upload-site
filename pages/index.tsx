import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [image, setImage] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold mb-4">Simple Image Uploader</h1>
      <input type="file" accept="image/*" onChange={handleImageChange} className="mb-4" />
      {image && (
        <div className="mt-4">
          <img src={image} alt="Uploaded" className="max-w-md rounded shadow-lg" />
        </div>
      )}
    </div>
  );
}
