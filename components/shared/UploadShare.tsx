import { Upload, X } from "lucide-react"
import { useRef, useState } from "react"

type UploadComponentProps = {
  onChange?: (files: File[]) => void
  multiple?: boolean
  accept?: string
}

export default function UploadShare({
  onChange,
  multiple = false,
  accept = "image/*",
}: UploadComponentProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [files, setFiles] = useState<File[]>([])

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = Array.from(event.target.files || [])

    setFiles(selectedFiles)
    onChange?.(selectedFiles)
  }

  const removeFile = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index)

    setFiles(updatedFiles)
    onChange?.(updatedFiles)
  }

  return (
    <div className="w-full space-y-4">
      {/* Upload Box */}
      <div
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-muted transition"
      >
        <Upload className="w-10 h-10 mb-3 text-muted-foreground" />

        <p className="text-sm font-medium">
          Click to upload files
        </p>

        <p className="text-xs text-muted-foreground mt-1">
          PNG, JPG, PDF up to 10MB
        </p>

        <input
          ref={inputRef}
          type="file"
          className="hidden"
          multiple={multiple}
          accept={accept}
          onChange={handleFileChange}
        />
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between border rounded-xl px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium">
                  {file.name}
                </p>

                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>

              <button
                type="button"
                onClick={() => removeFile(index)}
                className="text-red-500 hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}