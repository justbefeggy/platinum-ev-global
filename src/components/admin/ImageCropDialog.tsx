
import { useCallback, useEffect, useState } from 'react';
import Cropper, { type Area } from 'react-easy-crop';
import { Loader2, Minus, Plus, RotateCcw, X } from 'lucide-react';

interface ImageCropDialogProps {
  file: File;
  onCancel: () => void;
  onConfirm: (blob: Blob) => Promise<void>;
}

export function ImageCropDialog({
  file,
  onCancel,
  onConfirm,
}: ImageCropDialogProps) {
  const [imageUrl, setImageUrl] = useState('');
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedArea, setCroppedArea] = useState<Area | null>(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setImageUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const onCropComplete = useCallback(
    (_area: Area, pixels: Area) => {
      setCroppedArea(pixels);
    },
    []
  );

  const handleConfirm = async () => {
    if (!croppedArea || !imageUrl) return;

    setProcessing(true);

    try {
      const image = new Image();
      image.src = imageUrl;

      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error('Image could not be loaded.'));
      });

      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1000;

      const context = canvas.getContext('2d');
      if (!context) throw new Error('Canvas unavailable.');

      context.drawImage(
        image,
        croppedArea.x,
        croppedArea.y,
        croppedArea.width,
        croppedArea.height,
        0,
        0,
        1600,
        1000
      );

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) =>
            result ? resolve(result) : reject(new Error('Image export failed.')),
          'image/jpeg',
          0.92
        );
      });

      await onConfirm(blob);
    } catch {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#1E1F22] border border-white/10 rounded-[28px] overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold text-white">Adjust Vehicle Photo</h2>
            <p className="text-xs text-[#C9CFD8]/70 mt-1">
              Drag to reposition. Zoom to get the perfect framing.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={processing}
            className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full aspect-[16/10] bg-black">
          {imageUrl && (
            <Cropper
              image={imageUrl}
              crop={crop}
              zoom={zoom}
              aspect={16 / 10}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
              minZoom={1}
              maxZoom={3}
              restrictPosition
            />
          )}
        </div>

        <div className="p-5 space-y-5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="text-[#EDA966] text-xs font-bold whitespace-nowrap"
            >
              <span className="inline-flex items-center gap-1">
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </span>
            </button>

            <Minus className="w-4 h-4 text-[#C9CFD8]" />

            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="flex-1 accent-[#EDA966]"
            />

            <Plus className="w-4 h-4 text-[#C9CFD8]" />

            <span className="text-xs text-white tabular-nums w-10 text-right">
              {zoom.toFixed(1)}x
            </span>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={onCancel}
              className="min-h-[44px] px-5 rounded-full bg-[#252628] text-white text-sm font-bold"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={processing || !croppedArea}
              onClick={() => void handleConfirm()}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full bg-[#EDA966] text-[#05080F] text-sm font-bold disabled:opacity-50"
            >
              {processing && <Loader2 className="w-4 h-4 animate-spin" />}
              Use This Photo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
