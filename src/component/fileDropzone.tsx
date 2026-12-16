"use client";

import { useState, useRef, useEffect, DragEvent } from "react";
import { FiUploadCloud, FiX } from "react-icons/fi";

interface FileDropZoneProps {
  label: string;
  hint?: string;
  multiple?: boolean;
  maxFiles?: number;
  accept?: string; 
  maxSizeMB?: number;
  value: File[] | File | null;
  onChange: (files: File[] | File | null) => void;
  error?: string;
}

const matchesAccept = (file: File, accept?: string) => {
  if (!accept) return true;
  return accept
    .split(",")
    .map((a) => a.trim())
    .some((a) =>
      a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a,
    );
};

function FilePreview({ file, onRemove }: { file: File; onRemove: () => void }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl); 
  }, [file]);

  const isVideo = file.type.startsWith("video/");

  return (
    <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-black/20">
      {url &&
        (isVideo ? (
          <video src={url} muted className="h-full w-full object-cover" />
        ) : (
          
          <img src={url} alt={file.name} className="h-full w-full object-cover" />
        ))}
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove file"
        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white"
      >
        <FiX size={12} />
      </button>
    </div>
  );
}

function FileDropZone({
  label,
  hint,
  maxFiles = 1,
  multiple = false,
  accept,
  maxSizeMB,
  value,
  onChange,
  error,
}: FileDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const files: File[] = value ? (Array.isArray(value) ? value : [value]) : [];

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    setLocalError(null);

    const accepted: File[] = [];
    const problems: string[] = [];

    for (const file of Array.from(fileList)) {
      if (!matchesAccept(file, accept)) {
        problems.push(`${file.name}: wrong file type`);
      } else if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
        problems.push(`${file.name}: larger than ${maxSizeMB}MB`);
      } else {
        accepted.push(file);
      }
    }

    if (multiple && files.length + accepted.length > maxFiles) {
      problems.push(`You can upload up to ${maxFiles} files`);
    }
    if (problems.length) setLocalError(problems.join(". "));

    if (accepted.length === 0) return;

    if (multiple) {
      onChange([...files, ...accepted].slice(0, maxFiles));
    } else {
      onChange(accepted[0]);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    setLocalError(null);
    onChange(multiple ? files.filter((_, i) => i !== index) : null);
  };

  const shownError = localError ?? error;

  return (
    <div className="flex flex-col gap-3">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition ${
          isDragging ? "border-primary bg-primary/5" : "border-black/30"
        } ${shownError ? "border-red-500" : ""}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/5">
          <FiUploadCloud className="text-xl text-black/60" />
        </div>
        <p className="text-sm font-bold text-black/80">{label}</p>
        {hint && <p className="text-xs text-black/50">{hint}</p>}

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = ""; 
          }}
          style={{ display: "none" }}
        />
      </div>

      {shownError && <p className="text-xs text-red-500">{shownError}</p>}

      {files.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {files.map((file, i) => (
            <FilePreview
              key={`${file.name}-${file.size}-${file.lastModified}`}
              file={file}
              onRemove={() => removeFile(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default FileDropZone;