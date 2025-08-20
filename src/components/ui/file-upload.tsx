import React from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Database, Globe, X } from 'lucide-react';
import { Button } from './button';
import { Card } from './card';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
  onUrlSubmit?: (url: string) => void;
  accept?: string;
  uploadType: 'pdf' | 'csv' | 'text' | 'website';
  isLoading?: boolean;
  className?: string;
}

const uploadConfig = {
  pdf: {
    accept: { 'application/pdf': ['.pdf'] },
    icon: FileText,
    title: 'Upload PDF Documents',
    description: 'Drag & drop PDF files or click to browse',
    color: 'text-primary',
  },
  csv: {
    accept: { 'text/csv': ['.csv'], 'application/vnd.ms-excel': ['.csv'] },
    icon: Database,
    title: 'Upload CSV Data',
    description: 'Drag & drop CSV files or click to browse',
    color: 'text-accent',
  },
  text: {
    accept: {},
    icon: FileText,
    title: 'Add Text Content',
    description: 'Enter your text content directly',
    color: 'text-success',
  },
  website: {
    accept: {},
    icon: Globe,
    title: 'Import Website',
    description: 'Enter a website URL to import content',
    color: 'text-warning',
  },
};

export function FileUpload({ 
  onFileUpload, 
  onUrlSubmit, 
  uploadType, 
  isLoading = false,
  className 
}: FileUploadProps) {
  const [urlInput, setUrlInput] = React.useState('');
  const [textInput, setTextInput] = React.useState('');
  const config = uploadConfig[uploadType];
  const Icon = config.icon;

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    accept: config.accept,
    onDrop: onFileUpload,
    disabled: isLoading,
    multiple: uploadType !== 'text' && uploadType !== 'website',
  });

  const handleUrlSubmit = () => {
    if (urlInput.trim() && onUrlSubmit) {
      onUrlSubmit(urlInput.trim());
      setUrlInput('');
    }
  };

  const handleTextSubmit = () => {
    if (textInput.trim()) {
      // Create a virtual file for text content
      const blob = new Blob([textInput], { type: 'text/plain' });
      const file = new File([blob], 'text-content.txt', { type: 'text/plain' });
      onFileUpload([file]);
      setTextInput('');
    }
  };

  if (uploadType === 'website') {
    return (
      <Card className={cn("glass-card p-6", className)}>
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon className={cn("w-8 h-8", config.color)} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{config.title}</h3>
            <p className="text-sm text-muted-foreground">{config.description}</p>
          </div>
          <div className="space-y-3">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              disabled={isLoading}
            />
            <Button 
              onClick={handleUrlSubmit}
              disabled={!urlInput.trim() || isLoading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {isLoading ? 'Importing...' : 'Import Website'}
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  if (uploadType === 'text') {
    return (
      <Card className={cn("glass-card p-6", className)}>
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon className={cn("w-8 h-8", config.color)} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{config.title}</h3>
            <p className="text-sm text-muted-foreground">{config.description}</p>
          </div>
          <div className="space-y-3">
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Enter your text content here..."
              rows={6}
              className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              disabled={isLoading}
            />
            <Button 
              onClick={handleTextSubmit}
              disabled={!textInput.trim() || isLoading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {isLoading ? 'Adding...' : 'Add Text'}
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn("glass-card p-6", className)}>
      <div
        {...getRootProps()}
        className={cn(
          "upload-zone cursor-pointer",
          isDragActive && "border-primary bg-primary/5",
          isDragReject && "border-destructive bg-destructive/5",
          isLoading && "opacity-50 cursor-not-allowed"
        )}
      >
        <input {...getInputProps()} />
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon className={cn("w-8 h-8", config.color)} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{config.title}</h3>
            <p className="text-sm text-muted-foreground">
              {isDragActive ? 'Drop files here...' : config.description}
            </p>
          </div>
          {isLoading && (
            <div className="text-sm text-primary">Processing files...</div>
          )}
        </div>
      </div>
    </Card>
  );
}